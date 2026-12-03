import React from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";
import {C, ease, GrainDust, Icon, Mast, MotionText, pos} from "../common";
import {bands, dims, kpis, report} from "../data";

const R = 122;
const CIRC = 2 * Math.PI * R;

function Ring({f}: {f: number}) {
  const k = ease(f, 6, 62);
  const counting = Math.round(report.total * k);
  return (
    <div style={{...pos(96, 336, 316, 316)}}>
      <svg width="316" height="316" viewBox="0 0 316 316" style={{transform: "rotate(-90deg)"}}>
        <circle cx="158" cy="158" r={R} fill="none" stroke="#5F7E7733" strokeWidth="10" />
        <circle
          cx="158"
          cy="158"
          r={R}
          fill="none"
          stroke="url(#ring-grad)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={CIRC}
          strokeDashoffset={CIRC * (1 - (report.total / 100) * k)}
          style={{filter: "drop-shadow(0 0 18px #DCE8A455)"}}
        />
        <defs>
          <linearGradient id="ring-grad" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#A8F3D6" />
            <stop offset="1" stopColor={C.lime} />
          </linearGradient>
        </defs>
      </svg>
      <div style={{...pos(0, 0, 316, 316), display: "grid", placeItems: "center", textAlign: "center"}}>
        <div>
          <div className="number" style={{fontSize: 120, lineHeight: 0.9, color: C.white, letterSpacing: -4}}>{counting}</div>
          <div style={{fontSize: 21, color: "#9FB4B0", marginTop: 12, letterSpacing: 1.6}}>健康分 / 100</div>
        </div>
      </div>
    </div>
  );
}

function DimensionBars({f}: {f: number}) {
  return (
    <div style={{...pos(1156, 486, 686, 236)}}>
      <div style={{fontSize: 21, color: "#93A9A5", letterSpacing: 1.2, marginBottom: 14}}>六维得分</div>
      {dims.map((d, i) => {
        const k = ease(f, 22 + i * 4, 52 + i * 4);
        return (
          <div
            key={d.name}
            style={{
              display: "grid",
              gridTemplateColumns: "186px 1fr 66px",
              alignItems: "center",
              gap: 12,
              marginBottom: 9,
              fontSize: 20,
              opacity: 0.28 + 0.72 * k,
            }}
          >
            <span style={{color: "#C9D8D3", whiteSpace: "nowrap"}}>{d.name}</span>
            <div style={{height: 7, background: "#5E7B7430", borderRadius: 4, overflow: "hidden"}}>
              <div
                style={{
                  width: `${(d.score / d.max) * 100 * k}%`,
                  height: "100%",
                  borderRadius: 4,
                  background:
                    d.score / d.max > 0.75 ? "linear-gradient(90deg,#9FD8C0,#DCE8A4)" : "linear-gradient(90deg,#C9A86A,#E1B167)",
                }}
              />
            </div>
            <span className="number" style={{fontSize: 21, color: "#DDE8DF", textAlign: "right"}}>
              {d.score}
              <span style={{color: "#7E948F", fontSize: 17}}> / {d.max}</span>
            </span>
          </div>
        );
      })}
    </div>
  );
}

function KpiRow({f}: {f: number}) {
  return (
    <div style={{...pos(478, 336, 1364, 124), display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 18}}>
      {kpis.map((k, i) => {
        const a = ease(f, 12 + i * 5, 34 + i * 5);
        return (
          <div
            key={k.lbl}
            style={{
              borderRadius: 14,
              background: "linear-gradient(146deg,#1D3C39D9,#122C2EDD)",
              border: "1px solid #7D9A8E4A",
              padding: "16px 22px",
              transform: `translateY(${(1 - a) * 18}px)`,
              opacity: 0.2 + 0.8 * a,
            }}
          >
            <div style={{display: "flex", alignItems: "baseline", gap: 8}}>
              <span className="number" style={{fontSize: 54, color: C.lime, lineHeight: 1}}>{k.val}</span>
              <span style={{fontSize: 21, color: "#B7C9C3"}}>{k.unit}</span>
            </div>
            <div style={{fontSize: 20, color: "#9FB2AD", marginTop: 7}}>{k.lbl}</div>
          </div>
        );
      })}
    </div>
  );
}

function BandList({f}: {f: number}) {
  return (
    <div style={{...pos(478, 486, 648, 236)}}>
      <div style={{fontSize: 21, color: "#93A9A5", letterSpacing: 1.2, marginBottom: 14}}>分级结论 · 当前落点</div>
      {bands.map((b, i) => {
        const active = i === 1;
        const a = ease(f, 16 + i * 4, 38 + i * 4);
        return (
          <div
            key={b.range}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              padding: "9px 16px",
              marginBottom: 6,
              borderRadius: 10,
              background: active ? "linear-gradient(90deg,#2C4B42E6,#1B3838E6)" : "transparent",
              border: `1px solid ${active ? "#C6D99A77" : "transparent"}`,
              opacity: (active ? 1 : 0.42) * a,
            }}
          >
            <span className="number" style={{fontSize: 23, color: active ? C.lime : "#8FA5A0", width: 110}}>{b.range}</span>
            <span style={{fontSize: 24, fontWeight: active ? 660 : 470, color: active ? "#EFF4E3" : "#9DB0AB", whiteSpace: "nowrap"}}>
              {b.label}
            </span>
            {active && (
              <span className="pill pill-dark" style={{marginLeft: "auto", fontSize: 19}}>
                示例仓库 74
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function Score() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(ellipse at 82% 18%, #1B3B3B 0%, #0E2429 44%, #081722 100%)",
        color: C.white,
        overflow: "hidden",
      }}
    >
      <div className="field-grid" style={{opacity: 0.8}} />
      <GrainDust f={f} />
      <Mast active={1} />
      <div className="eyebrow" style={{...pos(79, 143), color: C.lime}}>
        健康评分 · 六个维度加权
      </div>
      <MotionText f={f + 4} style={{...pos(73, 190, 1200), fontSize: 74, fontWeight: 745, lineHeight: 1.24, letterSpacing: -3}}>
        先有一个共同锚点：现在能不能交付
      </MotionText>
      <Ring f={f} />
      <MotionText f={f + 8} at={10} style={{...pos(96, 674, 340), fontSize: 25, color: "#B7CAC4", whiteSpace: "nowrap"}}>
        {report.verdict}
      </MotionText>
      <div style={{...pos(96, 716, 316, 1), background: "#5E7B7455"}} />
      <div style={{...pos(96, 730, 316), fontSize: 21, lineHeight: 1.55, color: "#8AA09C"}}>
        评分不是目的，是让「能不能交付」有共同锚点。
      </div>
      <KpiRow f={f} />
      <BandList f={f} />
      <DimensionBars f={f} />
      <div
        style={{
          ...pos(478, 752, 1364, 158),
          borderRadius: 14,
          background: "#1A3532AA",
          border: "1px solid #77948944",
          padding: "16px 24px",
        }}
      >
        <div style={{display: "flex", alignItems: "center", gap: 12, fontSize: 20, color: "#9DB2AD", letterSpacing: 1.2}}>
          <Icon name="scale" size={22} color={C.lime} sw={2} />
          一句人话
        </div>
        <div style={{fontSize: 25, lineHeight: 1.55, color: "#E4EDE3", marginTop: 10}}>{report.summary}</div>
      </div>
      <div style={{...pos(78, 960, 1770, 56), display: "flex", alignItems: "center", gap: 26, borderTop: "1px solid #6E8C87", fontSize: 26}}>
        <b style={{color: C.lime, fontWeight: 650}}>六维加权 · 100 分</b>
        <span style={{color: "#AEC3BD"}}>UI 收敛 / 模块化 / 性能 / 抗风险 / 安全 / 发布就绪</span>
      </div>
    </AbsoluteFill>
  );
}
