import React from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";
import {C, ease, file, Icon, Mast, MotionText, pos} from "../common";
import {actions, dims, report} from "../data";
import plates from "../plates.json";

const R = 92;
const CIRC = 2 * Math.PI * R;

const modelStyle: Record<string, {bg: string; fg: string; label: string; icon: string}> = {
  fast: {bg: "#E7F0F4", fg: "#1E4E68", label: "轻量快速模型", icon: "fast"},
  opus: {bg: "#F1EAF8", fg: "#4C2A6B", label: "高阶推理模型", icon: "opus"},
  hold: {bg: "#F6E9E6", fg: "#993730", label: "豁免", icon: "warn"},
};

type Action = (typeof actions)[number];

function Row({a, i, f}: {a: Action; i: number; f: number}) {
  const k = ease(f, 32 + i * 7, 58 + i * 7);
  const ms = modelStyle[a.model];
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "48px 1fr 190px 224px 330px",
        gap: 14,
        alignItems: "center",
        padding: "15px 0",
        borderBottom: "1px solid #EDE7D9",
        opacity: 0.12 + 0.88 * k,
        transform: `translateX(${(1 - k) * -12}px)`,
      }}
    >
      <span className="number" style={{fontSize: 18, color: "#A79E8C"}}>0{i + 1}</span>
      <span style={{fontSize: 23, fontWeight: 600, color: C.ink, whiteSpace: "nowrap"}}>{a.name}</span>
      <span style={{fontSize: 18, color: "#6E6656", whiteSpace: "nowrap"}}>
        {a.risk} · {a.payoff}
      </span>
      <span style={{display: "flex", alignItems: "center", gap: 9}}>
        <span style={{width: 28, height: 28, borderRadius: 14, background: ms.bg, display: "grid", placeItems: "center", flexShrink: 0}}>
          <Icon name={ms.icon} size={16} color={ms.fg} sw={2.4} />
        </span>
        <span style={{fontSize: 18, fontWeight: 620, color: ms.fg, whiteSpace: "nowrap"}}>{ms.label}</span>
      </span>
      <span style={{fontSize: 17, color: "#6E6656"}}>{a.desc}</span>
    </div>
  );
}

function ReportCard({f}: {f: number}) {
  const inK = ease(f, 0, 34);
  const ring = ease(f, 10, 60);
  return (
    <div
      style={{
        ...pos(0, 0, 1776, 812),
        background: "#FBF8F0",
        borderRadius: 5,
        boxShadow: "0 13px 0 -6px #C9BFA8, 0 40px 76px #4A41362E, 0 0 0 1px #D8CFBB",
        overflow: "hidden",
        transform: `perspective(2400px) rotateX(${(1 - inK) * 4.5}deg) translateY(${(1 - inK) * 42}px)`,
        transformOrigin: "50% 0%",
      }}
    >
      <div style={{...pos(0, 0, 1776, 5), background: C.ink}} />
      <div
        style={{
          ...pos(52, 30, 1672),
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          borderBottom: "1px solid #DCD3BF",
          paddingBottom: 18,
        }}
      >
        <div>
          <div style={{fontSize: 16, letterSpacing: 3.4, color: "#8C8474"}}>草稿到作品 · 体检与重构方案</div>
          <div style={{fontSize: 37, fontWeight: 700, color: C.ink, marginTop: 8, letterSpacing: -1}}>
            {report.project}
            <span style={{fontSize: 21, fontWeight: 450, color: "#8C8474", marginLeft: 14}}>{report.date}</span>
          </div>
        </div>
        <div style={{display: "flex", alignItems: "center", gap: 10, fontSize: 18, color: "#8C8474"}}>
          <span style={{width: 8, height: 8, borderRadius: 8, background: C.semi}} />
          只读产物 · 未修改源码
        </div>
      </div>

      <div style={{...pos(52, 146, 1672, 232)}}>
        <div style={{...pos(0, 0, 268, 232), display: "grid", placeItems: "center"}}>
          <svg width="214" height="214" viewBox="0 0 214 214" style={{transform: "rotate(-90deg)"}}>
            <circle cx="107" cy="107" r={R} fill="none" stroke="#E2DBCC" strokeWidth="7" />
            <circle
              cx="107"
              cy="107"
              r={R}
              fill="none"
              stroke={C.ink}
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray={CIRC}
              strokeDashoffset={CIRC * (1 - (report.total / 100) * ring)}
            />
          </svg>
          <div style={{...pos(0, 0, 268, 232), display: "grid", placeItems: "center"}}>
            <div style={{textAlign: "center"}}>
              <div className="number" style={{fontSize: 62, lineHeight: 0.92, color: C.ink}}>{Math.round(report.total * ring)}</div>
              <div style={{fontSize: 15, color: "#8C8474", marginTop: 7, letterSpacing: 1.4}}>总分 / 100</div>
            </div>
          </div>
        </div>
        <div style={{...pos(288, 0, 1384, 232)}}>
          <div style={{display: "flex", alignItems: "center", gap: 13, marginBottom: 14}}>
            <div style={{fontSize: 18, padding: "6px 13px", background: "#1C1A16", color: "#F7F4EE", borderRadius: 3}}>
              {report.verdict}
            </div>
            <span style={{fontSize: 17, color: "#8C8474"}}>六维加权，分级口径固定</span>
          </div>
          <div style={{borderLeft: `2px solid ${C.ink}`, paddingLeft: 15, fontSize: 23, lineHeight: 1.6, color: "#2B2822", maxWidth: 1330}}>
            {report.summary}
          </div>
          <div style={{display: "flex", gap: 22, marginTop: 22}}>
            {dims.map((d, i) => {
              const k = ease(f, 18 + i * 3, 46 + i * 3);
              return (
                <div key={d.name} style={{width: 196}}>
                  <div style={{fontSize: 16, color: "#7A7262", whiteSpace: "nowrap"}}>{d.name}</div>
                  <div style={{height: 6, background: "#E4DDCD", marginTop: 7, overflow: "hidden"}}>
                    <div style={{width: `${(d.score / d.max) * 100 * k}%`, height: "100%", background: C.ink}} />
                  </div>
                  <div className="number" style={{fontSize: 18, color: C.ink, marginTop: 6}}>
                    {d.score}
                    <span style={{color: "#8C8474", fontSize: 14}}> / {d.max}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div style={{...pos(52, 396, 1672, 1), background: "#DCD3BF"}} />
      <div style={{...pos(52, 412), display: "flex", alignItems: "center", gap: 13}}>
        <span style={{fontSize: 20, fontWeight: 650, color: C.ink}}>行动清单</span>
        <span style={{fontSize: 16, color: "#8C8474"}}>风险 × 收益 → 执行模型</span>
        <span style={{marginLeft: "auto", display: "flex", gap: 9}}>
          {["fast", "opus", "hold"].map((m) => (
            <span
              key={m}
              style={{fontSize: 15, padding: "4px 10px", borderRadius: 2, background: modelStyle[m].bg, color: modelStyle[m].fg}}
            >
              {modelStyle[m].label}
            </span>
          ))}
        </span>
      </div>

      <div style={{...pos(52, 456, 1672, 306)}}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "48px 1fr 190px 224px 330px",
            gap: 14,
            paddingBottom: 9,
            borderBottom: "1px solid #DCD3BF",
            fontSize: 15,
            letterSpacing: 1.8,
            color: "#8C8474",
          }}
        >
          <span>#</span>
          <span>改造项</span>
          <span>风险 · 收益</span>
          <span>执行模型</span>
          <span>说明</span>
        </div>
        {actions.map((a, i) => (
          <Row key={a.name} a={a} i={i} f={f} />
        ))}
      </div>

      <div style={{...pos(52, 762, 1672, 1), background: "#DCD3BF"}} />
      <div style={{...pos(52, 774), display: "flex", alignItems: "center", gap: 10}}>
        {["架构分层与抗风险", "控件盘点", "模块血统树", "性能热点", "安全与豁免区"].map((d, i) => {
          const k = ease(f, 56 + i * 4, 76 + i * 4);
          return (
            <React.Fragment key={d}>
              {i > 0 && <span style={{color: "#B5AC99", fontSize: 15}}>·</span>}
              <span style={{fontSize: 15, color: "#6E6656", opacity: k, whiteSpace: "nowrap"}}>
                {String(i + 1).padStart(2, "0")} {d}
              </span>
            </React.Fragment>
          );
        })}
        <span style={{marginLeft: "auto", fontSize: 15, color: "#A79E8C"}}>5 个折叠抽屉 · 按需展开</span>
      </div>
    </div>
  );
}

export function Report() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{background: "linear-gradient(128deg,#EFEAE0 0%,#E6E0D2 54%,#DEDCC8 100%)", color: C.ink, overflow: "hidden"}}
    >
      {plates.report && (
        <>
          <div
            style={{
              ...pos(-80, -60, 2080, 1200),
              backgroundImage: `url(${file(plates.report)})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              opacity: 0.55,
              filter: "saturate(.8)",
              transform: `translate3d(${-14 - ease(f, 0, 240) * 18}px, ${-6 - ease(f, 0, 240) * 10}px, 0) scale(1.06)`,
            }}
          />
          <div
            style={{
              ...pos(0, 0, 1920, 1080),
              background:
                "linear-gradient(100deg, rgba(240,235,224,.97) 0%, rgba(238,232,220,.9) 34%, rgba(235,229,214,.62) 62%, rgba(230,224,208,.86) 100%)",
            }}
          />
        </>
      )}
      <div className="paper-grid" style={{opacity: plates.report ? 0.5 : 1}} />
      <div style={{...pos(-120, 560, 900, 620), background: "radial-gradient(ellipse at 40% 40%, #C9A86A22, transparent 68%)"}} />
      <Mast active={2} light />
      <div style={{...pos(79, 106, 1000), display: "flex", alignItems: "baseline", gap: 24}}>
        <span className="eyebrow" style={{color: "#8A7A55"}}>阶段 2 · 编辑式 HTML 报告</span>
        <MotionText f={f + 3} style={{fontSize: 38, fontWeight: 730, letterSpacing: -1.4, whiteSpace: "nowrap"}}>
          单文件 · 零依赖 · 离线可开
        </MotionText>
      </div>
      <div style={{...pos(1310, 106, 538), display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 14, fontSize: 18, color: "#7A7262", opacity: ease(f, 30, 54)}}>
        <span>倒金字塔：结论先行，明细按需展开</span>
        <span style={{width: 1, height: 18, background: "#B5AC99"}} />
        <span>填充 <span className="mono" style={{color: "#2B2822"}}>REPORT_DATA</span></span>
      </div>
      <div style={{...pos(72, 158)}}>
        <ReportCard f={f} />
      </div>
    </AbsoluteFill>
  );
}
