import { NavLink } from "react-router-dom";

// ─── Design tokens — Warm Minimalist (Furniture Theme) ───────────────
const C = {
  primary: "#79553D",    // Rich Walnut / Wood tone
  primaryBg: "#F5ECE5",  // Soft warm beige
  primaryHover: "#634430",
  bg: "#FAFAFA",         // Off-white minimal background
  surface: "#EFEBE7",    // Muted beige for hover
  border: "#E8E2DD",     // Warm border
  textDark: "#2B2420",   // Deep charcoal brown
  textMuted: "#8A817A",  // Muted earthy gray
  warning: "#D97706",
  info: "#476A8A",       // Muted slate blue
  danger: "#B85C5C",     // Muted terracotta red
};

// ── Icon components ──────────────────────────────────────────
const FurnitureIcon = () => (
  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
    {/* Simple Armchair / Sofa Icon */}
    <path d="M5 10v6"/>
    <path d="M19 10v6"/>
    <rect x="5" y="16" width="14" height="3" rx="1"/>
    <path d="M7 10V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v4"/>
  </svg>
);
const DashIcon = () => (
  <svg className="w-[18px] h-[18px] flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/>
    <rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>
  </svg>
);
const OrderIcon = () => (
  <svg className="w-[18px] h-[18px] flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/>
    <rect x="9" y="3" width="6" height="4" rx="1"/>
    <line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="16" x2="13" y2="16"/>
  </svg>
);
const CustomerIcon = () => (
  <svg className="w-[18px] h-[18px] flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);
const WarnIcon = ({ color }) => (
  <svg className="w-[16px] h-[16px] flex-shrink-0" fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
    <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
  </svg>
);
const LockIcon = ({ color }) => (
  <svg className="w-[16px] h-[16px] flex-shrink-0" fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
);
const BanIcon = ({ color }) => (
  <svg className="w-[16px] h-[16px] flex-shrink-0" fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>
  </svg>
);
const PlusIcon = () => (
  <svg className="w-[16px] h-[16px]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

// ── Sub-components ────────────────────────────────────────────
function SectionLabel({ children }) {
  return (
    <p className="text-[11px] font-bold uppercase tracking-[0.12em] px-3 mb-2" style={{ color: C.textMuted }}>
      {children}
    </p>
  );
}

function NavItem({ to, end, icon, label, badge }) {
  return (
    <NavLink
      to={to}
      end={end}
      className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14px] font-medium mb-1 transition-all duration-200 no-underline"
      style={({ isActive }) => ({
        background: isActive ? C.primaryBg : "transparent",
        color: isActive ? C.primary : C.textMuted,
      })}
      onMouseEnter={e => {
        if (!e.currentTarget.classList.contains("active")) {
          e.currentTarget.style.background = C.surface;
          e.currentTarget.style.color = C.textDark;
        }
      }}
      onMouseLeave={e => {
        if (!e.currentTarget.classList.contains("active")) {
          e.currentTarget.style.background = "transparent";
          e.currentTarget.style.color = C.textMuted;
        }
      }}
    >
      {({ isActive }) => (
        <>
          <span style={{ color: isActive ? C.primary : C.textMuted }}>{icon}</span>
          <span className="flex-1">{label}</span>
          {badge && (
            <span
              className="text-[11px] font-bold px-2 py-0.5 rounded-full"
              style={{
                background: isActive ? C.primary : "transparent",
                color: isActive ? "#FFF" : C.textDark,
                border: isActive ? "none" : `1px solid ${C.border}`
              }}
            >
              {badge}
            </span>
          )}
        </>
      )}
    </NavLink>
  );
}

function StatusItem({ to, icon, label, code, dotColor }) {
  return (
    <NavLink
      to={to}
      className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium mb-1 no-underline transition-all duration-200"
      style={{ color: C.textMuted }}
      onMouseEnter={e => { e.currentTarget.style.background = C.surface; e.currentTarget.style.color = C.textDark; }}
      onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = C.textMuted; }}
    >
      {icon}
      <span className="flex-1">{label}</span>
      <span className="text-[12px]" style={{ color: C.textMuted }}>{code}</span>
      <span className="w-2 h-2 rounded-full flex-shrink-0 ml-1" style={{ background: dotColor }} />
    </NavLink>
  );
}

// ── Main Sidebar ──────────────────────────────────────────────
export default function Sidebar() {
  return (
    <aside
      className="w-64 h-screen flex-shrink-0 flex flex-col justify-between px-4 py-6 sticky top-0 z-40 hidden lg:flex"
      style={{ 
        background: C.bg, 
        borderRight: `1px solid ${C.border}`,
        fontFamily: "'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif"
      }}
    >
      <div>
        {/* Brand */}
        <div className="flex items-center gap-3 px-2 mb-8">
          <div
            className="w-10 h-10 rounded-[10px] flex items-center justify-center flex-shrink-0 shadow-sm"
            style={{ background: C.primary }}
          >
            <FurnitureIcon />
          </div>
          <div>
            <p className="font-serif font-bold text-[20px] leading-tight tracking-tight" style={{ color: C.textDark }}>
              TimberCraft
            </p>
            <p className="text-[10px] font-medium uppercase tracking-[0.1em] mt-0.5" style={{ color: C.textMuted }}>
              Store Admin
            </p>
          </div>
        </div>

        {/* Main Menu */}
        <div className="mb-6">
          <SectionLabel>Overview</SectionLabel>
          <NavItem to="/" end icon={<DashIcon />} label="Dashboard" badge="New" />
          <NavItem to="/orders" icon={<OrderIcon />} label="Orders" badge="12" />
          <NavItem to="/customers" icon={<CustomerIcon />} label="Clients" />
        </div>

        {/* Divider */}
        <div className="h-px mb-6 mx-2" style={{ background: C.border }} />

        {/* System Status */}
        <div>
          <SectionLabel>System Logs</SectionLabel>
          <StatusItem to="/400" icon={<WarnIcon color={C.warning} />} label="Bad Request" code="400" dotColor={C.warning} />
          <StatusItem to="/401" icon={<LockIcon color={C.info} />} label="Unauthorized" code="401" dotColor={C.info} />
          <StatusItem to="/403" icon={<BanIcon color={C.danger} />} label="Forbidden" code="403" dotColor={C.danger} />
        </div>
      </div>

      {/* Bottom */}
      <div>
        {/* CTA Card */}
        <div className="rounded-2xl p-5 mb-4 relative overflow-hidden shadow-sm" style={{ background: C.primaryBg, border: `1px solid ${C.border}` }}>
          <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-10" style={{ background: C.primary }} />
          
          <p className="text-[13px] font-medium leading-relaxed mb-4 relative z-10" style={{ color: C.textDark }}>
            Ready to showcase your new seasonal collection?
          </p>
          
          <button
            className="w-full flex items-center justify-center gap-2 rounded-xl py-2.5 text-[13px] font-semibold transition-all duration-200 active:scale-[0.98] relative z-10 shadow-sm text-white"
            style={{ background: C.primary }}
            onMouseEnter={e => { e.currentTarget.style.background = C.primaryHover; }}
            onMouseLeave={e => { e.currentTarget.style.background = C.primary; }}
          >
            <PlusIcon />
            Add Product
          </button>
        </div>

        {/* Footer */}
        <div className="px-2 text-center">
          <p className="text-[12px] font-semibold" style={{ color: C.textDark }}>TimberCraft Studio</p>
          <p className="text-[11px] mt-1" style={{ color: C.textMuted }}>© 2026 All Rights Reserved</p>
        </div>
      </div>
    </aside>
  );
}