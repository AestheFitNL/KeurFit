
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  getAuth,
  signInWithEmailAndPassword,
  sendEmailVerification,
  signOut,
} from "firebase/auth";

import { firebaseApp } from "../../../lib/firebase";

export default function BeheerLogin() {
  const router = useRouter();

  const [email, setEmail] = useState("info@keurfit.nl");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    if (loading) return;

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const auth = getAuth(firebaseApp);

      // Stap 1: Inloggen bij Firebase Authentication
      const result = await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      const user = result.user;

      // Stap 2: Controleren of het e-mailadres
      // daadwerkelijk geverifieerd is.
      await user.reload();

      if (!user.emailVerified) {
        try {
          await sendEmailVerification(user);

          setSuccess(
            "Je e-mailadres is nog niet geverifieerd. " +
              "We hebben een verificatiemail verstuurd naar " +
              user.email +
              ". Open deze e-mail, klik op de verificatielink " +
              "en probeer daarna opnieuw in te loggen."
          );
        } catch (verificationError) {
          if (
            verificationError.code ===
            "auth/too-many-requests"
          ) {
            setError(
              "Er zijn te veel verificatiemails aangevraagd. " +
                "Wacht even voordat je het opnieuw probeert."
            );
          } else {
            setError(
              "Je e-mailadres is nog niet geverifieerd. " +
                "Het versturen van de verificatiemail is " +
                "niet gelukt. Probeer het later opnieuw."
            );
          }
        }

        await signOut(auth);
        return;
      }

      // Stap 3: Een geldig Firebase ID-token ophalen.
      const token = await user.getIdToken(true);

      // Stap 4: De server controleert of dit account
      // toegang heeft tot de KeurFit-beheeromgeving.
      const response = await fetch(
        "/api/beheer/intakes",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          cache: "no-store",
        }
      );

      if (!response.ok) {
        let serverError = "";

        try {
          const data = await response.json();
          serverError = data.error || "";
        } catch {
          serverError = "";
        }

        await signOut(auth);

        if (response.status === 401) {
          throw new Error(
            "Je Firebase-sessie is ongeldig of verlopen. " +
              "Probeer opnieuw in te loggen."
          );
        }

        if (response.status === 403) {
          throw new Error(
            "Je bent ingelogd, maar dit account heeft " +
              "geen toegang tot het beheer. " +
              "Controleer ADMIN_UID en ADMIN_EMAIL in Vercel."
          );
        }

        if (response.status === 503) {
          throw new Error(
            "De beheeromgeving is nog niet volledig " +
              "geconfigureerd. Controleer de " +
              "omgevingsvariabelen in Vercel."
          );
        }

        throw new Error(
          serverError ||
            "De server kon je toegang niet controleren. " +
              "Probeer het later opnieuw."
        );
      }

      // Stap 5: Inloggen geslaagd.
      router.replace("/beheer/intakes");
    } catch (err) {
      console.error("KeurFit login error:", err.code || err.message);

      if (err.code === "auth/invalid-credential") {
        setError(
          "Het e-mailadres of wachtwoord is onjuist."
        );
      } else if (err.code === "auth/user-disabled") {
        setError(
          "Dit Firebase-account is uitgeschakeld."
        );
      } else if (err.code === "auth/too-many-requests") {
        setError(
          "Er zijn te veel inlogpogingen gedaan. " +
            "Probeer het later opnieuw."
        );
      } else if (err.code === "auth/network-request-failed") {
        setError(
          "Er is een netwerkprobleem. " +
            "Controleer je internetverbinding."
        );
      } else {
        setError(
          err.message ||
            "Inloggen is niet gelukt. " +
              "Controleer je gegevens."
        );
      }
    } finally {
      setLoading(false);
    }
  }

  const inputStyle = {
    width: "100%",
    padding: "13px 15px",
    border: "1px solid #cbd6d0",
    borderRadius: 10,
    fontSize: 16,
    boxSizing: "border-box",
    marginTop: 7,
    marginBottom: 20,
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f7f8f5",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
      }}
    >
      <div
        style={{
          background: "#fff",
          border: "1px solid #e0e8e1",
          borderRadius: 20,
          padding: "clamp(24px, 5vw, 44px)",
          width: "100%",
          maxWidth: 430,
          boxShadow: "0 15px 50px rgba(0,0,0,.05)",
        }}
      >
        <p
          style={{
            letterSpacing: 2,
            color: "#658275",
            fontSize: 12,
            fontWeight: 700,
          }}
        >
          KEURFIT
        </p>

        <h1
          style={{
            color: "#183a30",
            fontSize: 30,
            marginBottom: 10,
          }}
        >
          Beheeromgeving
        </h1>

        <p style={{ marginBottom: 28 }}>
          Log in om intakeaanvragen te bekijken.
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="admin-email">
            E-mailadres
          </label>

          <input
            id="admin-email"
            type="email"
            autoComplete="username"
            required
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            style={inputStyle}
          />

          <label htmlFor="admin-password">
            Wachtwoord
          </label>

          <input
            id="admin-password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            style={inputStyle}
          />

          {error && (
            <p
              role="alert"
              style={{
                color: "#a12626",
                background: "#fff3f2",
                border: "1px solid #f1cecb",
                borderRadius: 10,
                padding: "12px 14px",
                marginBottom: 18,
                fontSize: 14,
              }}
            >
              {error}
            </p>
          )}

          {success && (
            <p
              role="status"
              style={{
                color: "#183a30",
                background: "#eef6ef",
                border: "1px solid #c7dfcc",
                borderRadius: 10,
                padding: "12px 14px",
                marginBottom: 18,
                fontSize: 14,
              }}
            >
              {success}
            </p>
          )}

          <button
            type="submit"
            className="button"
            disabled={loading}
            style={{
              width: "100%",
              opacity: loading ? 0.6 : 1,
              cursor: loading
                ? "wait"
                : "pointer",
            }}
          >
            {loading
              ? "Inloggen..."
              : "Inloggen"}
          </button>
        </form>

        <p
          style={{
            marginTop: 24,
            fontSize: 13,
          }}
        >
          Deze omgeving is uitsluitend bestemd
          voor bevoegde medewerkers van KeurFit.
        </p>
      </div>
    </main>
  );
}
