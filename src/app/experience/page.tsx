import { timeline } from "@/content/experience";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ניסיון",
  description: "ציר הזמן המקצועי שלי — מגיל 15 ועד היום.",
};

const TYPE_COLOR: Record<string, { dot: string; label: string }> = {
  personal: { dot: "var(--muted-light)", label: "אישי" },
  education: { dot: "var(--success)", label: "הכשרה" },
  career: { dot: "var(--accent)", label: "קריירה" },
};

export default function ExperiencePage() {
  return (
    <div className="section-gap">
      <div className="container-page max-w-2xl">
        <h1 className="section-heading">ניסיון</h1>
        <p className="section-sub">ציר הזמן המקצועי שלי</p>

        {/* Legend */}
        <div className="flex gap-5 mb-10">
          {Object.entries(TYPE_COLOR).map(([type, { dot, label }]) => (
            <div key={type} className="flex items-center gap-2 text-xs" style={{ color: "var(--muted)" }}>
              <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: dot }} />
              {label}
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute top-0 bottom-0 w-px"
            style={{
              background: "var(--border)",
              right: "calc(50% - 0.5px)",
            }}
            aria-hidden
          />

          <div className="flex flex-col gap-10">
            {timeline.map((item, idx) => {
              const isLast = idx === timeline.length - 1;
              const { dot } = TYPE_COLOR[item.type];

              return (
                <div key={item.id} className="relative flex gap-0">
                  {/* Right side — year */}
                  <div className="w-1/2 text-left pl-6">
                    <span
                      className={cn(
                        "text-sm font-mono font-semibold",
                        isLast ? "" : ""
                      )}
                      style={{ color: isLast ? "var(--accent)" : "var(--muted)" }}
                    >
                      {item.year}
                    </span>
                  </div>

                  {/* Center dot */}
                  <div
                    className="absolute flex items-start justify-center"
                    style={{ right: "calc(50% - 6px)", top: "3px" }}
                  >
                    <span
                      className="w-3 h-3 rounded-full border-2 shrink-0"
                      style={{
                        background: dot,
                        borderColor: "var(--bg)",
                        boxShadow: `0 0 0 2px ${dot}`,
                      }}
                    />
                  </div>

                  {/* Left side — content */}
                  <div className="w-1/2 pr-6">
                    <div className="card" style={{ padding: "1rem" }}>
                      <h3 className="font-semibold text-sm mb-1 leading-snug">
                        {item.title}
                      </h3>
                      <p
                        className="text-xs leading-relaxed"
                        style={{ color: "var(--muted)" }}
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
