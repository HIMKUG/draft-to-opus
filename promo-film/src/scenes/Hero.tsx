import React from "react";
import {AbsoluteFill, Img, useCurrentFrame} from "remotion";
import {Brand, C, ease, file, GrainDust, Icon, lin, MotionText, mix, pos, Vignette} from "../common";
import plates from "../plates.json";

const route: {icon: string; title: string; sub: string}[] = [
  {icon: "scan", title: "三阶扫描", sub: "自底向上，只读取证"},
  {icon: "gauge", title: "健康评分", sub: "六维加权，100 分锚点"},
  {icon: "doc", title: "编辑报告", sub: "渐进披露，离线可开"},
  {icon: "shield", title: "分层执行", sub: "按风险路由模型"},
];

function ProceduralPlate({pan}: {pan: number}) {
  // Fallback background: suspended draft sheets, lit from the right.
  const sheets = Array.from({length: 26}, (_, i) => {
    const seed = Math.sin(i * 12.9898) * 43758.5453;
    const r = (n: number) => ((Math.sin(seed * n) + 1) / 2);
    const x = 780 + r(1) * 1180;
    const y = -80 + r(2) * 1240;
    const w = 90 + r(3) * 230;
    const h = w * (1.15 + r(4) * 0.5);
    const depth = 0.25 + r(5) * 0.9;
    const rot = -40 + r(6) * 80;
    return {x, y, w, h, depth, rot, op: 0.1 + r(7) * 0.5};
  });
  return (
    <AbsoluteFill style={{background: "radial-gradient(ellipse at 74% 42%, #17333c 0%, #0b1d24 46%, #050d12 100%)"}}>
      {sheets.map((s, i) => (
        <div
          key={i}
          style={{
            ...pos(s.x - s.w / 2 + (1 - s.depth) * 26 * pan, s.y - s.h / 2),
            width: s.w,
            height: s.h,
            background: `linear-gradient(112deg, rgba(255,252,244,${0.5 * s.op}), rgba(226,214,190,${0.12 * s.op}))`,
            border: `1px solid rgba(255,246,226,${0.2 * s.op})`,
            borderRadius: 2,
            transform: `rotate(${s.rot + pan * 4 * s.depth}deg)`,
            filter: s.depth > 0.85 ? "blur(2.5px)" : s.depth < 0.4 ? "blur(0.6px)" : undefined,
          }}
        />
      ))}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 88% 30%, rgba(225,177,103,.30) 0%, transparent 42%), radial-gradient(ellipse at 60% 78%, rgba(120,200,200,.10) 0%, transparent 50%)",
        }}
      />
    </AbsoluteFill>
  );
}

export function Hero() {
  const f = useCurrentFrame();
  const pan = lin(f, 0, 150);
  return (
    <AbsoluteFill style={{background: C.deep, color: C.white, overflow: "hidden"}}>
      <div
        style={{
          ...pos(-30, -20, 1980, 1120),
          transform: `translate(${mix(10, -26, pan)}px, ${mix(2, -10, pan)}px) scale(${mix(1.07, 1, pan)})`,
          transformOrigin: "70% 48%",
        }}
      >
        {plates.hero ? (
          <AbsoluteFill>
            {/* Back layer: blurred, drifts slower — reads as depth behind the sharp pile. */}
            <Img
              src={file(plates.hero)}
              style={{
                ...pos(-60, -40, 2100, 1200),
                objectFit: "cover",
                filter: "blur(14px) saturate(.85) brightness(.62)",
                transform: `translate3d(${mix(-28, 26, pan)}px, ${mix(14, -12, pan)}px, 0) scale(1.1)`,
              }}
            />
            {/* Front layer: the plate itself, slight counter-move for parallax. */}
            <Img
              src={file(plates.hero)}
              style={{
                ...pos(0, 0, 2000, 1132),
                objectFit: "cover",
                transform: `translate3d(${mix(16, -34, pan)}px, ${mix(4, -10, pan)}px, 0) scale(${mix(1.09, 1.005, pan)})`,
              }}
            />
          </AbsoluteFill>
        ) : (
          <ProceduralPlate pan={pan} />
        )}
      </div>
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(90deg, rgba(4,10,14,.94) 0%, rgba(6,15,20,.72) 38%, rgba(4,11,15,0) 68%), linear-gradient(0deg, rgba(3,9,13,.92), transparent 45%)",
        }}
      />
      <GrainDust f={f} />
      <Vignette strength={0.5} />
      <div style={pos(84, 56)}>
        <Brand />
      </div>

      <div className="eyebrow" style={{...pos(84, 226), color: C.amber}}>
        面向中期 AI 草稿项目
      </div>
      <MotionText f={f + 5} style={{...pos(79, 272, 1180), fontSize: 126, fontWeight: 790, lineHeight: 1.1, letterSpacing: -6}}>
        草稿到作品
      </MotionText>
      <MotionText f={f + 3} at={4} style={{...pos(84, 412, 1200), fontSize: 40, fontWeight: 520, color: "#E7E2D4", letterSpacing: 0.4}}>
        把 AI 写了一半的项目，审成能交付的工程
      </MotionText>
      <MotionText f={f} at={10} style={{...pos(85, 488, 1120), fontSize: 31, lineHeight: 1.5, color: "#A9BCBE", fontWeight: 460}}>
        不重写业务。先把项目从补丁状态里读清楚，<br />
        再按风险 × 收益，用对的算力做对的事。
      </MotionText>

      <div
        style={{
          ...pos(80, 790, 1760, 216),
          borderRadius: 22,
          background: "linear-gradient(112deg, rgba(30,47,50,.94), rgba(13,32,38,.9) 62%, rgba(38,44,36,.88))",
          boxShadow: "0 12px 0 -5px #08161b,0 36px 70px #0009, inset 0 1.6px 0 #F3E7C53D",
          border: "1px solid #E4D6AF38",
          overflow: "hidden",
          transformOrigin: "50% 90%",
          transform: `perspective(1150px) rotateX(${10 * (1 - ease(f, 0, 37)) + 1.1}deg) translateY(${(1 - ease(f, 0, 30)) * 30}px)`,
        }}
      >
        <div style={{...pos(38, 44, 1677, 2), background: "#B9C7C23D"}} />
        <div
          style={{
            ...pos(38, 44, 1677 * ease(f, 2, 44), 2),
            background: "linear-gradient(90deg,#9FB79E,#EBDCA6)",
          }}
        />
        {route.map((s, i) => (
          <div key={s.title} style={{...pos(40 + i * 431, 30, 404, 168), opacity: 0.42 + 0.58 * ease(f, i * 3, 18 + i * 3)}}>
            <div
              style={{
                width: 26,
                height: 26,
                borderRadius: 20,
                background: "#20383a",
                border: "2px solid #D9D2A8",
                display: "grid",
                placeItems: "center",
              }}
            >
              <div style={{width: 9, height: 9, borderRadius: 9, background: C.amber}} />
            </div>
            <div style={{display: "flex", alignItems: "center", gap: 18, marginTop: 25}}>
              <Icon name={s.icon} size={53} color={C.amber} />
              <div>
                <div style={{fontSize: 38, fontWeight: 660, lineHeight: 1.3}}>{s.title}</div>
                <div style={{fontSize: 23, color: "#BCCAC6", marginTop: 4}}>{s.sub}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{...pos(84, 1036), fontSize: 21, color: "#7E9298", letterSpacing: 1.2}}>
        Claude Code Skill　·　单文件报告　·　只读优先
      </div>
    </AbsoluteFill>
  );
}
