"use client";

import { useEffect, useState } from "react";
import {
  usePathname,
  useSearchParams,
} from "next/navigation";

import { Analytics } from "@vercel/analytics/next";

const KEY = "keurfit-analytics-consent-v1";

const DAYS = 180 * 24 * 60 * 60 * 1000;

const PUBLIC_PAGES = new Set([
  "/",
  "/online-cbr-keuring",
  "/cbr-keuring-kosten",
  "/zorgdomein-code",
  "/hoe-werkt-online-cbr-keuring",
  "/privacy",
  "/cookies",
  "/algemene-voorwaarden",
]);

const SETTINGS_PAGES = new Set([
  ...PUBLIC_PAGES,
  "/cbr-keuring-diabetes",
  "/cbr-keuring-medicijngebruik",
  "/cbr-keuring-psychische-aandoeningen",
  "/cbr-keuring-hart-en-vaatziekten",
  "/cbr-keuring-epilepsie",
  "/cbr-keuring-meniere",
  "/cbr-keuring-nierschade",
]);

const ORIGINS = new Set([
  "https://keurfit.nl",
  "https://www.keurfit.nl",
]);

function normalizePath(path) {
  return path.replace(/\/+$/, "") || "/";
}

function readChoice() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(KEY) || "null"
    );

    if (
      saved &&
      Number.isFinite(saved.expires) &&
      saved.expires > Date.now() &&
      (
        saved.choice === "yes" ||
        saved.choice === "no"
      )
    ) {
      return saved.choice;
    }

    if (saved) {
      localStorage.removeItem(KEY);
    }
  } catch {
    // Bij geblokkeerde browseropslag niet meten.
  }

  return null;
}

function isAllowedUrl(value) {
  try {
    const url = new URL(
      value,
      "https://keurfit.nl"
    );

    return (
      ORIGINS.has(url.origin) &&
      PUBLIC_PAGES.has(
        normalizePath(url.pathname)
      ) &&
      !url.search &&
      !url.hash
    );
  } catch {
    return false;
  }
}

function safeReferrer() {
  if (!document.referrer) {
    return true;
  }

  try {
    const url = new URL(document.referrer);

    if (ORIGINS.has(url.origin)) {
      return isAllowedUrl(url.href);
    }

    return (
      ["https:", "http:"].includes(url.protocol) &&
      url.pathname === "/" &&
      !url.search &&
      !url.hash
    );
  } catch {
    return false;
  }
}

let blocked = false;

function beforeSend(event) {
  if (
    blocked ||
    readChoice() !== "yes" ||
    event.type !== "pageview" ||
    !isAllowedUrl(event.url) ||
    !isAllowedUrl(window.location.href) ||
    !safeReferrer()
  ) {
    return null;
  }

  return event;
}

const buttonStyle = {
  background: "#f7f3e8",
  border: "1px solid #cba64d",
  color: "#032824",
  borderRadius: "8px",
  padding: "12px 14px",
  fontSize: "13px",
  fontWeight: 700,
  cursor: "pointer",
};

export default function KeurFitAnalytics() {
  const pathname = normalizePath(
    usePathname() || ""
  );

  const params = useSearchParams();

  const query = params?.toString() || "";

  const [ready, setReady] = useState(false);

  const [choice, setChoice] = useState(null);

  const [open, setOpen] = useState(false);

  const [notice, setNotice] = useState("");

  function choose(value) {
    blocked = true;

    try {
      localStorage.setItem(
        KEY,
        JSON.stringify({
          choice: value,
          expires: Date.now() + DAYS,
        })
      );

      blocked = value !== "yes";

      setChoice(value);
      setNotice("");
      setOpen(false);
    } catch {
      try {
        localStorage.removeItem(KEY);
      } catch {}

      setChoice("no");

      setNotice(
        "Uw keuze kan niet worden opgeslagen. Statistieken blijven uitgeschakeld."
      );
    }
  }

  useEffect(() => {
    function sync() {
      const current = readChoice();

      blocked = current !== "yes";

      setChoice(current);
    }

    sync();

    setReady(true);

    window.addEventListener(
      "storage",
      sync
    );

    return () =>
      window.removeEventListener(
        "storage",
        sync
      );
  }, []);

  useEffect(() => {
    const current = readChoice();

    blocked = current !== "yes";

    setChoice(current);
  }, [pathname, query]);

  if (
    !ready ||
    !SETTINGS_PAGES.has(pathname)
  ) {
    return null;
  }

  const showPanel =
    open ||
    (
      choice === null &&
      PUBLIC_PAGES.has(pathname) &&
      !query
    );

  const track =
    !blocked &&
    choice === "yes" &&
    PUBLIC_PAGES.has(pathname) &&
    !query &&
    isAllowedUrl(window.location.href) &&
    safeReferrer();

  return (
    <>
      {track && (
        <Analytics beforeSend={beforeSend} />
      )}

      <aside
        aria-label="Privacy-instellingen"
        style={{
          position: "fixed",
          bottom:
            "max(12px, env(safe-area-inset-bottom))",
          right: "12px",
          zIndex: 1100,
          maxWidth: "calc(100vw - 24px)",
          fontFamily: "inherit",
        }}
      >
        {showPanel ? (
          <div
            style={{
              background: "#032824",
              color: "#fff",
              border: "1px solid #cba64d",
              borderRadius: "14px",
              boxShadow:
                "0 8px 30px rgba(0,0,0,.24)",
              width:
                "min(360px, calc(100vw - 24px))",
              maxHeight: "70vh",
              overflowY: "auto",
              boxSizing: "border-box",
              padding: "18px",
            }}
          >
            <h2
              style={{
                margin: "0 0 8px",
                color: "#e5bd66",
                fontSize: "18px",
              }}
            >
              Privacy-instellingen
            </h2>

            <p
              style={{
                margin: "0 0 12px",
                lineHeight: 1.55,
                fontSize: "14px",
                color: "#fff",
              }}
            >
              Mogen wij met Vercel Web
              Analytics algemene,
              cookieloze bezoekersstatistieken
              meten? Hierbij kunnen technische
              gegevens, bezochte algemene
              pagina’s en globale herkomst
              worden verwerkt.

              Uw keuze heeft geen invloed
              op uw keuring.
            </p>

            <p
              style={{
                fontSize: "13px",
                margin: "0 0 14px",
              }}
            >
              <a
                href="/cookies"
                style={{
                  color: "#e5bd66",
                  textDecoration: "underline",
                }}
              >
                Cookiebeleid
              </a>

              {" · "}

              <a
                href="/privacy"
                style={{
                  color: "#e5bd66",
                  textDecoration: "underline",
                }}
              >
                Privacyverklaring
              </a>
            </p>

            {choice !== null && (
              <p
                style={{
                  fontSize: "13px",
                  margin: "0 0 12px",
                  color: "#fff",
                }}
              >
                Huidige keuze:{" "}
                {choice === "yes"
                  ? "statistieken toegestaan"
                  : "statistieken geweigerd"}
                .
              </p>
            )}

            {notice && (
              <p
                role="status"
                style={{
                  color: "#fff",
                  fontSize: "13px",
                }}
              >
                {notice}
              </p>
            )}

            <div
              style={{
                display: "grid",
                gap: "8px",
                gridTemplateColumns: "1fr",
              }}
            >
              <button
                type="button"
                onClick={() => choose("no")}
                style={buttonStyle}
              >
                Statistieken weigeren
              </button>

              <button
                type="button"
                onClick={() => choose("yes")}
                style={buttonStyle}
              >
                Statistieken toestaan
              </button>
            </div>

            {choice !== null && (
              <button
                type="button"
                onClick={() => setOpen(false)}
                style={{
                  ...buttonStyle,
                  background: "transparent",
                  color: "#fff",
                  marginTop: "8px",
                  width: "100%",
                }}
              >
                Sluiten
              </button>
            )}
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setOpen(true)}
            style={buttonStyle}
          >
            Privacy-instellingen
          </button>
        )}
      </aside>
    </>
  );
}
