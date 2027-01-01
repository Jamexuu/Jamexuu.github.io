import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { personalInfo, socialLinks } from "../data/portfolioData";
import { GithubIcon, LinkedinIcon, FacebookIcon, ExternalArrowIcon } from "../components/SocialIcons";
import Tooltip from "../components/Tooltip";

const EMAIL_ADDRESS = "jamesfrancislmercado@gmail.com";

export default function ContactSection() {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopyState("copied");
      window.setTimeout(() => setCopyState("idle"), 2500);
    } catch {
      setCopyState("error");
      window.setTimeout(() => setCopyState("idle"), 4000);
    }
  };

  const getSocialIcon = (type: string) => {
    switch (type) {
      case "github":
        return <GithubIcon className="w-4 h-4 shrink-0" />;
      case "linkedin":
        return <LinkedinIcon className="w-4 h-4 shrink-0" />;
      case "facebook":
        return <FacebookIcon className="w-4 h-4 shrink-0" />;
      default:
        return null;
    }
  };

  const externalProfiles = socialLinks.filter((link) => link.type !== "email");

  return (
    <section id="contact" className="scroll-mt-16 sm:scroll-mt-20 py-9 sm:py-11 lg:py-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-7 space-y-6 min-w-0">
          <div className="space-y-2.5">
            <p className="font-mono text-xs font-medium text-accent">
              Contact
            </p>
            <h2 className="text-[clamp(1.5rem,2.6vw,2rem)] font-semibold text-ink tracking-tight leading-snug">
              Get in touch
            </h2>
            <p className="text-ink-secondary text-sm sm:text-base leading-relaxed max-w-xl">
              {personalInfo.collaborationStatus}
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <p className="font-mono text-sm sm:text-base text-ink break-all sm:break-normal">
              {EMAIL_ADDRESS}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Tooltip content="Open in your default mail app" side="top">
                <a
                  href={`mailto:${EMAIL_ADDRESS}`}
                  className="inline-flex items-center justify-center min-h-11 px-5 py-2.5 rounded bg-accent hover:bg-accent-hover active:opacity-90 text-accent-ink text-sm font-medium transition-colors"
                >
                  Email James
                </a>
              </Tooltip>

              <Tooltip
                content={
                  copyState === "copied"
                    ? "Copied to clipboard"
                    : copyState === "error"
                      ? "Clipboard unavailable"
                      : `Copy ${EMAIL_ADDRESS}`
                }
                side="top"
                hideOnClick={false}
                mono={copyState === "idle"}
              >
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-2 min-h-11 px-4 py-2.5 rounded border border-control-border bg-surface hover:bg-subtle active:bg-subtle text-ink text-sm font-medium transition-colors"
                >
                  {copyState === "copied" ? (
                    <>
                      <Check className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                      <span>Email copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Copy email address</span>
                    </>
                  )}
                </button>
              </Tooltip>
            </div>

            <p role="status" aria-live="polite" className="text-xs text-ink-muted min-h-4">
              {copyState === "copied" && "Copied jamesfrancislmercado@gmail.com to clipboard."}
              {copyState === "error" && "Could not access clipboard. Select and copy the address above."}
            </p>
          </div>
        </div>

        <div className="lg:col-span-5 lg:border-l lg:border-rule lg:pl-10 space-y-5 min-w-0">
          <h3 className="font-mono text-xs text-ink-muted">External profiles</h3>

          <ul className="divide-y divide-rule border-y border-rule">
            {externalProfiles.map((link) => (
              <li key={link.label}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-3 min-h-14 py-3 text-ink hover:text-accent active:opacity-80 transition-colors min-w-0"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-ink-secondary group-hover:text-accent transition-colors">
                      {getSocialIcon(link.type)}
                    </span>
                    <div className="min-w-0">
                      <span className="text-sm font-medium block truncate">
                        {link.label}
                      </span>
                      <span className="font-mono text-xs text-ink-muted block truncate">
                        {link.handle}
                      </span>
                    </div>
                  </div>
                  <ExternalArrowIcon className="w-4 h-4 text-ink-muted group-hover:text-accent transition-colors shrink-0" />
                </a>
              </li>
            ))}
          </ul>

          <p className="text-xs text-ink-muted leading-relaxed">
            Typical response time: 24-48 hours for opportunities and inquiries.
          </p>
        </div>
      </div>
    </section>
  );
}
