import { useState } from "react";

// Palet warna baru: Warm Minimalist (Furniture Theme)
const C = {
  primary: "#79553D",    // Rich Walnut / Wood tone
  primaryBg: "#F5ECE5",  // Soft warm beige
  bg: "#FAFAFA",         // Off-white minimal background
  surface: "#EFEBE7",    // Muted beige for inputs/hover
  border: "#E8E2DD",     // Warm border
  textDark: "#2B2420",   // Deep charcoal brown
  textMuted: "#8A817A",  // Muted earthy gray
  alert: "#B85C5C",      // Muted terracotta red for notifications
  successBg: "#E6ECE5",  // Soft sage green
  successText: "#4A6B46",// Deep sage
  successDot: "#62825E", // Muted green dot
};

// Logo disesuaikan dengan tema furnitur minimalis
const FurnitureLogo = () => (
  <svg width="20" height="20" fill="none" stroke={C.primary} strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 10v6"/>
    <path d="M19 10v6"/>
    <rect x="5" y="16" width="14" height="3" rx="1"/>
    <path d="M7 10V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v4"/>
  </svg>
);

function IconBtn({ children, title, isActive }) {
  return (
    <button
      title={title}
      style={{
        width: 40, height: 40,
        display: "flex", alignItems: "center", justifyContent: "center",
        borderRadius: "50%",
        border: "none",
        background: isActive ? C.primaryBg : "transparent",
        color: isActive ? C.primary : C.textMuted,
        cursor: "pointer",
        transition: "all 0.2s ease",
        position: "relative",
      }}
      onMouseEnter={e => {
        if (!isActive) {
          e.currentTarget.style.background = C.surface;
          e.currentTarget.style.color = C.textDark;
        }
      }}
      onMouseLeave={e => {
        if (!isActive) {
          e.currentTarget.style.background = "transparent";
          e.currentTarget.style.color = C.textMuted;
        }
      }}
    >
      {children}
    </button>
  );
}

export default function Header() {
  const [rot, setRot] = useState(0);

  return (
    <header style={{
      position: "relative",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 24px",
      height: 72,
      gap: 24,
      background: C.bg,
      boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.03)", // Bayangan lebih soft
      borderBottom: `1px solid ${C.border}`,
      fontFamily: "'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif",
    }}>
      
      {/* ── Brand ── */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
        <div style={{
          width: 40, height: 40, borderRadius: 12,
          background: C.primaryBg,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <FurnitureLogo />
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <h1 style={{
            margin: 0, fontWeight: 700, fontSize: 18, lineHeight: 1.2,
            letterSpacing: "-0.02em", color: C.textDark,
            fontFamily: "ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif" // Gaya elegan serif
          }}>
            TimberCraft<span style={{ color: C.primary }}>.</span>
          </h1>
          <span style={{
            fontSize: 11, fontWeight: 500,
            color: C.textMuted, marginTop: 2,
            textTransform: "uppercase", letterSpacing: "0.05em"
          }}>
            Workspace
          </span>
        </div>
      </div>

      {/* ── Search (Earthy Minimalist) ── */}
      <div style={{ position: "relative", flex: 1, maxWidth: 480 }}>
        <svg style={{
          position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)",
          width: 16, height: 16, color: C.textMuted, pointerEvents: "none",
        }} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          placeholder="Search products or orders..."
          style={{
            width: "100%", height: 44,
            paddingLeft: 42, paddingRight: 60,
            borderRadius: 999,
            background: C.surface,
            border: `1px solid transparent`,
            color: C.textDark,
            fontSize: 14,
            outline: "none",
            transition: "all 0.2s",
          }}
          onFocus={e => {
            e.target.style.background = C.bg;
            e.target.style.borderColor = C.primary;
            e.target.style.boxShadow = `0 0 0 3px ${C.primaryBg}`;
          }}
          onBlur={e => {
            e.target.style.background = C.surface;
            e.target.style.borderColor = "transparent";
            e.target.style.boxShadow = "none";
          }}
        />
        <div style={{
          position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)",
          display: "flex", gap: 4,
        }}>
          <span style={{
            padding: "2px 8px", borderRadius: 12,
            fontSize: 11, fontWeight: 600,
            background: C.bg,
            border: `1px solid ${C.border}`,
            color: C.textMuted,
          }}>⌘K</span>
        </div>
      </div>

      {/* ── Right Section ── */}
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>

        {/* Status Badge (Soft Sage Green) */}
        <div style={{
          display: "flex", alignItems: "center", gap: 6,
          padding: "6px 12px", borderRadius: 999,
          background: C.successBg, color: C.successText,
          fontSize: 12, fontWeight: 600,
          marginRight: 8,
        }}>
          <span style={{
            width: 6, height: 6, borderRadius: "50%",
            background: C.successDot,
            animation: "pulse 2.5s infinite",
          }} />
          System Normal
        </div>

        {/* Icons */}
        <IconBtn title="Analytics">
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </IconBtn>

        {/* Settings with rotation state */}
        <div onClick={() => setRot(r => r + 45)}>
          <IconBtn title="Settings">
            <svg style={{ transform: `rotate(${rot}deg)`, transition: "transform 0.3s ease", width: 20, height: 20 }}
              fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </IconBtn>
        </div>

        <IconBtn title="Notifications">
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          <span style={{
            position: "absolute", top: 10, right: 10,
            width: 8, height: 8, borderRadius: "50%",
            background: C.alert,
            border: `2px solid ${C.bg}`,
          }} />
        </IconBtn>

        <div style={{ width: 1, height: 28, background: C.border, margin: "0 8px" }} />

        {/* ── Profile ── */}
        <button
          style={{
            display: "flex", alignItems: "center", gap: 10,
            padding: "4px 12px 4px 4px",
            borderRadius: 999,
            border: `1px solid transparent`,
            background: "transparent",
            cursor: "pointer",
            transition: "all 0.2s",
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = C.surface;
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = "transparent";
          }}
        >
          <div style={{
            width: 36, height: 36, borderRadius: "50%",
            background: C.primary,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 13, fontWeight: 700, color: C.bg,
            flexShrink: 0,
          }}>
            AR
          </div>
          <div style={{ textAlign: "left", display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: C.textDark, lineHeight: 1.2 }}>Ahmad Reza</span>
            <span style={{ fontSize: 11, fontWeight: 500, color: C.textMuted, marginTop: 2 }}>Store Manager</span>
          </div>
          <svg style={{ marginLeft: 4 }} width="14" height="14" fill="none" stroke={C.textMuted} strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>

      </div>

      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }`}</style>
    </header>
  );
}