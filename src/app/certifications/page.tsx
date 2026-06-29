import { certifications } from "@/content/certifications";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "הסמכות וקורסים",
  description: "הסמכות, קורסים והכשרות מקצועיות — CEH, HackerU, SQLabs.",
};

const CATEGORY_LABELS: Record<string, string> = {
  cybersecurity: "אבטחת מידע",
  networking: "רשתות",
  microsoft: "Microsoft",
  cloud: "ענן",
  linux: "Linux",
  devops: "DevOps",
  other: "הכשרה",
};

export default function CertificationsPage() {
  return (
    <div className="section-gap">
      <div className="container-page max-w-3xl">
        <h1 className="section-heading">הסמכות וקורסים</h1>
        <p className="section-sub">
          הכשרה מקצועית מתמשכת בתחומי אבטחת מידע ותשתיות IT.
        </p>

        <div className="flex flex-col gap-4">
          {certifications.map((cert) => (
            <div key={cert.id} className="card">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h2 className="font-semibold text-base mb-0.5">{cert.name}</h2>
                  <p className="text-sm font-medium" style={{ color: "var(--accent)" }}>
                    {cert.issuer}
                  </p>
                  {cert.notes && (
                    <p className="text-xs mt-1" style={{ color: "var(--muted)" }}>
                      {cert.notes}
                    </p>
                  )}
                  {cert.credentialId && !cert.credentialId.includes("TODO") && (
                    <p className="text-xs mt-1" style={{ color: "var(--muted-light)" }}>
                      מזהה: {cert.credentialId}
                    </p>
                  )}
                </div>

                <div className="flex flex-col items-end gap-2 shrink-0">
                  <span className="tag text-xs">
                    {CATEGORY_LABELS[cert.category] ?? cert.category}
                  </span>
                  {cert.issueDate && !cert.issueDate.includes("TODO") && (
                    <span className="text-xs" style={{ color: "var(--muted-light)" }}>
                      {cert.issueDate}
                    </span>
                  )}
                </div>
              </div>

              {cert.verificationUrl && !cert.verificationUrl.includes("TODO") && (
                <div className="mt-3 pt-3 border-t" style={{ borderColor: "var(--border)" }}>
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm"
                    style={{ color: "var(--accent)" }}
                  >
                    אמת תעודה ←
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
