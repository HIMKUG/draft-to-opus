import React from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";
import {C, ease, file, GrainDust, Icon, lin, Mast, MotionText, pos} from "../common";
import {steps} from "../data";
import plates from "../plates.json";

const railTop = 352;
const stepH = 82;
const stepGap = 8;

function Terminal({f}: {f: number}) {
  const lines: {t: string; c?: string; at: number}[] = [
    {t: "$ git status --short", c: "#D9E3DA", at: 6},
    {t: "  (clean)", c: "#8FA8A0", at: 14},
    {t: "$ git switch -c refactor/scan-engine", c: "#D9E3DA", at: 24},
    {t: "  Switched to a new branch", c: "#8FA8A0", at: 31},
    {t: "$ npx vitest run --snapshot", c: "#D9E3DA", at: 42},
    {t: "  ✓ 18 snapshots locked", c: "#A8F3D6", at: 52},
    {t: "  ✓ behavior equivalent", c: "#A8F3D6", at: 60},
    {t: "$ commit -m \"scan: ancestor hash index\"", c: "#D9E3DA", at: 70},
  ];
  return (
    <div
      style={{
        ...pos(972, 300, 844, 528),
        borderRadius: 16,
        background: "linear-gradient(160deg,#0C2028F5,#081820FA)",
        border: "1px solid #88A8A055",
        boxShadow: "0 34px 70px #0009, inset 0 1px 0 #D8FFF31A",
        overflow: "hidden",
      }}
    >
      <div style={{...pos(0, 0, 844, 44), background: "#14303A", display: "flex", alignItems: "center", gap: 8, padding: "0 18px"}}>
        {["#C97A68", "#D3B071", "#7CA88B"].map((c) => (
          <span key={c} style={{width: 11, height: 11, borderRadius: 11, background: c, opacity: 0.8}} />
        ))}
        <span className="mono" style={{fontSize: 17, color: "#8FA8A2", marginLeft: 12}}>draft-to-opus · 安全执行</span>
      </div>
      <div style={{...pos(26, 66)}}>
        {lines.map((l, i) => {
          const k = ease(f, l.at, l.at + 10);
          return (
            <div
              key={l.t}
              className="mono"
              style={{
                fontSize: 22,
                lineHeight: 1.85,
                color: l.c ?? "#C8D6D2",
                opacity: 0.08 + 0.92 * k,
                transform: `translateX(${(1 - k) * -10}px)`,
                whiteSpace: "pre",
              }}
            >
              {l.t}
              {i === lines.length - 1 && (
                <span style={{display: "inline-block", width: 11, height: 21, background: C.lime, marginLeft: 6, verticalAlign: "-3px", opacity: f % 32 < 16 ? 1 : 0}} />
              )}
            </div>
          );
        })}
      </div>
      <div style={{...pos(26, 458, 792, 1), background: "#7A949055"}} />
      <div style={{...pos(26, 472, 792), display: "flex", alignItems: "center", gap: 22, fontSize: 20, color: "#9FB4AE"}}>
        <span>一模块一提交</span>
        <span style={{color: "#5A7470"}}>·</span>
        <span>失败只回滚该批次</span>
        <span style={{color: "#5A7470"}}>·</span>
        <span>不放宽断言</span>
      </div>
    </div>
  );
}

export function Execute() {
  const f = useCurrentFrame();
  const prog = ease(f, 8, 108);
  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(ellipse at 84% 62%, #2C4B46 0%, #16302F 38%, #0A1C25 78%, #07141C 100%)",
        color: C.white,
        overflow: "hidden",
      }}
    >
      {plates.seal && (
        <>
          <div
            style={{
              ...pos(0, 0, 1920, 1080),
              backgroundImage: `url(${file(plates.seal)})`,
              backgroundSize: "cover",
              backgroundPosition: "62% 54%",
              opacity: 1,
              filter: "saturate(1.05) brightness(1.22)",
              transform: `scale(${1.02 + lin(f, 0, 190) * 0.04})`,
            }}
          />
          <div
            style={{
              ...pos(0, 0, 1920, 1080),
              background:
                "linear-gradient(90deg, rgba(5,16,20,.97) 0%, rgba(6,18,22,.94) 30%, rgba(6,17,21,.66) 52%, rgba(5,14,18,.22) 76%, rgba(4,12,16,.5) 100%), linear-gradient(0deg, rgba(4,12,16,.88), transparent 38%)",
            }}
          />
        </>
      )}
      <div className="field-grid" style={{opacity: 0.7}} />
      <GrainDust f={f} />
      <Mast active={3} />
      <div className="eyebrow" style={{...pos(79, 143), color: C.lime}}>
        阶段 3 · 安全优先的模型分层执行
      </div>
      <MotionText f={f + 4} style={{...pos(74, 190, 880), fontSize: 60, fontWeight: 750, letterSpacing: -2.2, lineHeight: 1.24}}>
        顺序不可颠倒：先能回滚，再动手
      </MotionText>

      <div style={{...pos(118, railTop - 10, 2, stepH * 6 + stepGap * 5 + 20), background: "#6F908855"}} />
      <div
        style={{
          ...pos(118, railTop - 10, 2, (stepH * 6 + stepGap * 5 + 20) * prog),
          background: "linear-gradient(#BBF9DD,#C4E593)",
          boxShadow: "0 0 18px #C4E59366",
        }}
      />
      {steps.map((s, i) => {
        const k = ease(f, 6 + i * 7, 28 + i * 7);
        const active = prog * 6 > i;
        return (
          <div
            key={s.title}
            style={{
              ...pos(77, railTop + i * (stepH + stepGap), 800, stepH),
              display: "flex",
              alignItems: "center",
              gap: 22,
              transform: `translateX(${(1 - k) * -22}px)`,
              opacity: 0.22 + 0.78 * k,
            }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                flexShrink: 0,
                borderRadius: 15,
                background: active ? "linear-gradient(142deg,#46645A,#203D3F)" : "#1B343A",
                border: `1.5px solid ${active ? "#D2E899" : "#6B8B84"}`,
                display: "grid",
                placeItems: "center",
                fontSize: 25,
                fontWeight: 700,
                color: active ? C.lime : "#8FA8A1",
                boxShadow: active ? "0 10px 24px #06191B88" : undefined,
              }}
            >
              {s.n}
            </div>
            <div>
              <div style={{fontSize: 30, fontWeight: 670, lineHeight: 1.26}}>{s.title}</div>
              <div style={{fontSize: 21, color: "#B7CCC5", marginTop: 5}}>{s.body}</div>
            </div>
          </div>
        );
      })}

      <Terminal f={f} />

      <div style={{...pos(78, 986, 1764, 56), display: "flex", alignItems: "center", gap: 30, borderTop: "1px solid #7E9C92", fontSize: 27}}>
        <b style={{color: C.lime, fontWeight: 650}}>REFACTOR_HANDOFF.md</b>
        <span style={{color: "#B3C8C1"}}>回滚锚点 · 前后对比 · 锁定的外部契约 · 验证结果</span>
      </div>
    </AbsoluteFill>
  );
}
