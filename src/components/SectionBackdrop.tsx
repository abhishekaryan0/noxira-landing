import React from "react";

export function SectionBackdrop({
  variant = "light",
  flip = false,
}: {
  variant?: "navy" | "light";
  flip?: boolean;
}) {
  const isNavy = variant === "navy";

  return (
    <>
      <svg
        className={`absolute inset-0 w-full h-full pointer-events-none ${
          isNavy ? "opacity-[0.09]" : "opacity-[0.05]"
        } ${flip ? "scale-x-[-1]" : ""}`}
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="1040"
          cy="140"
          r="220"
          stroke={isNavy ? "#60A5FA" : "#2563EB"}
          strokeWidth="1"
        />
        <circle
          cx="1040"
          cy="140"
          r="135"
          stroke={isNavy ? "#2DD4BF" : "#0D9488"}
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <circle
          cx="140"
          cy="680"
          r="240"
          stroke="#2563EB"
          strokeWidth="1"
        />
        <path
          d="M 110 220 Q 560 340 1040 140"
          stroke={isNavy ? "#2DD4BF" : "#0D9488"}
          strokeWidth="1.2"
        />
        <path
          d="M 140 680 Q 620 520 1120 580"
          stroke={isNavy ? "#60A5FA" : "#2563EB"}
          strokeWidth="1"
          strokeDasharray="5 5"
        />
        <circle cx="1040" cy="140" r="5" fill={isNavy ? "#2DD4BF" : "#0D9488"} />
        <circle cx="110" cy="220" r="4" fill={isNavy ? "#60A5FA" : "#2563EB"} />
        <circle cx="140" cy="680" r="5" fill="#2563EB" />
      </svg>

      <div
        className={`absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl pointer-events-none ${
          isNavy ? "bg-[#2563EB]/15" : "bg-[#2563EB]/[0.05]"
        }`}
      />
      <div
        className={`absolute -bottom-24 -left-24 w-72 h-72 rounded-full blur-3xl pointer-events-none ${
          isNavy ? "bg-[#0D9488]/15" : "bg-[#0D9488]/[0.05]"
        }`}
      />
    </>
  );
}
