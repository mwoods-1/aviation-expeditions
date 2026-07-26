"use client";

import { useState, useEffect } from "react";

const STORAGE_KEY = "ae_waitlist_modal_v1";

export default function BookingModal() {
  const [visible, setVisible] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "" });

  useEffect(() => {
    const handleForceOpen = () => {
      setSubmitted(false);
      setError(null);
      setFormData({ name: "", email: "" });
      setVisible(true);
    };
    window.addEventListener("open-waitlist-modal", handleForceOpen);
    return () => window.removeEventListener("open-waitlist-modal", handleForceOpen);
  }, []);

  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY)) return;
    const timer = setTimeout(() => setVisible(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  const dismiss = () => {
    localStorage.setItem(STORAGE_KEY, "dismissed");
    setVisible(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (res.ok) {
        setSubmitted(true);
        localStorage.setItem(STORAGE_KEY, "subscribed");
      } else {
        setError(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setError("Connection error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (!visible) return null;

  return (
    <div
      onClick={(e) => { if (e.target === e.currentTarget) dismiss(); }}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(4, 12, 28, 0.92)",
        backdropFilter: "blur(10px)",
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1.5rem",
      }}
    >
      <div
        style={{
          background: "linear-gradient(170deg, #0c1c36 0%, #081422 100%)",
          border: "1px solid rgba(0, 212, 255, 0.18)",
          borderRadius: "20px",
          maxWidth: "520px",
          width: "100%",
          boxShadow: "0 50px 120px rgba(0,0,0,0.8), 0 0 80px rgba(0,212,255,0.05)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Subtle top glow line */}
        <div style={{
          position: "absolute",
          top: 0,
          left: "10%",
          right: "10%",
          height: "1px",
          background: "linear-gradient(90deg, transparent, rgba(0,212,255,0.5), transparent)",
        }} />

        {/* Close button */}
        <button
          onClick={dismiss}
          aria-label="Close"
          style={{
            position: "absolute",
            top: "1.2rem",
            right: "1.2rem",
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "#6a8aaa",
            cursor: "pointer",
            fontSize: "0.9rem",
            lineHeight: 1,
            padding: "0.4rem 0.6rem",
            borderRadius: "6px",
            zIndex: 1,
          }}
        >
          ✕
        </button>

        {!submitted ? (
          <div style={{ padding: "2.5rem" }}>

            {/* Badge */}
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              background: "rgba(255,140,0,0.1)",
              border: "1px solid rgba(255,140,0,0.35)",
              color: "#ffa500",
              padding: "0.35rem 0.9rem",
              borderRadius: "20px",
              fontSize: "0.7rem",
              fontWeight: "700",
              letterSpacing: "2px",
              textTransform: "uppercase",
              marginBottom: "1.6rem",
              fontFamily: "var(--font-syne)",
            }}>
              <span style={{ fontSize: "0.8rem" }}>⚡</span>
              2027 Flash Sale
            </div>

            {/* Headline */}
            <h2 style={{
              fontFamily: "var(--font-fraunces)",
              fontSize: "clamp(2rem, 5vw, 2.6rem)",
              lineHeight: 1.1,
              marginBottom: "0.5rem",
              background: "linear-gradient(135deg, #00d4ff 0%, #e0eeff 50%, #ffa500 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              letterSpacing: "-1px",
            }}>
              Fully Booked<br />for 2026.
            </h2>

            <p style={{
              color: "#6a8aaa",
              fontSize: "0.9rem",
              marginBottom: "1.75rem",
              lineHeight: 1.6,
            }}>
              Sven is flying a full schedule this summer. But 2027 spots are opening early for waitlist members.
            </p>

            {/* Date callout */}
            <div style={{
              background: "linear-gradient(135deg, rgba(255,140,0,0.07) 0%, rgba(255,80,0,0.04) 100%)",
              border: "1px solid rgba(255,140,0,0.3)",
              borderRadius: "12px",
              padding: "1.4rem 1.6rem",
              marginBottom: "1.75rem",
              position: "relative",
              overflow: "hidden",
            }}>
              {/* Background shimmer */}
              <div style={{
                position: "absolute",
                top: "-40px",
                right: "-40px",
                width: "120px",
                height: "120px",
                background: "radial-gradient(circle, rgba(255,165,0,0.08) 0%, transparent 70%)",
                borderRadius: "50%",
              }} />

              <p style={{
                color: "#ffa500",
                fontSize: "0.65rem",
                fontWeight: "700",
                letterSpacing: "2.5px",
                textTransform: "uppercase",
                margin: "0 0 0.4rem",
                fontFamily: "var(--font-syne)",
                opacity: 0.8,
              }}>
                Bookings reopen
              </p>
              <p style={{
                fontFamily: "var(--font-fraunces)",
                fontSize: "clamp(1.6rem, 4vw, 2rem)",
                color: "#f0f4f8",
                margin: "0 0 0.4rem",
                lineHeight: 1,
                letterSpacing: "-0.5px",
              }}>
                November 1st
              </p>
              <p style={{
                color: "#6a8aaa",
                fontSize: "0.82rem",
                margin: 0,
                fontFamily: "var(--font-syne)",
              }}>
                Flash sale window: Nov 1 to Jan 31, 2027
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} style={{ display: "grid", gap: "0.75rem" }}>
              <input
                type="text"
                placeholder="Your name"
                value={formData.name}
                onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                required
                style={inputStyle}
              />
              <input
                type="email"
                placeholder="your.email@example.com"
                value={formData.email}
                onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                required
                style={inputStyle}
              />

              {error && (
                <p style={{ color: "#ef4444", fontSize: "0.82rem", margin: 0 }}>{error}</p>
              )}

              <button
                type="submit"
                disabled={isLoading}
                style={{
                  marginTop: "0.25rem",
                  padding: "1rem",
                  background: isLoading
                    ? "rgba(0,212,255,0.3)"
                    : "linear-gradient(135deg, #00d4ff 0%, #0099bb 100%)",
                  color: "#061020",
                  border: "none",
                  borderRadius: "10px",
                  fontWeight: "700",
                  fontSize: "0.82rem",
                  letterSpacing: "1.5px",
                  textTransform: "uppercase",
                  cursor: isLoading ? "not-allowed" : "pointer",
                  fontFamily: "var(--font-syne)",
                  boxShadow: isLoading ? "none" : "0 8px 24px rgba(0,212,255,0.2)",
                  transition: "all 0.3s ease",
                }}
                onMouseOver={(e) => {
                  if (!isLoading) {
                    (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-3px)";
                    (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 16px 40px rgba(0,212,255,0.4)";
                  }
                }}
                onMouseOut={(e) => {
                  if (!isLoading) {
                    (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)";
                    (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 8px 24px rgba(0,212,255,0.2)";
                  }
                }}
              >
                {isLoading ? "Joining..." : "Notify Me on November 1st"}
              </button>
            </form>

            <button
              onClick={dismiss}
              style={{
                background: "none",
                border: "none",
                color: "#3a5a7a",
                cursor: "pointer",
                fontSize: "0.78rem",
                marginTop: "1rem",
                padding: 0,
                display: "block",
                fontFamily: "var(--font-syne)",
              }}
            >
              No thanks, I'll check back later
            </button>
          </div>
        ) : (
          /* Success state */
          <div style={{ padding: "3rem 2.5rem", textAlign: "center" }}>
            {/* Icon */}
            <div style={{
              width: "64px",
              height: "64px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, rgba(0,212,255,0.15) 0%, rgba(0,212,255,0.05) 100%)",
              border: "1px solid rgba(0,212,255,0.3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.8rem",
              margin: "0 auto 1.5rem",
            }}>
              ✈️
            </div>

            <h3 style={{
              fontFamily: "var(--font-fraunces)",
              fontSize: "1.8rem",
              letterSpacing: "-0.5px",
              marginBottom: "0.75rem",
              background: "linear-gradient(135deg, #00d4ff 0%, #e0eeff 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              You're on the list.
            </h3>

            <p style={{
              color: "#6a8aaa",
              lineHeight: 1.7,
              fontSize: "0.9rem",
              marginBottom: "2rem",
              maxWidth: "340px",
              margin: "0 auto 2rem",
            }}>
              We'll email you on{" "}
              <span style={{ color: "#f0f4f8", fontWeight: "600" }}>November 1st</span>{" "}
              when 2027 bookings open. A confirmation is on its way to your inbox.
            </p>

            <button
              onClick={dismiss}
              style={{
                padding: "0.85rem 2rem",
                background: "linear-gradient(135deg, #00d4ff 0%, #0099bb 100%)",
                color: "#061020",
                border: "none",
                borderRadius: "10px",
                fontWeight: "700",
                fontSize: "0.82rem",
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                cursor: "pointer",
                fontFamily: "var(--font-syne)",
                boxShadow: "0 8px 24px rgba(0,212,255,0.2)",
                transition: "all 0.3s ease",
              }}
              onMouseOver={(e) => {
                (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-3px)";
                (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 16px 40px rgba(0,212,255,0.4)";
              }}
              onMouseOut={(e) => {
                (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 8px 24px rgba(0,212,255,0.2)";
              }}
            >
              See you in November
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "0.85rem 1rem",
  background: "rgba(10, 22, 44, 0.8)",
  border: "1px solid rgba(0, 212, 255, 0.12)",
  borderRadius: "8px",
  color: "#f0f4f8",
  fontFamily: "var(--font-syne)",
  fontSize: "0.9rem",
  outline: "none",
  boxSizing: "border-box",
};
