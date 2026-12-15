"use client";

import { usePathname, useRouter } from "next/navigation";

export default function BeheerNavigatie({
  beforeNavigate,
}) {
  const pathname = usePathname();
  const router = useRouter();

  const tabs = [
    {
      label: "Intakeaanvragen",
      href: "/beheer/intakes",
    },
    {
      label: "Agenda",
      href: "/beheer/agenda",
    },
    {
      label: "Facturen",
      href: "/beheer/facturen",
    },
  ];

  return (
    <nav
      aria-label="Beheernavigatie"
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 10,
        padding: 8,
        background: "#ffffff",
        border: "1px solid #dfe7e0",
        borderRadius: 14,
        marginBottom: 26,
      }}
    >
      {tabs.map((tab) => {
        const active = pathname === tab.href;

        return (
          <button
            key={tab.href}
            type="button"
            aria-current={active ? "page" : undefined}
            onClick={() => {
              if (active) return;

              if (
                beforeNavigate &&
                beforeNavigate() === false
              ) {
                return;
              }

              router.push(tab.href);
            }}
            style={{
              flex: "1 1 140px",
              padding: "14px 20px",
              border: "none",
              borderRadius: 10,
              background: active
                ? "#183a30"
                : "#edf3ee",
              color: active
                ? "#ffffff"
                : "#183a30",
              fontSize: 14,
              fontWeight: 700,
              cursor: "pointer",
              transition: "background 0.2s",
            }}
          >
            {tab.label}
          </button>
        );
      })}
    </nav>
  );
}
