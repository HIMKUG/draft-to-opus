import React from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";
import {C, ease, GrainDust, Icon, Mast, MotionText, pos} from "../common";
import {matrix} from "../data";

const style: Record<string, {bg: string; border: string; fg: string; icon: string}> = {
  opus: {bg: "linear-gradient(148deg,#3B2A55E0,#241A38F0)", border: "#A98BD488", fg: "#CBBCEB", icon: "opus"},
  fast: {bg: "linear-gradient(148deg,#19394AE0,#122631F0)", border: "#7FBCD488", fg: "#A9D6E8", icon: "fast"},
  hold: {bg: "linear-gradient(148deg,#2A3230D0,#1B2422F0)", border: "#6E7E7877", fg: "#8FA09A", icon: "warn"},
};

const LABEL_X = 296;
const CELL_X = 452;
const CELL_W = 400;
const CELL_H = 118;
const ROW_Y = 400;
const GAP = 10;

export function Routing() {
  const f = useCurrentFrame();
  const sweep = ease(f, 40, 96);
  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(ellipse at 76% 30%, #22304F 0%, #131F2E 46%, #09131D 100%)",
        color: C.white,
        overflow: "hidden",
      }}
    >
      <div className="field-grid" style={{opacity: 0.75}} />
      <GrainDust f={f} />
      <Mast active={2} />
      <div className="eyebrow" style={{...pos(79, 143), color: C.mint}}>
        调度核心 · 风险 × 收益
      </div>
      <MotionText f={f + 4} style={{...pos(73, 186, 1500), fontSize: 60, fontWeight: 745, lineHeight: 1.24, letterSpacing: -2.2}}>
        不是所有问题都值得修，更不是都值得用最贵的模型修
      </MotionText>

      <div style={{...pos(LABEL_X, 340, 130, 36), fontSize: 19, color: "#8FA3AD", letterSpacing: 1.2}}>风险 \ 收益</div>
      {matrix.cols.map((c, i) => (
        <div
          key={c}
          style={{
            ...pos(CELL_X + i * (CELL_W + 14), 346, CELL_W, 32),
            textAlign: "center",
            fontSize: 22,
            fontWeight: 640,
            color: "#C3D3DA",
            letterSpacing: 2,
            opacity: ease(f, 6 + i * 4, 24 + i * 4),
          }}
        >
          {c}
        </div>
      ))}

      {matrix.rows.map((r, ri) => {
        const rowK = ease(f, 10 + ri * 5, 30 + ri * 5);
        return (
          <React.Fragment key={r}>
            <div
              style={{
                ...pos(LABEL_X, ROW_Y + ri * (CELL_H + GAP) + 36, 132, 34),
                fontSize: 22,
                fontWeight: 640,
                color: ri === 0 ? "#E3B7AC" : ri === 1 ? "#E3CB9E" : "#B6D2BA",
                letterSpacing: 1.6,
                opacity: rowK,
              }}
            >
              {r}
            </div>
            {matrix.cells[ri].map((cell, ci) => {
              const k = ease(f, 14 + (ri * 3 + ci) * 3, 36 + (ri * 3 + ci) * 3);
              const s = style[cell.k];
              const lit = sweep > (ri * 3 + ci) / 9 && cell.k !== "hold";
              return (
                <div
                  key={`${ri}-${ci}`}
                  style={{
                    ...pos(CELL_X + ci * (CELL_W + 14), ROW_Y + ri * (CELL_H + GAP), CELL_W, CELL_H),
                    borderRadius: 13,
                    background: s.bg,
                    border: `1.5px solid ${lit ? s.border : "#5A6D7555"}`,
                    padding: "14px 18px",
                    opacity: 0.16 + 0.84 * k,
                    transform: `translateY(${(1 - k) * 20}px) scale(${lit ? 1.012 : 1})`,
                    boxShadow: lit ? "0 20px 42px #0007" : undefined,
                  }}
                >
                  <div style={{display: "flex", alignItems: "center", gap: 10}}>
                    <Icon name={s.icon} size={24} color={s.fg} sw={2.1} />
                    <span style={{fontSize: 25, fontWeight: 660, color: s.fg, whiteSpace: "nowrap"}}>{cell.label}</span>
                  </div>
                  <div style={{fontSize: 19, color: "#A3B4BA", marginTop: 9, lineHeight: 1.4, whiteSpace: "nowrap"}}>{cell.sub}</div>
                  {cell.k !== "hold" && (
                    <div style={{...pos(18, 84, CELL_W - 36, 3), background: s.fg, opacity: lit ? 0.85 : 0.22}} />
                  )}
                </div>
              );
            })}
          </React.Fragment>
        );
      })}

      <div style={{...pos(78, 800, 1766, 68), display: "flex", alignItems: "center", gap: 24, borderTop: "1px solid #6E8590", fontSize: 26}}>
        <Icon name="matrix" size={42} color={C.lime} />
        <b style={{color: C.lime, fontWeight: 650}}>豁免也是结论</b>
        <span style={{color: "#AEC0C7"}}>高风险 × 中低收益 → 写入豁免区，禁止后续 AI 反复折腾</span>
      </div>

      <div style={{...pos(78, 892, 1766), display: "flex", gap: 18}}>
        {[
          {icon: "fast", t: "轻量快速模型", s: "令牌清理 · 死代码 · 空 catch 补日志", c: style.fast.fg},
          {icon: "opus", t: "高阶推理模型", s: "锁特征化快照后重写热点与边界", c: style.opus.fg},
        ].map((m, i) => {
          const k = ease(f, 76 + i * 8, 98 + i * 8);
          return (
            <div
              key={m.t}
              style={{
                width: 660,
                display: "flex",
                alignItems: "center",
                gap: 16,
                padding: "15px 20px",
                borderRadius: 12,
                background: "#16292FD9",
                border: "1px solid #63787E66",
                opacity: 0.15 + 0.85 * k,
                transform: `translateY(${(1 - k) * 14}px)`,
              }}
            >
              <Icon name={m.icon} size={32} color={m.c} sw={2.2} />
              <div>
                <div style={{fontSize: 23, fontWeight: 640, color: m.c}}>{m.t}</div>
                <div style={{fontSize: 18, color: "#98ACB2", marginTop: 3}}>{m.s}</div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
}
