
"use client";

import { useState } from "react";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");

  function handleFileChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const selected = event.target.files?.[0];

    if (!selected) return;

    if (!selected.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    if (selected.size > 10 * 1024 * 1024) {
      alert("Image must be smaller than 10 MB.");
      return;
    }

    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  }

  return (
    <main style={{
      minHeight: "100vh",
      padding: "40px 20px",
      background: "#080d18",
      color: "white",
      fontFamily: "Arial, sans-serif"
    }}>
      <div style={{
        maxWidth: "850px",
        margin: "auto",
        textAlign: "center"
      }}>
        <h1 style={{ fontSize: "42px", color: "#38bdf8" }}>
          VISIONGUARD
        </h1>

        <p style={{ color: "#cbd5e1", fontSize: "18px" }}>
          AI-Powered Cloud-Based Image Moderation
        </p>

        <section style={{
          marginTop: "45px",
          padding: "30px",
          border: "1px solid #334155",
          borderRadius: "18px",
          background: "#111827"
        }}>
          <h2>Upload an Image</h2>

          <p style={{ color: "#94a3b8" }}>
            Select an image to prepare it for moderation.
          </p>

          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
          />

          {preview && (
            <div style={{ marginTop: "25px" }}>
              <img
                src={preview}
                alt="Selected image preview"
                style={{
                  maxWidth: "100%",
                  maxHeight: "350px",
                  borderRadius: "12px"
                }}
              />
              <p>{file?.name}</p>
            </div>
          )}

          <p style={{
            marginTop: "25px",
            color: "#fbbf24"
          }}>
            Moderation service setup is the next step.
          </p>

          <button
            disabled
            style={{
              padding: "14px 25px",
              background: "#334155",
              color: "#cbd5e1",
              border: "none",
              borderRadius: "8px",
              cursor: "not-allowed"
            }}
          >
            Moderation API Coming Soon
          </button>
        </section>

        <p style={{
          marginTop: "35px",
          color: "#64748b"
        }}>
          Powered by AWS and AI technology
        </p>
      </div>
    </main>
  );
}
