import { useNavigate } from "react-router-dom";
import {
  LineChart, Line, BarChart, Bar,
  XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer,
} from "recharts";

// ─── Design tokens — Warm Minimalist (Furniture Theme) ───────────────
const C = {
  primary: "#79553D",    // Rich Walnut / Wood tone
  primaryBg: "#F5ECE5",  // Soft warm beige
  bg: "#FAFAFA",         // Off-white minimal background
  surface: "#EFEBE7",    // Muted beige for cards/hover
  border: "#E8E2DD",     // Warm border
  textDark: "#2B2420",   // Deep charcoal brown
  textMuted: "#8A817A",  // Muted earthy gray
  successBg: "#E6ECE5",  // Soft sage green
  successText: "#4A6B46",// Deep sage
  warningBg: "#F9F0E5",  // Muted warm sand
  warningText: "#A86E2E",// Muted amber/orange
  dangerBg: "#F2E6E6",   // Soft terracotta background
  dangerText: "#B85C5C", // Muted terracotta red
};

// ─── Data ───────────────────────────────────────────────────
const chartData = [
  { name: "Jan", orders: 38, revenue: 42000000 },
  { name: "Feb", orders: 54, revenue: 67500000 },
  { name: "Mar", orders: 47, revenue: 58000000 },
  { name: "Apr", orders: 63, revenue: 81000000 },
  { name: "May", orders: 71, revenue: 95000000 },
  { name: "Jun", orders: 89, revenue: 118000000 },
];

const topProducts = [
  { id: 1, name: "Oslo Walnut Sofa",        sales: 142, price: "Rp 8.400.000", pct: 88 },
  { id: 2, name: "Noir Dining Table 6-Seat", sales: 98,  price: "Rp 6.200.000", pct: 61 },
  { id: 3, name: "Linen Queen Bed Frame",    sales: 87,  price: "Rp 5.750.000", pct: 54 },
  { id: 4, name: "Arco Floor Lamp",          sales: 61,  price: "Rp 1.980.000", pct: 38 },
];

const recentOrders = [
  { id: "#TC-4092", customer: "Andika Surya",     item: "Oslo Walnut Sofa ×1",     status: "done",    total: "Rp 8.400.000" },
  { id: "#TC-4091", customer: "Layla Maharani",   item: "Arco Floor Lamp ×2",      status: "process", total: "Rp 3.960.000" },
  { id: "#TC-4090", customer: "Bimo Prasetyo",    item: "Noir Dining Table ×1",    status: "done",    total: "Rp 6.200.000" },
  { id: "#TC-4089", customer: "Clarissa Wulandari", item: "Linen Queen Bed ×1",    status: "cancel",  total: "Rp 5.750.000" },
  { id: "#TC-4088", customer: "Deva Santoso",     item: "Oslo Walnut Sofa ×2",     status: "done",    total: "Rp 16.800.000" },
];

// ─── Custom Tooltip ──────────────────────────────────────────
function CustomTooltip({ active, payload, label, prefix = "" }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: C.bg,
      border: `1px solid ${C.border}`,
      borderRadius: 8,
      padding: "10px 16px",
      fontSize: 13,
      boxShadow: "0 4px 6px -1px rgba(43, 36, 32, 0.1), 0 2px 4px -1px rgba(43, 36, 32, 0.06)",
    }}>
      <p style={{ color: C.textMuted, marginBottom: 4, fontSize: 11, fontWeight: 500 }}>{label}</p>
      <p style={{ color: C.textDark, fontWeight: 700, fontSize: 14 }}>
        {prefix}{payload[0].value.toLocaleString("id-ID")}
      </p>
    </div>
  );
}

// ─── KPI Card ────────────────────────────────────────────────
function KpiCard({ icon, value, label, delta }) {
  const isPositive = delta > 0;
  return (
    <div style={{
      background: C.bg,
      borderRadius: 16,
      padding: "24px",
      border: `1px solid ${C.border}`,
      display: "flex",
      flexDirection: "column",
      gap: 14,
      boxShadow: "0 1px 3px 0 rgba(43, 36, 32, 0.03)",
      transition: "transform 0.2s, box-shadow 0.2s",
      cursor: "default",
    }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow = "0 10px 15px -3px rgba(43, 36, 32, 0.08)";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 1px 3px 0 rgba(43, 36, 32, 0.03)";
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{
          width: 44, height: 44, borderRadius: 12,
          background: C.primaryBg,
          display: "flex", alignItems: "center", justifyContent: "center",
          color: C.primary
        }}>
          {icon(C.primary)}
        </div>
        {delta !== undefined && (
          <span style={{
            fontSize: 12, fontWeight: 600, padding: "4px 10px", borderRadius: 999,
            background: isPositive ? C.successBg : C.dangerBg,
            color: isPositive ? C.successText : C.dangerText,
            display: "flex", alignItems: "center", gap: 4,
          }}>
            {isPositive ? (
              <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="18 15 12 9 6 15"/></svg>
            ) : (
              <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>
            )}
            {Math.abs(delta)}%
          </span>
        )}
      </div>
      <div>
        <p style={{ fontSize: 26, fontWeight: 700, color: C.textDark, lineHeight: 1, letterSpacing: "-0.02em" }}>
          {value}
        </p>
        <p style={{ fontSize: 13, color: C.textMuted, marginTop: 6, fontWeight: 500 }}>
          {label}
        </p>
      </div>
    </div>
  );
}

// ─── Status badge ─────────────────────────────────────────────
function StatusBadge({ status }) {
  const map = {
    done:    { label: "Completed", bg: C.successBg, color: C.successText },
    process: { label: "Processing", bg: C.warningBg, color: C.warningText },
    cancel:  { label: "Cancelled",  bg: C.dangerBg, color: C.dangerText },
  };
  const s = map[status] || map.done;
  return (
    <span style={{
      fontSize: 11, fontWeight: 600, padding: "4px 10px", borderRadius: 999,
      background: s.bg, color: s.color,
    }}>{s.label}</span>
  );
}

// ─── Card wrapper ──────────────────────────────────────────────
function Card({ children, style = {} }) {
  return (
    <div style={{
      background: C.bg,
      borderRadius: 16,
      border: `1px solid ${C.border}`,
      boxShadow: "0 1px 3px 0 rgba(43, 36, 32, 0.03)",
      overflow: "hidden",
      ...style,
    }}>
      {children}
    </div>
  );
}

function CardHeader({ title, action }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "20px 24px 0",
    }}>
      <p style={{
        fontSize: 15, fontWeight: 600, color: C.textDark,
      }}>{title}</p>
      {action}
    </div>
  );
}

// ─── SVG Icons ────────────────────────────────────────────────
const icons = {
  chair:   (c) => <svg width="22" height="22" fill="none" stroke={c} strokeWidth="1.8" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 2v8M18 2v8M4 10h16M8 10v10h8V10M6 16h12"/></svg>,
  check:   (c) => <svg width="22" height="22" fill="none" stroke={c} strokeWidth="1.8" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline strokeLinecap="round" strokeLinejoin="round" points="22 4 12 14.01 9 11.01"/></svg>,
  x:       (c) => <svg width="22" height="22" fill="none" stroke={c} strokeWidth="1.8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line strokeLinecap="round" strokeLinejoin="round" x1="15" y1="9" x2="9" y2="15"/><line strokeLinecap="round" strokeLinejoin="round" x1="9" y1="9" x2="15" y2="15"/></svg>,
  trend:   (c) => <svg width="22" height="22" fill="none" stroke={c} strokeWidth="1.8" viewBox="0 0 24 24"><polyline strokeLinecap="round" strokeLinejoin="round" points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline strokeLinecap="round" strokeLinejoin="round" points="17 6 23 6 23 12"/></svg>,
  userPlus:(c) => <svg width="18" height="18" fill="none" stroke={c} strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line strokeLinecap="round" strokeLinejoin="round" x1="20" y1="8" x2="20" y2="14"/><line strokeLinecap="round" strokeLinejoin="round" x1="23" y1="11" x2="17" y2="11"/></svg>,
  plus:    (c) => <svg width="18" height="18" fill="none" stroke={c} strokeWidth="2" viewBox="0 0 24 24"><line strokeLinecap="round" strokeLinejoin="round" x1="12" y1="5" x2="12" y2="19"/><line strokeLinecap="round" strokeLinejoin="round" x1="5" y1="12" x2="19" y2="12"/></svg>,
};


// ─── Main Dashboard ───────────────────────────────────────────
export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div style={{
      padding: "36px 40px",
      maxWidth: 1400,
      margin: "0 auto",
      background: C.bg, // Menggunakan warna bg off-white untuk area konten utama
      minHeight: "100vh",
      fontFamily: "'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif",
      color: C.textDark,
    }}>

      {/* ── Page header ── */}
      <div style={{
        display: "flex", justifyContent: "space-between", alignItems: "flex-end",
        marginBottom: 32, flexWrap: "wrap", gap: 20,
      }}>
        <div>
          <h1 style={{
            fontSize: 32, fontWeight: 700, color: C.textDark,
            letterSpacing: "-0.02em", lineHeight: 1.1,
            fontFamily: "ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif" // Serif font untuk kesan elegan
          }}>
            Dashboard Overview
          </h1>
          <p style={{ fontSize: 14, color: C.textMuted, marginTop: 8, fontWeight: 500 }}>
            Welcome back — here is what's happening at your showroom today.
          </p>
        </div>

        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <button
            onClick={() => navigate("/customers/add")}
            style={{
              display: "flex", alignItems: "center", gap: 8,
              background: C.bg,
              border: `1px solid ${C.border}`,
              color: C.textDark,
              padding: "10px 18px", borderRadius: 10,
              fontSize: 14, fontWeight: 600, cursor: "pointer",
              transition: "all 0.2s",
              boxShadow: "0 1px 2px 0 rgba(43, 36, 32, 0.05)",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = C.surface;
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = C.bg;
            }}
          >
            {icons.userPlus(C.textMuted)} Add Client
          </button>

          <button
            onClick={() => navigate("/orders/add")}
            style={{
              display: "flex", alignItems: "center", gap: 8,
              background: C.primary,
              border: "none",
              color: "#FFF",
              padding: "10px 20px", borderRadius: 10,
              fontSize: 14, fontWeight: 600, cursor: "pointer",
              transition: "all 0.2s",
              boxShadow: "0 4px 6px -1px rgba(121, 85, 61, 0.25), 0 2px 4px -1px rgba(121, 85, 61, 0.15)", // Muted brown shadow
            }}
            onMouseEnter={e => {
              e.currentTarget.style.opacity = 0.9;
              e.currentTarget.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.opacity = 1;
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            {icons.plus("#FFF")} New Order
          </button>
        </div>
      </div>

      {/* ── KPI Row ── */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: 20, marginBottom: 28,
      }}>
        <KpiCard icon={icons.chair} value="1,050"     label="Total Orders"  delta={8}  />
        <KpiCard icon={icons.check} value="985"       label="Completed"     delta={12} />
        <KpiCard icon={icons.x}     value="65"        label="Cancelled"     delta={-3} />
        <KpiCard icon={icons.trend} value="Rp 462M"   label="Total Revenue" delta={18} />
      </div>

      {/* ── Charts + Bestsellers ── */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr 340px",
        gap: 24, marginBottom: 24,
      }}>

        {/* Line chart */}
        <Card>
          <CardHeader
            title="Revenue Trends"
            action={
              <span style={{ fontSize: 12, fontWeight: 500, color: C.textMuted }}>
                Jan – Jun 2026
              </span>
            }
          />
          <div style={{ padding: "20px 16px 16px" }}>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={chartData} margin={{ top: 4, right: 4, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={C.border} />
                <XAxis dataKey="name" axisLine={false} tickLine={false}
                  tick={{ fill: C.textMuted, fontSize: 12 }} dy={8} />
                <YAxis axisLine={false} tickLine={false}
                  tick={{ fill: C.textMuted, fontSize: 11 }}
                  tickFormatter={v => `${(v / 1000000).toFixed(0)}M`}
                />
                <Tooltip content={<CustomTooltip prefix="Rp " />} cursor={{ stroke: C.border }} />
                <Line
                  type="monotone" dataKey="revenue" stroke={C.primary}
                  strokeWidth={3}
                  dot={{ r: 4, fill: C.bg, stroke: C.primary, strokeWidth: 2 }}
                  activeDot={{ r: 6, fill: C.primary }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Bar chart */}
        <Card>
          <CardHeader
            title="Orders Volume"
            action={
              <span style={{ fontSize: 12, fontWeight: 500, color: C.textMuted }}>
                Monthly
              </span>
            }
          />
          <div style={{ padding: "20px 16px 16px" }}>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={chartData} margin={{ top: 4, right: 4, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={C.border} />
                <XAxis dataKey="name" axisLine={false} tickLine={false}
                  tick={{ fill: C.textMuted, fontSize: 12 }} dy={8} />
                <YAxis axisLine={false} tickLine={false}
                  tick={{ fill: C.textMuted, fontSize: 11 }} />
                <Tooltip cursor={{ fill: C.surface }} content={<CustomTooltip />} />
                <Bar dataKey="orders" fill={C.border} radius={[6, 6, 0, 0]} barSize={32}>
                  {chartData.map((_, i) => (
                    <rect key={i} fill={i === chartData.length - 1 ? C.primary : C.border} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Best sellers */}
        <Card>
          <CardHeader
            title="Best Sellers"
            action={
              <button style={{
                fontSize: 12, fontWeight: 600, color: C.primary,
                background: "none", border: "none", cursor: "pointer",
              }}>
                View All
              </button>
            }
          />
          <div style={{ padding: "20px 24px 24px" }}>
            {topProducts.map((p, i) => (
              <div key={p.id} style={{ marginBottom: i < topProducts.length - 1 ? 20 : 0 }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 8 }}>
                  <span style={{
                    fontSize: 12, fontWeight: 700, color: i === 0 ? C.primary : C.textMuted,
                    width: 16, textAlign: "center", marginTop: 2,
                  }}>
                    {i + 1}
                  </span>
                  <div style={{ flex: 1 }}>
                    <p style={{
                      fontSize: 14, fontWeight: 600, color: C.textDark, marginBottom: 2,
                      whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: 200,
                    }}>
                      {p.name}
                    </p>
                    <p style={{ fontSize: 12, color: C.textMuted }}>{p.price} · {p.sales} sold</p>
                  </div>
                </div>
                <div style={{ marginLeft: 28, height: 6, background: C.surface, borderRadius: 99 }}>
                  <div style={{
                    height: "100%", borderRadius: 99,
                    background: i === 0 ? C.primary : (i === 1 ? "#A88B7D" : "#D1C4BC"), // Menggunakan warna gradasi cokelat/earthy
                    width: `${p.pct}%`,
                    transition: "width 0.8s ease-out",
                  }} />
                </div>
              </div>
            ))}

            {/* Insight */}
            <div style={{
              marginTop: 28,
              background: C.primaryBg,
              borderRadius: 12,
              padding: "16px",
              borderLeft: `4px solid ${C.primary}`,
            }}>
              <p style={{ fontSize: 12, fontWeight: 700, color: C.primary, marginBottom: 4 }}>
                Smart Insight
              </p>
              <p style={{ fontSize: 13, color: C.textDark, lineHeight: 1.5 }}>
                Oslo Walnut Sofa up <strong style={{ color: C.primary }}>31%</strong> this week. Consider running a weekend showcase event.
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* ── Recent Orders Table ── */}
      <Card>
        <CardHeader
          title="Recent Orders"
          action={
            <button style={{
              fontSize: 13, fontWeight: 600, color: C.textDark,
              background: C.bg, border: `1px solid ${C.border}`,
              padding: "6px 12px", borderRadius: 8, cursor: "pointer",
              transition: "background 0.2s",
            }}
            onMouseEnter={e => e.currentTarget.style.background = C.surface}
            onMouseLeave={e => e.currentTarget.style.background = C.bg}>
              View All Orders
            </button>
          }
        />
        <div style={{ padding: "20px 0 0", overflowX: "auto" }}>
          {/* Table head */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "120px 1.5fr 2fr 130px 140px",
            padding: "0 24px 12px",
            borderBottom: `1px solid ${C.border}`,
          }}>
            {["Order ID", "Customer", "Item", "Status", "Total"].map(h => (
              <p key={h} style={{
                fontSize: 12, fontWeight: 600, color: C.textMuted,
                textTransform: "uppercase", letterSpacing: "0.05em",
              }}>{h}</p>
            ))}
          </div>

          {recentOrders.map((o, i) => (
            <div key={o.id}
              style={{
                display: "grid",
                gridTemplateColumns: "120px 1.5fr 2fr 130px 140px",
                padding: "16px 24px", alignItems: "center",
                borderBottom: i < recentOrders.length - 1 ? `1px solid ${C.border}` : "none",
                transition: "background 0.15s",
                cursor: "pointer",
              }}
              onMouseEnter={e => e.currentTarget.style.background = C.surface}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}
            >
              <p style={{ fontSize: 13, fontWeight: 600, color: C.textDark }}>{o.id}</p>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: C.primaryBg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 600, color: C.primary }}>
                  {o.customer.charAt(0)}
                </div>
                <p style={{ fontSize: 14, fontWeight: 500, color: C.textDark }}>{o.customer}</p>
              </div>
              <p style={{ fontSize: 13, color: C.textMuted }}>{o.item}</p>
              <div><StatusBadge status={o.status} /></div>
              <p style={{ fontSize: 14, fontWeight: 600, color: C.textDark }}>{o.total}</p>
            </div>
          ))}
        </div>
      </Card>
      
      {/* ── Footer ── */}
      <p style={{ textAlign: "center", fontSize: 13, color: C.textMuted, marginTop: 40, fontWeight: 500 }}>
        TimberCraft Studio © 2026
      </p>
    </div>
  );
}