import { Bot, Check, Clock, Heart, Inbox, Moon, Plus, Sparkles, Truck, Video } from "lucide-react";
import type { ReactNode } from "react";
import type { MockupKind } from "@/lib/site-data";

/**
 * Code-drawn product screens for the portfolio — every "screenshot" is pure
 * HTML/SVG, so it's crisp at any size and free of image copyright.
 */

/* ---------- Device frames ---------- */

function Browser({ children, url }: { children: ReactNode; url: string }) {
  return (
    <div className="w-[340px] overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-black/10 sm:w-[420px]">
      <div className="flex items-center gap-1.5 border-b border-paper-line bg-paper-soft px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
        <span className="ml-3 flex-1 truncate rounded-md bg-white px-2 py-0.5 text-[10px] text-night-muted">{url}</span>
      </div>
      {children}
    </div>
  );
}

function Phone({ children }: { children: ReactNode }) {
  return (
    <div className="w-[200px] rounded-[2.2rem] bg-night p-2 shadow-2xl ring-1 ring-white/10">
      <div className="relative h-[400px] overflow-hidden rounded-[1.8rem] bg-white">
        <div className="absolute left-1/2 top-2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-night" />
        <div className="h-full px-3.5 pb-4 pt-10">{children}</div>
      </div>
    </div>
  );
}

/* ---------- Screens ---------- */

function MapScreen() {
  const trucks = [
    { x: 22, y: 38, c: "#2F7FE8" },
    { x: 58, y: 24, c: "#1FA55B" },
    { x: 74, y: 62, c: "#E8352B" },
    { x: 40, y: 70, c: "#F5A623" },
  ];
  return (
    <Browser url="app.harbourline.io/fleet">
      <div className="grid grid-cols-[110px_1fr] text-[10px]">
        <div className="space-y-1.5 border-r border-paper-line p-2.5">
          <p className="font-semibold text-night">Active · 128</p>
          {["TRK-204", "TRK-117", "TRK-388", "TRK-052"].map((t, i) => (
            <div key={t} className="flex items-center gap-1.5 rounded-md bg-paper-soft px-1.5 py-1">
              <Truck className="h-3 w-3" style={{ color: trucks[i]?.c }} />
              <span className="font-medium text-night">{t}</span>
            </div>
          ))}
        </div>
        <div className="relative h-[210px] bg-[#EEF3F8]">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
            {/* stylised land masses + roads */}
            <path d="M0 30 Q 20 20 35 35 T 70 30 T 100 40 V 0 H 0 Z" fill="#E1E9F2" />
            <path d="M0 80 Q 30 70 50 85 T 100 75 V 100 H 0 Z" fill="#E1E9F2" />
            <path d="M5 50 C 30 40, 50 60, 95 45" stroke="#fff" strokeWidth="2.2" fill="none" />
            <path d="M30 5 C 35 40, 45 60, 40 95" stroke="#fff" strokeWidth="2.2" fill="none" />
            <path d="M22 38 C 40 30, 50 26, 58 24" stroke="#2F7FE8" strokeWidth="0.8" strokeDasharray="2 1.5" fill="none" />
          </svg>
          {trucks.map((t) => (
            <span
              key={`${t.x}-${t.y}`}
              className="absolute grid h-5 w-5 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white shadow"
              style={{ left: `${t.x}%`, top: `${t.y}%`, background: t.c }}
            >
              <span className="absolute inset-0 animate-ping rounded-full opacity-40" style={{ background: t.c }} />
            </span>
          ))}
          <div className="absolute bottom-2 right-2 rounded-lg bg-white px-2.5 py-1.5 shadow">
            <p className="text-night-muted">TRK-117 · ETA</p>
            <p className="text-xs font-semibold text-night">14:32 · on time</p>
          </div>
        </div>
      </div>
    </Browser>
  );
}

function HealthScreen() {
  return (
    <Phone>
      <p className="text-[10px] text-night-muted">Good morning,</p>
      <p className="font-display text-base font-semibold text-night">Sara</p>
      <div className="mt-3 rounded-2xl bg-brand-green p-3 text-white">
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-white/20 text-[10px] font-bold">DR</span>
          <div>
            <p className="text-[11px] font-semibold">Dr. Rehman</p>
            <p className="text-[9px] opacity-80">General physician</p>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between rounded-xl bg-white/15 px-2.5 py-2 text-[10px]">
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" /> Today · 10:30
          </span>
          <span className="flex items-center gap-1 rounded-full bg-white px-2 py-0.5 font-semibold text-brand-green">
            <Video className="h-3 w-3" /> Join
          </span>
        </div>
      </div>
      <p className="mt-4 text-[11px] font-semibold text-night">Your vitals</p>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {[
          { label: "Heart rate", value: "72", unit: "bpm", Icon: Heart },
          { label: "Sleep", value: "7.4", unit: "hrs", Icon: Moon },
        ].map(({ label, value, unit, Icon }) => (
          <div key={label} className="rounded-xl bg-paper-soft p-2.5">
            <Icon className="h-3.5 w-3.5 text-brand-red" />
            <p className="mt-1.5 text-[9px] text-night-muted">{label}</p>
            <p className="text-sm font-semibold text-night">
              {value} <span className="text-[9px] font-normal text-night-muted">{unit}</span>
            </p>
          </div>
        ))}
      </div>
      <svg viewBox="0 0 160 40" className="mt-3 w-full">
        <path
          d="M0 25 L30 25 L38 10 L46 35 L54 20 L62 25 L100 25 L108 12 L116 32 L124 25 L160 25"
          fill="none"
          stroke="#E8352B"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    </Phone>
  );
}

function FinanceScreen() {
  const bars = [40, 55, 35, 70, 60, 85, 75, 95];
  return (
    <Browser url="kestrel.finance/overview">
      <div className="p-4 text-[10px]">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-night-muted">Total balance</p>
            <p className="font-display text-xl font-semibold text-night">$1,284,920.50</p>
          </div>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-600">+8.4%</span>
        </div>
        <div className="mt-4 flex h-24 items-end gap-2">
          {bars.map((h, i) => (
            <div key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-brand-amber to-brand-orange" style={{ height: `${h}%`, opacity: 0.45 + i * 0.07 }} />
          ))}
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {[
            ["USD", "$612k", "bg-brand-blue"],
            ["EUR", "€402k", "bg-brand-green"],
            ["GBP", "£198k", "bg-brand-red"],
          ].map(([cur, amt, dot]) => (
            <div key={cur} className="rounded-lg border border-paper-line p-2">
              <p className="flex items-center gap-1 text-night-muted">
                <span className={`h-1.5 w-1.5 rounded-full ${dot}`} /> {cur}
              </p>
              <p className="mt-0.5 font-semibold text-night">{amt}</p>
            </div>
          ))}
        </div>
      </div>
    </Browser>
  );
}

function ChatScreen() {
  return (
    <Browser url="verdant.school/feedback">
      <div className="space-y-2.5 p-4 text-[10px]">
        <div className="ml-auto w-fit max-w-[75%] rounded-2xl rounded-br-sm bg-night px-3 py-2 text-white">
          Can you check my essay on climate policy?
        </div>
        <div className="flex gap-2">
          <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-red/10 text-brand-red">
            <Bot className="h-3.5 w-3.5" />
          </span>
          <div className="space-y-2 rounded-2xl rounded-tl-sm border border-paper-line bg-white p-3">
            <p className="font-semibold text-night">Score: 82 / 100</p>
            {[
              ["Argument", 90, "bg-brand-green"],
              ["Evidence", 78, "bg-brand-amber"],
              ["Structure", 74, "bg-brand-orange"],
            ].map(([k, v, c]) => (
              <div key={k as string}>
                <div className="flex justify-between text-night-muted">
                  <span>{k}</span>
                  <span>{v}</span>
                </div>
                <div className="mt-0.5 h-1.5 rounded-full bg-paper-soft">
                  <div className={`h-full rounded-full ${c}`} style={{ width: `${v}%` }} />
                </div>
              </div>
            ))}
            <p className="flex items-center gap-1 text-night-muted">
              <Sparkles className="h-3 w-3 text-brand-red" /> Add one statistic to paragraph 2.
            </p>
          </div>
        </div>
      </div>
    </Browser>
  );
}

function MenuScreen() {
  const items = [
    ["Chicken karahi", "$14", "#E8352B"],
    ["Mango lassi", "$4", "#F5A623"],
    ["Garlic naan", "$3", "#FF7A1A"],
  ];
  return (
    <Phone>
      <div className="flex items-center justify-between">
        <p className="font-display text-base font-semibold text-night">Menu</p>
        <span className="rounded-full bg-brand-amber/15 px-2 py-0.5 text-[9px] font-semibold text-brand-amber-deep">
          ★ 240 pts
        </span>
      </div>
      <div className="mt-3 flex gap-1.5 text-[9px] font-medium">
        {["Popular", "Mains", "Drinks"].map((c, i) => (
          <span key={c} className={i === 0 ? "rounded-full bg-night px-2.5 py-1 text-white" : "rounded-full bg-paper-soft px-2.5 py-1 text-night-muted"}>
            {c}
          </span>
        ))}
      </div>
      <div className="mt-3 space-y-2">
        {items.map(([name, price, color]) => (
          <div key={name} className="flex items-center gap-2.5 rounded-xl bg-paper-soft p-2">
            <span
              className="h-11 w-11 shrink-0 rounded-lg"
              style={{ background: `radial-gradient(circle at 35% 35%, #FFE3B0, ${color})` }}
            />
            <div className="flex-1">
              <p className="text-[11px] font-semibold text-night">{name}</p>
              <p className="text-[10px] text-night-muted">{price}</p>
            </div>
            <span className="grid h-6 w-6 place-items-center rounded-full bg-night text-white">
              <Plus className="h-3 w-3" />
            </span>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between rounded-2xl bg-brand-orange px-3 py-2.5 text-[10px] font-semibold text-white">
        <span>3 items · $21</span>
        <span>Checkout →</span>
      </div>
    </Phone>
  );
}

function InboxScreen() {
  const rows = [
    ["Ayesha K.", "Refund not received", "Urgent", "bg-brand-red/10 text-brand-red"],
    ["Tom B.", "How do I export reports?", "How-to", "bg-brand-blue/10 text-brand-blue"],
    ["Lina M.", "Love the new update!", "Praise", "bg-brand-green/10 text-brand-green"],
  ];
  return (
    <Browser url="beacon.support/inbox">
      <div className="grid grid-cols-[1fr_1.1fr] text-[10px]">
        <div className="border-r border-paper-line">
          <p className="flex items-center gap-1 border-b border-paper-line px-3 py-2 font-semibold text-night">
            <Inbox className="h-3 w-3" /> Inbox · 12
          </p>
          {rows.map(([who, subject, tag, cls], i) => (
            <div key={who} className={`border-b border-paper-line px-3 py-2 ${i === 0 ? "bg-paper-soft" : ""}`}>
              <div className="flex items-center justify-between">
                <span className="font-semibold text-night">{who}</span>
                <span className={`rounded-full px-1.5 py-0.5 text-[8px] font-semibold ${cls}`}>{tag}</span>
              </div>
              <p className="truncate text-night-muted">{subject}</p>
            </div>
          ))}
        </div>
        <div className="p-3">
          <p className="font-semibold text-night">Refund not received</p>
          <p className="mt-1 text-night-muted">Order #4821 · 3 days ago</p>
          <div className="mt-3 rounded-lg border border-brand-blue/30 bg-brand-blue/5 p-2">
            <p className="flex items-center gap-1 font-semibold text-brand-blue">
              <Sparkles className="h-3 w-3" /> AI draft
            </p>
            <p className="mt-1 text-night-muted">
              Hi Ayesha — your refund was issued today and should arrive within 2 business days.
            </p>
          </div>
          <div className="mt-2 flex gap-1.5">
            <span className="flex items-center gap-1 rounded-md bg-night px-2 py-1 font-semibold text-white">
              <Check className="h-3 w-3" /> Send
            </span>
            <span className="rounded-md border border-paper-line px-2 py-1 text-night-muted">Edit</span>
          </div>
        </div>
      </div>
    </Browser>
  );
}

function GameScreen() {
  return (
    <Phone>
      {/* The game fills the whole screen, so pull it under the notch area */}
      <div className="-mx-3.5 -mb-4 -mt-10 relative h-[400px] overflow-hidden bg-gradient-to-b from-[#16235C] via-[#2F7FE8] to-[#FFC94D]">
        {/* Distant mountains */}
        <svg viewBox="0 0 200 60" preserveAspectRatio="none" className="absolute bottom-0 h-24 w-full">
          <path d="M0 60 L0 35 L30 15 L55 38 L85 10 L120 40 L150 20 L200 42 L200 60 Z" fill="#E8352B" fillOpacity="0.35" />
          <path d="M0 60 L0 48 L40 30 L70 50 L110 28 L160 52 L200 38 L200 60 Z" fill="#B26B00" fillOpacity="0.5" />
        </svg>
        {/* Clouds */}
        {[
          [10, 120, 50],
          [100, 190, 40],
          [40, 270, 60],
        ].map(([left, top, w]) => (
          <span key={`${left}-${top}`} className="absolute h-4 rounded-full bg-white/40" style={{ left, top, width: w }} />
        ))}
        {/* Coins trail */}
        {[
          [70, 170],
          [95, 158],
          [120, 157],
          [145, 168],
        ].map(([left, top]) => (
          <span
            key={left}
            className="absolute h-3.5 w-3.5 rounded-full border-2 border-brand-amber-deep bg-brand-amber-soft"
            style={{ left, top }}
          />
        ))}
        {/* Courier eagle carrying a parcel */}
        <svg viewBox="0 0 48 36" className="absolute left-5 top-[150px] h-12 w-16 drop-shadow-lg">
          <path d="M2 16 L22 4 L46 14 L28 16 L22 26 L16 17 Z" fill="#E8352B" />
          <path d="M22 4 L30 0 L26 10 Z" fill="#FF7A1A" />
          <circle cx="38" cy="12" r="1.8" fill="white" />
          <rect x="17" y="24" width="10" height="9" rx="1.5" fill="#B26B00" />
          <path d="M22 24 V33" stroke="#FFC94D" strokeWidth="1.2" />
        </svg>
        {/* HUD */}
        <div className="absolute inset-x-3 top-9 flex items-center justify-between">
          <span className="rounded-lg bg-black/35 px-2 py-1 font-mono text-[10px] font-bold text-white">🪙 1,240</span>
          <span className="rounded-lg bg-black/35 px-2 py-1 font-mono text-[10px] font-bold text-white">LVL 18</span>
        </div>
        <div className="absolute inset-x-3 top-[68px] h-1.5 overflow-hidden rounded-full bg-black/30">
          <div className="h-full w-2/3 rounded-full bg-brand-green" />
        </div>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white px-4 py-1.5 text-[10px] font-bold text-night shadow-lg">
          Deliveries 7 / 10
        </div>
      </div>
    </Phone>
  );
}

function GrowthScreen() {
  const traffic = [18, 22, 21, 30, 34, 41, 47, 58, 63, 74, 82, 96];
  const max = Math.max(...traffic);
  const path = traffic.map((v, i) => `${i === 0 ? "M" : "L"} ${i * 20} ${60 - (v / max) * 55}`).join(" ");
  return (
    <Browser url="growth.brightsmile.example/report">
      <div className="p-4 text-[10px]">
        <div className="grid grid-cols-3 gap-2">
          {[
            ["Organic visits", "Tracked", "text-brand-green"],
            ["Ad ROAS", "Weekly", "text-brand-blue"],
            ["Bookings", "Live", "text-brand-red"],
          ].map(([k, v, c]) => (
            <div key={k} className="rounded-lg border border-paper-line p-2">
              <p className="text-night-muted">{k}</p>
              <p className={`text-sm font-semibold ${c}`}>{v}</p>
            </div>
          ))}
        </div>
        <svg viewBox="0 0 220 62" className="mt-3 w-full">
          <path d={`${path} L 220 62 L 0 62 Z`} fill="#1FA55B" fillOpacity="0.12" />
          <path d={path} fill="none" stroke="#1FA55B" strokeWidth="2" strokeLinejoin="round" />
        </svg>
        <p className="mt-2 font-semibold text-night">Top keywords</p>
        {[
          ["dentist near me", "#1"],
          ["teeth whitening cost", "#2"],
          ["emergency dental clinic", "#1"],
        ].map(([kw, pos]) => (
          <div key={kw} className="mt-1 flex justify-between rounded-md bg-paper-soft px-2 py-1">
            <span className="text-night-muted">{kw}</span>
            <span className="font-semibold text-brand-green">{pos}</span>
          </div>
        ))}
      </div>
    </Browser>
  );
}

const SCREENS: Record<MockupKind, () => ReactNode> = {
  game: GameScreen,
  growth: GrowthScreen,
  map: MapScreen,
  health: HealthScreen,
  finance: FinanceScreen,
  chat: ChatScreen,
  menu: MenuScreen,
  inbox: InboxScreen,
};

export function ProjectMockup({ kind }: { kind: MockupKind }) {
  const Screen = SCREENS[kind];
  return <Screen />;
}
