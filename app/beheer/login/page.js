
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  getAuth,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { firebaseApp } from "../../../lib/firebase";

export default function BeheerLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("info@keurfit.nl");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const auth = getAuth(firebaseApp);

      const result = await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      const token = await result.user.getIdToken();

      const response = await fetch("/api/beheer/intakes", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      });

      if (!response.ok) {
        await auth.signOut();
        throw new Error(
          "Dit account heeft geen toegang tot het beheer."
        );
      }

      router.replace("/beheer/intakes");
    } catch (err) {
      setError(
        err.message?.includes("geen toegang")
          ? err.message
          : "Inloggen is niet gelukt. Controleer uw gegevens."
      );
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
            onChange={(e) => setEmail(e.target.value)}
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
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
          />

          {error && (
            <p role="alert" style={{ color: "#a12626" }}>
              {error}
            </p>
          )}

          <button
            type="submit"
            className="button"
            disabled={loading}
            style={{
              width: "100%",
              opacity: loading ? 0.6 : 1,
            }}
          >
            {loading ? "Inloggen..." : "Inloggen"}
          </button>
        </form>

        <p style={{ marginTop: 24, fontSize: 13 }}>
          Deze omgeving is uitsluitend bestemd
          voor bevoegde medewerkers van KeurFit.
        </p>
      </div>
    </main>
  );
}
