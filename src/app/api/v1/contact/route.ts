import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, subject, message, botcheck } = body;

    // Honeypot spam protection: bots automatically fill hidden fields
    if (botcheck) {
      return NextResponse.json({
        success: true,
        message: "Message processed successfully.",
      });
    }

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const targetEmail = "nirvaya22@gmail.com";
    const formattedSubject = subject
      ? `[Portfolio QA Inquiry] ${subject}`
      : `[Portfolio QA Inquiry] New message from ${name}`;

    // 1. Check for Web3Forms Access Key (Recommended 3rd-party provider)
    const web3Key =
      process.env.WEB3FORMS_ACCESS_KEY ||
      process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

    if (web3Key && web3Key.trim().length > 0) {
      try {
        const formDataPayload = new FormData();
        formDataPayload.append("access_key", web3Key.trim());
        formDataPayload.append("name", name);
        formDataPayload.append("email", email);
        if (formattedSubject) {
          formDataPayload.append("subject", formattedSubject);
        }
        formDataPayload.append("message", message);
        formDataPayload.append("from_name", name);

        const w3Res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            Accept: "application/json",
            "User-Agent":
              "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
          },
          body: formDataPayload,
        });

        const rawText = await w3Res.text();
        let w3Data: { success?: boolean; message?: string } | null = null;
        try {
          w3Data = JSON.parse(rawText);
        } catch {
          console.warn(
            `Web3Forms returned non-JSON [status ${w3Res.status}]:`,
            rawText.slice(0, 300)
          );
        }

        if (w3Res.ok && w3Data?.success) {
          return NextResponse.json({
            success: true,
            provider: "web3forms",
            message: "Your message has been sent directly to nirvaya22@gmail.com.",
          });
        }

        if (w3Data?.message) {
          return NextResponse.json(
            { error: `Web3Forms: ${w3Data.message}` },
            { status: w3Res.status || 400 }
          );
        }

        console.warn("Web3Forms submission returned non-success:", w3Res.status, rawText);
      } catch (w3Err) {
        console.error("Web3Forms fetch error:", w3Err);
      }
    }

    // 2. Check for Formspree form ID
    const formspreeId =
      process.env.FORMSPREE_ID ||
      process.env.NEXT_PUBLIC_FORMSPREE_ID;

    if (formspreeId && formspreeId.trim().length > 0) {
      try {
        const fsRes = await fetch(`https://formspree.io/f/${formspreeId.trim()}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            subject: formattedSubject,
            message,
          }),
        });

        const fsData = await fsRes.json().catch(() => null);

        if (fsRes.ok && (fsData?.ok || !fsData?.error)) {
          return NextResponse.json({
            success: true,
            provider: "formspree",
            message: "Your message has been sent directly to nirvaya22@gmail.com.",
          });
        }
      } catch (fsErr) {
        console.error("Formspree fetch error:", fsErr);
      }
    }

    // 3. Fallback: FormSubmit.co
    try {
      const fsRes = await fetch(`https://formsubmit.co/ajax/${targetEmail}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          _subject: formattedSubject,
          message,
          _captcha: "false",
          _template: "table",
        }),
      });

      const fsData = await fsRes.json().catch(() => null);

      if (
        fsRes.ok &&
        (fsData?.success === true ||
          fsData?.success === "true" ||
          fsData?.message?.toLowerCase().includes("sent"))
      ) {
        return NextResponse.json({
          success: true,
          provider: "formsubmit",
          message: "Your message has been sent directly to nirvaya22@gmail.com.",
        });
      }

      // Check if FormSubmit requires email activation
      const fsMsg = fsData?.message || "";
      if (
        fsMsg.toLowerCase().includes("activation") ||
        fsMsg.toLowerCase().includes("confirm")
      ) {
        return NextResponse.json(
          {
            error:
              "FormSubmit requires a one-time activation. Please check your inbox at nirvaya22@gmail.com and click 'Activate Form', or add a free Web3Forms access key.",
            needsActivation: true,
          },
          { status: 403 }
        );
      }
    } catch (fsErr) {
      console.error("FormSubmit fetch error:", fsErr);
    }

    // If none of the providers succeeded, return clear guidance
    return NextResponse.json(
      {
        error:
          "Form submission service is not yet configured or requires one-time activation. Please get a free access key from web3forms.com or activate the FormSubmit confirmation in your inbox.",
        requiresConfig: true,
      },
      { status: 503 }
    );
  } catch (error: unknown) {
    console.error("Contact route error:", error);
    return NextResponse.json(
      {
        error: "Server error processing contact request.",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
