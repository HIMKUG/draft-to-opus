import React, {type CSSProperties, type ReactNode} from "react";
import {Easing, interpolate, staticFile} from "remotion";

export const C = {
  ink: "#0A151D",
  deep: "#061017",
  petrol: "#0D222C",
  paper: "#F6F2E7",
  sheet: "#FFFCF4",
  rule: "#E1D9C7",
  white: "#F3EFE4",
  muted: "#9CAFB4",
  dim: "#6D8086",
  amber: "#E1B167",
  lime: "#DCE8A4",
  mint: "#A8F3D6",
  pro: "#3E7A55",
  semi: "#B0792E",
  draft: "#BC5147",
  fast: "#5C9CB4",
  opus: "#A98BD4",
};

export const pos = (left: number, top: number, width?: number, height?: number): CSSProperties => ({
  position: "absolute",
  left,
  top,
  width,
  height,
});

export const lin = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});

export const ease = (f: number, a: number, b: number) => Easing.bezier(0.2, 0.78, 0.22, 1)(lin(f, a, b));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const file = staticFile;

export function MotionText({
  children,
  f,
  at = 0,
  style,
}: {
  children: ReactNode;
  f: number;
  at?: number;
  style?: CSSProperties;
}) {
  const k = ease(f, at, at + 20);
  return (
    <div style={{...style, overflow: "hidden"}}>
      <div style={{transform: `translateY(${(1 - k) * 62}px)`, opacity: 0.12 + 0.88 * k}}>{children}</div>
    </div>
  );
}

function Mark({color, accent, size}: {color: string; accent: string; size: number}) {
  return (
    <svg width={size} height={size * 0.86} viewBox="0 0 52 44" fill="none">
      <rect x="3" y="9" width="21" height="26" rx="3.5" stroke={accent} strokeWidth="2.4" strokeDasharray="4 3.4" />
      <path d="M9 16h9M9 22h6M9 28h8" stroke={accent} strokeWidth="1.7" opacity=".62" strokeLinecap="round" />
      <rect x="30" y="9" width="19" height="26" rx="3.5" fill={accent} />
      <path d="M34.5 22h10" stroke={color} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M25.5 22h3" stroke={accent} strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function Brand({dark = true, compact = false}: {dark?: boolean; compact?: boolean}) {
  const fg = dark ? C.white : C.ink;
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: compact ? 11 : 14,
        color: fg,
        fontWeight: 800,
        fontSize: compact ? 33 : 42,
        lineHeight: 1,
      }}
    >
      <Mark color={dark ? C.ink : C.sheet} accent={dark ? C.amber : C.semi} size={compact ? 42 : 50} />
      <span style={{letterSpacing: -0.6}}>草稿到作品</span>
      {!compact && (
        <span
          style={{
            fontFamily: "Film Display",
            fontSize: 21,
            letterSpacing: 2.2,
            color: dark ? C.muted : "#8B8171",
            fontWeight: 600,
            marginLeft: 4,
            marginTop: 2,
          }}
        >
          DRAFT → OPUS
        </span>
      )}
    </div>
  );
}

export const steps = ["三阶扫描", "健康评分", "编辑报告", "分层执行"];

export function Mast({active, light = false}: {active: number; light?: boolean}) {
  const fg = light ? C.ink : C.white;
  const subtle = light ? "#7C766A" : "#93A7AC";
  return (
    <div style={{...pos(72, 36, 1776, 48), display: "flex", alignItems: "center", justifyContent: "space-between", color: fg}}>
      <Brand dark={!light} compact />
      <div style={{display: "flex", alignItems: "center", gap: 19}}>
        {steps.map((v, i) => (
          <React.Fragment key={v}>
            {i > 0 && <span style={{width: 26, height: 1, background: light ? "#C3BAA8" : "#435B62"}} />}
            <span
              style={{
                fontSize: 23,
                fontWeight: i === active ? 720 : 470,
                color: i === active ? fg : subtle,
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              {i === active && <i style={{width: 9, height: 9, background: light ? C.semi : C.amber, borderRadius: "50%"}} />}
              {v}
            </span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

export function Icon({
  name,
  size = 56,
  color = "currentColor",
  sw = 2.1,
}: {
  name: string;
  size?: number;
  color?: string;
  sw?: number;
}) {
  const drawing: Record<string, ReactNode> = {
    scan: (
      <>
        <circle cx="21" cy="21" r="12" />
        <path d="m30.5 30.5 9 9" />
        <path d="M15 21h12M21 15v12" opacity=".7" />
      </>
    ),
    gauge: (
      <>
        <path d="M7 33a17 17 0 1 1 34 0" />
        <path d="m24 33 10-12" />
        <circle cx="24" cy="33" r="3" />
      </>
    ),
    doc: (
      <>
        <path d="M11 6h18l9 9v27H11Z" />
        <path d="M29 6v10h9M17 24h16M17 31h16M17 38h9" />
      </>
    ),
    shield: (
      <>
        <path d="M24 5 40 12v12c0 10-7 16-16 19-9-3-16-9-16-19V12Z" />
        <path d="m16 24 6 6 11-12" />
      </>
    ),
    leaf: (
      <>
        <path d="M40 8C22 8 10 17 10 30c0 6 4 10 10 10 13 0 20-14 20-32Z" />
        <path d="M12 40C18 30 26 22 36 17" />
      </>
    ),
    cluster: (
      <>
        <circle cx="24" cy="24" r="5" />
        {[0, 60, 120, 180, 240, 300].map((a) => {
          const r = (a * Math.PI) / 180;
          return <circle key={a} cx={24 + Math.cos(r) * 14} cy={24 + Math.sin(r) * 14} r="3.4" opacity=".8" />;
        })}
      </>
    ),
    git: (
      <>
        <circle cx="14" cy="12" r="5" />
        <circle cx="14" cy="36" r="5" />
        <circle cx="34" cy="20" r="5" />
        <path d="M14 17v14M19 20h10" />
      </>
    ),
    layers: (
      <>
        <path d="m24 6 18 9-18 9-18-9Z" />
        <path d="m6 24 18 9 18-9M6 33l18 9 18-9" />
      </>
    ),
    lock: (
      <>
        <rect x="10" y="21" width="28" height="21" rx="4" />
        <path d="M16 21v-5a8 8 0 0 1 16 0v5M24 29v6" />
      </>
    ),
    scale: (
      <>
        <path d="M24 7v33M13 40h22" />
        <path d="M10 16h28M10 16l-5 11h10Zm28 0-5 11h10Z" />
      </>
    ),
    commit: (
      <>
        <circle cx="24" cy="24" r="6" />
        <path d="M24 6v12M24 30v12" />
      </>
    ),
    handoff: (
      <>
        <path d="M10 5h19l7 7v31H10Z" />
        <path d="M20 24h13m-5-5 5 5-5 5" />
      </>
    ),
    fast: (
      <>
        <path d="M27 5 13 27h9l-3 16 16-24h-9Z" />
      </>
    ),
    opus: (
      <>
        <path d="M24 5 42 24 24 43 6 24Z" />
        <path d="M24 15 33 24 24 33 15 24Z" opacity=".65" />
      </>
    ),
    check: <path d="m10 25 9 10L39 12" />,
    warn: (
      <>
        <path d="M24 7 43 40H5Z" />
        <path d="M24 19v10M24 34v1" />
      </>
    ),
    matrix: (
      <>
        <rect x="8" y="8" width="32" height="32" rx="3" />
        <path d="M19 8v32M30 8v32M8 19h32M8 30h32" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      stroke={color}
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {drawing[name] ?? null}
    </svg>
  );
}

export function GrainDust({f}: {f: number}) {
  return (
    <svg style={{...pos(0, 0, 1920, 1080), pointerEvents: "none"}} viewBox="0 0 1920 1080">
      {Array.from({length: 27}, (_, i) => {
        const x = (i * 193.7 + Math.sin(i) * 181 + f * 0.21 * (1 + (i % 3)) + 1920) % 1920;
        const y = (i * 89.6 - f * 0.09 * ((i % 4) + 1) + 1080) % 1080;
        return <circle key={i} cx={x} cy={y} r={i % 4 === 0 ? 2 : 1.2} fill="#E6DCC4" opacity={0.1 + (i % 3) * 0.05} />;
      })}
    </svg>
  );
}

export function Vignette({strength = 0.55}: {strength?: number}) {
  return (
    <div
      style={{
        ...pos(0, 0, 1920, 1080),
        background: `radial-gradient(ellipse at 50% 48%, transparent 42%, rgba(4,10,14,${strength}) 100%)`,
        pointerEvents: "none",
      }}
    />
  );
}
