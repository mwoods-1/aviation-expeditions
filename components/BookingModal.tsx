"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const STORAGE_KEY = "ae_caribou_modal_2027";

// Midnight Alaska time after the last flight day (April 5, 2027)
export const CARIBOU_SALE_END = Date.parse("2027-04-06T00:00:00-08:00");

export default function BookingModal() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (Date.now() >= CARIBOU_SALE_END) return;
    if (localStorage.getItem(STORAGE_KEY)) return;
    const timer = setTimeout(() => setVisible(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  const dismiss = () => {
    localStorage.setItem(STORAGE_KEY, "dismissed");
    setVisible(false);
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
        role="dialog"
        aria-modal="true"
        aria-labelledby="caribou-sale-title"
        style={{
          background: "linear-gradient(170deg, #0c1c36 0%, #081422 100%)",
          border: "1px solid rgba(0, 212, 255, 0.18)",
          borderRadius: "20px",
          maxWidth: "520px",
          width: "100%",
          maxHeight: "100%",
          overflowY: "auto",
          boxShadow: "0 50px 120px rgba(0,0,0,0.8), 0 0 80px rgba(0,212,255,0.05)",
          position: "relative",
        }}
      >
        <button
          onClick={dismiss}
          aria-label="Close"
          style={{
            position: "absolute",
            top: "1rem",
            right: "1rem",
            background: "rgba(4, 12, 28, 0.75)",
            border: "1px solid rgba(255,255,255,0.25)",
            color: "#f0f4f8",
            cursor: "pointer",
            fontSize: "0.9rem",
            lineHeight: 1,
            padding: "0.5rem 0.7rem",
            borderRadius: "6px",
            zIndex: 1,
          }}
        >
          ✕
        </button>

        <img
          src="/images/winter_2026/winter_flying2.jpeg"
          alt="Caribou crossing a snowy slope, seen from the air"
          style={{
            display: "block",
            width: "100%",
            height: "clamp(120px, min(32vh, 42vw), 260px)",
            objectFit: "cover",
          }}
        />

        <div style={{ padding: "1.75rem 2rem 2rem" }}>
          <p style={{
            color: "#ffa500",
            fontSize: "0.75rem",
            fontWeight: "700",
            letterSpacing: "2px",
            textTransform: "uppercase",
            margin: "0 0 0.75rem",
            fontFamily: "var(--font-syne)",
          }}>
            ⚡ Flash Sale
          </p>

          <h2
            id="caribou-sale-title"
            style={{
              fontFamily: "var(--font-fraunces)",
              fontSize: "clamp(1.8rem, 5vw, 2.4rem)",
              lineHeight: 1.1,
              margin: "0 0 0.75rem",
              color: "#f0f4f8",
              letterSpacing: "-1px",
            }}
          >
            See the Caribou from Above
          </h2>

          <p style={{
            color: "#a8b8cc",
            fontSize: "0.95rem",
            margin: "0 0 1.25rem",
            lineHeight: 1.6,
          }}>
            Fly with Sven over the Brooks Range on a caribou flightseeing tour. Send an inquiry for pricing and availability.
          </p>

          <div style={{
            background: "rgba(255,140,0,0.07)",
            border: "1px solid rgba(255,140,0,0.3)",
            borderRadius: "12px",
            padding: "1rem 1.25rem",
            marginBottom: "1.25rem",
          }}>
            <p style={{
              color: "#ffa500",
              fontSize: "0.8rem",
              fontWeight: "600",
              margin: "0 0 0.3rem",
              fontFamily: "var(--font-syne)",
            }}>
              Flights available
            </p>
            <p style={{
              fontFamily: "var(--font-fraunces)",
              fontSize: "clamp(1.05rem, 4vw, 1.5rem)",
              color: "#f0f4f8",
              margin: 0,
              lineHeight: 1.2,
            }}>
              February 25 – April 5, 2027
            </p>
          </div>

          <Link
            href="/inquiry"
            onClick={dismiss}
            style={{
              display: "block",
              textAlign: "center",
              padding: "1rem",
              background: "linear-gradient(135deg, #00d4ff 0%, #0099bb 100%)",
              color: "#061020",
              borderRadius: "10px",
              fontWeight: "700",
              fontSize: "0.95rem",
              textDecoration: "none",
              fontFamily: "var(--font-syne)",
            }}
          >
            Inquire Now
          </Link>
        </div>
      </div>
    </div>
  );
}
