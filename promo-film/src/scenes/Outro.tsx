import React from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";
import {Brand, C, ease, GrainDust, Icon, lin, MotionText, pos, Vignette} from "../common";

export function Outro() {
  const f = useCurrentFrame();
  const k = ease(f, 0, 34);
  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(ellipse at 50% 46%, #16302F 0%, #0C2029 44%, #050E14 100%)",
        color: C.white,
        overflow: "hidden",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div className="field-grid" style={{opacity: 0.55}} />
      <GrainDust f={f} />
      <Vignette strength={0.7} />

      <div
        style={{
          ...pos(0, 0, 1920, 1080),
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 0,
          paddingBottom: 60,
        }}
      >
        <div style={{transform: `scale(${0.94 + 0.06 * k})`, opacity: k, marginBottom: 46}}>
          <Brand />
        </div>
        <MotionText f={f + 4} style={{fontSize: 92, fontWeight: 790, letterSpacing: -4, lineHeight: 1.14, textAlign: "center"}}>
          把草稿，做成交付品
        </MotionText>
        <MotionText f={f} at={14} style={{fontSize: 30, color: "#A9BFBC", marginTop: 26, letterSpacing: 0.6}}>
          只读审查 → 健康评分 → 编辑报告 → 分层执行
        </MotionText>

        <div style={{display: "flex", gap: 26, marginTop: 62}}>
          {[
            {icon: "leaf", t: "只读优先"},
            {icon: "scale", t: "按风险路由"},
            {icon: "commit", t: "可单独回滚"},
            {icon: "handoff", t: "交付说明书"},
          ].map((b, i) => {
            const bK = lin(f, 18 + i * 5, 40 + i * 5);
            return (
              <div
                key={b.t}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "13px 22px",
                  borderRadius: 40,
                  background: "#1A3336CC",
                  border: "1px solid #7B968C66",
                  fontSize: 23,
                  color: "#DFE8DC",
                  opacity: 0.1 + 0.9 * bK,
                  transform: `translateY(${(1 - bK) * 16}px)`,
                }}
              >
                <Icon name={b.icon} size={24} color={C.lime} sw={2.1} />
                {b.t}
              </div>
            );
          })}
        </div>

        <div style={{marginTop: 82, display: "flex", alignItems: "center", gap: 18, opacity: lin(f, 30, 56)}}>
          <span className="mono" style={{fontSize: 24, color: "#9FB4AE", letterSpacing: 0.6}}>
            github.com/HIMKUG/draft-to-opus
          </span>
          <span style={{width: 1, height: 22, background: "#4E6660"}} />
          <span className="mono" style={{fontSize: 22, color: C.lime, letterSpacing: 1}}>/draft-to-opus</span>
        </div>
      </div>
    </AbsoluteFill>
  );
}
