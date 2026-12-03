import React from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";
import {C, ease, GrainDust, Icon, lin, Mast, mix, MotionText, pos} from "../common";
import {evidence, stages} from "../data";

const tagColor: Record<string, string> = {pro: C.pro, semi: C.semi, draft: C.draft};

function ScanSweep({f}: {f: number}) {
  const sweep = ease(f, 8, 74);
  return (
    <div
      style={{
        ...pos(1068, 286, 748, 648),
        borderRadius: 18,
        border: "1px solid #A8D6C555",
        background: "linear-gradient(150deg,#0E2A31F2,#0A1E28F7)",
        boxShadow: "0 30px 64px #0008, inset 0 1px 0 #D8FFF31F",
        overflow: "hidden",
      }}
    >
      <div style={{...pos(30, 24), display: "flex", alignItems: "center", gap: 12}}>
        <span className="eyebrow" style={{color: C.mint}}>只读扫描</span>
        <span style={{fontSize: 20, color: "#8FA8A8"}}>/ 沿证据路径展开</span>
      </div>
      <div style={{...pos(28, 72, 692, 2), background: "#7FA8A026"}} />
      {evidence.map((e, i) => {
        const appear = ease(f, 14 + i * 5.2, 32 + i * 5.2);
        const lit = sweep * 8 > i ? 1 : 0;
        return (
          <div
            key={e.loc}
            style={{
              ...pos(30, 90 + i * 60, 690, 52),
              display: "flex",
              alignItems: "center",
              gap: 16,
              opacity: 0.16 + 0.84 * appear,
              transform: `translateX(${(1 - appear) * -18}px)`,
              borderBottom: i < evidence.length - 1 ? "1px solid #6F8E8A1F" : undefined,
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                flexShrink: 0,
                borderRadius: 8,
                background: tagColor[e.tag],
                boxShadow: lit ? `0 0 12px ${tagColor[e.tag]}` : undefined,
                opacity: lit ? 1 : 0.5,
              }}
            />
            <span className="mono" style={{fontSize: 22, color: "#DCE6DE", width: 340}}>{e.loc}</span>
            <span style={{fontSize: 22, color: "#A9BFBC", flex: 1, whiteSpace: "nowrap"}}>{e.note}</span>
            <span
              className="mono"
              style={{fontSize: 16, letterSpacing: 1, color: tagColor[e.tag], opacity: 0.85, textTransform: "uppercase"}}
            >
              {e.tag}
            </span>
          </div>
        );
      })}
      <div style={{...pos(28, 588, 692, 2), background: "linear-gradient(90deg,#A8F3D600,#DCE8A4)", opacity: 0.7}} />
      <div style={{...pos(30, 602), fontSize: 20, color: "#93ABA8"}}>
        每条结论强制标注 <span className="mono" style={{color: "#DCE8A4"}}>file:line</span>，禁止「大概在哪」
      </div>
      <div
        style={{
          ...pos(0, mix(66, 600, sweep), 748, 3),
          background: "linear-gradient(90deg,transparent,#CDFFE6,transparent)",
          opacity: sweep > 0 && sweep < 0.99 ? 0.75 : 0,
        }}
      />
    </div>
  );
}

export function Diagnosis() {
  const f = useCurrentFrame();
  const drift = lin(f, 0, 150);
  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(ellipse at 14% 62%, #14302f 0%, #0d2029 46%, #071520 100%)",
        color: C.white,
        overflow: "hidden",
      }}
    >
      <div className="field-grid" style={{transform: `translateY(${drift * 12}px)`}} />
      <GrainDust f={f} />
      <Mast active={0} />
      <div className="eyebrow" style={{...pos(79, 145), color: C.lime}}>
        阶段 1 · 只读三阶扫描
      </div>
      <MotionText f={f + 4} style={{...pos(73, 190, 1000), fontSize: 64, fontWeight: 740, lineHeight: 1.24, letterSpacing: -2.4}}>
        从叶子证据，让宏观问题自己浮现
      </MotionText>

      <div style={{...pos(78, 324, 952, 3), background: "#6E8C8755"}}>
        <div style={{width: `${ease(f, 6, 78) * 100}%`, height: 3, background: "linear-gradient(90deg,#9FD8C0,#DCE8A4)"}} />
      </div>

      {stages.map((s, i) => {
        const k = ease(f, 4 + i * 9, 30 + i * 9);
        const active = f > 12 + i * 34;
        return (
          <div
            key={s.n}
            style={{
              ...pos(78 + i * 326, 358, 300, 268),
              padding: "24px 26px",
              borderRadius: 17,
              background: active ? "linear-gradient(148deg,#22443FE0,#143132F0)" : "#14312C99",
              border: `1px solid ${active ? "#BED9A788" : "#5C7E7855"}`,
              transform: `translateY(${(1 - k) * 26}px)`,
              opacity: 0.34 + 0.66 * k,
              boxShadow: active ? "0 22px 46px #0014175C" : undefined,
            }}
          >
            <div style={{display: "flex", alignItems: "center", justifyContent: "space-between"}}>
              <span className="number" style={{fontSize: 38, color: active ? C.lime : "#6C8B84"}}>{s.n}</span>
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 10,
                  background: active ? C.lime : "#4D6A64",
                  boxShadow: active ? `0 0 14px ${C.lime}` : undefined,
                }}
              />
            </div>
            <div style={{fontSize: 32, fontWeight: 680, marginTop: 18, whiteSpace: "nowrap"}}>{s.title}</div>
            <div style={{fontSize: 22, lineHeight: 1.5, color: "#B3C7C1", marginTop: 10}}>{s.body}</div>
            <div style={{...pos(26, 208), fontSize: 20, color: active ? C.lime : "#849C96", whiteSpace: "nowrap"}}>{s.foot}</div>
          </div>
        );
      })}

      <div
        style={{
          ...pos(78, 656, 952, 190),
          borderRadius: 17,
          border: "1px solid #7E9C8F4D",
          background: "linear-gradient(140deg,#1C3B37D9,#122B2EDD)",
          padding: "22px 26px",
        }}
      >
        <div style={{fontSize: 21, color: "#9FB6AF", letterSpacing: 1.2}}>不做什么</div>
        <div style={{display: "flex", gap: 26, marginTop: 14}}>
          {["不做全仓平均扫描", "不做术语堆砌", "不动不该动的代码"].map((t) => (
            <div key={t} style={{display: "flex", alignItems: "center", gap: 10, fontSize: 24, color: "#DDE7DC", whiteSpace: "nowrap"}}>
              <Icon name="check" size={22} color={C.lime} sw={2.6} />
              {t}
            </div>
          ))}
        </div>
        <div style={{fontSize: 23, color: "#B7CAC4", marginTop: 18, lineHeight: 1.5}}>
          扫描方向自下而上：先取证，再聚类，最后综合 —— 每一步都建立在能引用的事实上。
        </div>
      </div>

      <ScanSweep f={f} />

      <div style={{...pos(78, 940, 1764, 56), display: "flex", alignItems: "center", gap: 26, borderTop: "1px solid #6E8C87", fontSize: 26}}>
        <b style={{color: C.lime, fontWeight: 650}}>阶段 1 全程只读</b>
        <span style={{color: "#AEC3BD"}}>不修改任何源码</span>
        <span style={{margin: "0 8px", height: 28, width: 1, background: "#798F88"}} />
        <span style={{color: "#AEC3BD"}}>写入只发生在用户批准之后</span>
      </div>
    </AbsoluteFill>
  );
}
