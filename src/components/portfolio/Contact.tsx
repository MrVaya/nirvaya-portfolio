"use client";

import { useState } from "react";
import {
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
} from "lucide-react";

function LinkedInIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function GitHubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("nirvaya22@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  return (
    <section className="content-section section-shell" id="contact">
      <div className="contact-card-shell">
        <div className="contact-layout">
          {/* Left Column: Intro & Availability */}
          <div className="contact-info-side">
            <div className="eyebrow">
              <span />
              05 / Contact
            </div>
            <h2>Let&apos;s Connect.</h2>
            <p>
              I am open to QA, software testing, and junior QA automation opportunities where I can
              contribute to product quality while continuing to grow toward SDET and automation engineering.
            </p>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "0.78rem",
                color: "#94a3b8",
                marginTop: "auto",
                paddingTop: "12px",
              }}
            >
              <MapPin size={14} style={{ color: "#38bdf8" }} />
              <span>Based in Pokhara, Nepal · Available for Global Remote Work</span>
            </div>
          </div>

          {/* Right Column: Direct Channels */}
          <div
            className="contact-form-side"
            style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}
          >
            <div className="contact-direct-links" style={{ marginTop: 0 }}>
              <button
                type="button"
                className="contact-link-row"
                style={{ cursor: "pointer", width: "100%", textAlign: "left" }}
                onClick={handleCopy}
              >
                <div className="contact-link-left">
                  <Mail size={18} />
                  <span>nirvaya22@gmail.com</span>
                </div>
                {copied ? (
                  <span
                    style={{
                      color: "#34d399",
                      fontSize: "0.75rem",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                    }}
                  >
                    <Check size={14} /> Copied!
                  </span>
                ) : (
                  <Copy size={15} style={{ color: "#64748b" }} />
                )}
              </button>

              <a
                className="contact-link-row"
                href="mailto:nirvaya22@gmail.com"
              >
                <div className="contact-link-left">
                  <ExternalLink size={18} />
                  <span>Open in Email App</span>
                </div>
                <ArrowRight size={15} style={{ color: "#64748b" }} />
              </a>

              <a
                className="contact-link-row"
                href="https://www.linkedin.com/in/ligal-nirvaya/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="contact-link-left">
                  <LinkedInIcon size={18} />
                  <span>linkedin.com/in/ligal-nirvaya</span>
                </div>
                <ArrowRight size={15} style={{ color: "#64748b" }} />
              </a>

              <a
                className="contact-link-row"
                href="https://github.com/MrVaya"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="contact-link-left">
                  <GitHubIcon size={18} />
                  <span>github.com/MrVaya</span>
                </div>
                <ArrowRight size={15} style={{ color: "#64748b" }} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
