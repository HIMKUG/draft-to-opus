import React, {useEffect, useState} from "react";
import {AbsoluteFill, Audio, cancelRender, continueRender, delayRender, Sequence, useCurrentFrame} from "remotion";
import {file, lin} from "./common";
import {Hero} from "./scenes/Hero";
import {Diagnosis} from "./scenes/Diagnosis";
import {Score} from "./scenes/Score";
import {Report} from "./scenes/Report";
import {Routing} from "./scenes/Routing";
import {Execute} from "./scenes/Execute";
import {Outro} from "./scenes/Outro";
import plates from "./plates.json";
import "./film.css";

export const FPS = 30;
export const DURATION = 1440;

const chapters = [
  {at: 0, view: Hero},
  {at: 210, view: Diagnosis},
  {at: 480, view: Score},
  {at: 720, view: Report},
  {at: 960, view: Routing},
  {at: 1170, view: Execute},
  {at: 1360, view: Outro},
];

const OVERLAP = 22;
// One direction per cut, so the two planes always travel the same way:
// the incoming sheet covers the outgoing one, which recedes with parallax.
type Trans = {axis: "x" | "y"; from: 1 | -1; kind?: "push" | "fade"};
const TRANSITIONS: (Trans | null)[] = [
  null, // opening has nothing to come from
  {axis: "y", from: 1}, // → 三阶扫描 : rises from below
  {axis: "x", from: 1}, // → 健康评分 : sweeps in from the right
  {axis: "y", from: -1}, // → 编辑报告 : descends from above
  {axis: "x", from: 1}, // → 风险路由 : sweeps in from the right
  {axis: "x", from: -1}, // → 分层执行 : sweeps in from the left
  {axis: "y", from: 1, kind: "fade"}, // → 收尾 : dissolve, push would fight the centred logo
];
const SIZE = {x: 1920, y: 1080};

// Decelerating arrival: the new sheet covers ground fast, then settles.
const easeIn = (x: number) => 1 - Math.pow(1 - x, 2.6);
// Departing sheet starts moving on the same frame, so it never sits frozen behind.
const easeOut = (x: number) => Math.pow(x, 1.15);

function ChapterPlane({index, frames}: {index: number; frames: number}) {
  const f = useCurrentFrame();
  const Scene = chapters[index].view;
  const last = chapters.length - 1;

  const tIn = index === 0 ? 1 : lin(f, 0, OVERLAP);
  const tOut = index === last ? 0 : lin(f, frames - OVERLAP, frames);
  const p = easeIn(tIn);
  const q = easeOut(tOut);
  const enter = TRANSITIONS[index];
  const exit = index < last ? TRANSITIONS[index + 1] : null;

  let tx = 0;
  let ty = 0;
  let scale = 1;
  let opacity = 1;
  let blur = 0;
  let brightness = 1;
  let saturate = 1;
  // Shadow cast by the incoming sheet onto this one, drawn in frame coordinates.
  let shade: string | undefined;

  // Entering sheet: rides in above the old one, slightly oversized, landing on frame.
  // It also pulls focus — a soft sheet resolving as it settles kills the sticker feel.
  if (enter && p < 1) {
    if (enter.kind === "fade") {
      opacity = p;
      scale = 0.988 + 0.012 * p;
      blur = 4 * (1 - p);
    } else {
      const off = (1 - p) * enter.from * SIZE[enter.axis];
      if (enter.axis === "x") tx = off;
      else ty = off;
      scale = 1 + 0.035 * (1 - p);
      blur = 2.6 * (1 - p) ** 1.6;
    }
  }

  // Departing sheet: follows the same direction but a fraction of the distance, so the
  // two planes stay visually attached; it recedes in depth instead of sliding away.
  if (exit && q > 0) {
    if (exit.kind === "fade") {
      opacity = 1 - q;
      scale *= 1 + 0.04 * q;
    } else {
      const off = q * -exit.from * SIZE[exit.axis] * 0.14;
      if (exit.axis === "x") tx += off;
      else ty += off;
      scale *= 1 - 0.055 * q;
      const dim = Math.min(1, q * 1.4);
      blur += 3 * dim;
      brightness = 1 - 0.5 * dim;
      saturate = 1 - 0.3 * dim;

      // Seam = where the incoming sheet's leading edge sits this frame.
      const seam = (1 - easeIn(tOut)) * SIZE[exit.axis];
      shade = seamGradient(exit, seam, 150, 0.6 * q);
    }
  }

  const moving = tx !== 0 || ty !== 0 || scale !== 1;
  const effects: string[] = [];
  if (blur > 0.01) effects.push(`blur(${blur.toFixed(2)}px)`);
  if (brightness !== 1) effects.push(`brightness(${brightness.toFixed(3)})`);
  if (saturate !== 1) effects.push(`saturate(${saturate.toFixed(3)})`);
  const filter = effects.length ? effects.join(" ") : undefined;

  return (
    <AbsoluteFill style={{overflow: "hidden", pointerEvents: "none", opacity}}>
      <AbsoluteFill
        style={{
          transformOrigin: "50% 50%",
          transform: `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`,
          filter,
          willChange: moving ? "transform, filter" : undefined,
        }}
      >
        <Scene />
      </AbsoluteFill>
      {shade && <AbsoluteFill style={{background: shade, pointerEvents: "none"}} />}
    </AbsoluteFill>
  );
}

// Contact shadow the incoming sheet drops on the departing one: darkest at the seam,
// fading to nothing `band` px out into the still-visible area. Whatever lies past the
// seam is covered by the incoming sheet, so that range can hold any colour.
function seamGradient(t: Trans, seam: number, band: number, alpha: number) {
  const a = `rgba(0,0,0,${alpha.toFixed(3)})`;
  const clear = "rgba(0,0,0,0)";
  const s = seam.toFixed(1);
  const b = (seam + band).toFixed(1);
  const c = (seam - band).toFixed(1);
  if (t.axis === "y") {
    // from 1: sheet rises from below, seam near the bottom → shadow above the seam.
    return t.from === 1
      ? `linear-gradient(to bottom, ${clear} ${c}px, ${a} ${s}px, ${a} 100%)`
      : `linear-gradient(to bottom, ${a} 0px, ${a} ${s}px, ${clear} ${b}px)`;
  }
  return t.from === 1
    ? `linear-gradient(to right, ${clear} ${c}px, ${a} ${s}px, ${a} 100%)`
    : `linear-gradient(to right, ${a} 0px, ${a} ${s}px, ${clear} ${b}px)`;
}

export function Film() {
  const [handle] = useState(() => delayRender("Loading local typefaces"));
  useEffect(() => {
    Promise.all([
      new FontFace("Film Han", `url(${file("fonts/NotoSansSC-VF.ttf")})`, {weight: "100 900"}).load(),
      new FontFace("Film Display", `url(${file("fonts/BarlowCondensed-SemiBold.ttf")})`, {weight: "600"}).load(),
    ])
      .then((fs) => {
        fs.forEach((v) => document.fonts.add(v));
        continueRender(handle);
      })
      .catch(cancelRender);
  }, [handle]);

  return (
    <AbsoluteFill style={{fontFamily: "Film Han, 'Microsoft YaHei', sans-serif", background: "#061017"}}>
      {chapters.map((c, i) => {
        const next = chapters[i + 1]?.at ?? DURATION;
        const start = i === 0 ? 0 : c.at - OVERLAP / 2;
        const end = i === chapters.length - 1 ? DURATION : next + OVERLAP / 2;
        return (
          <Sequence key={c.at} from={start} durationInFrames={end - start} name={SceneName(i)}>
            <ChapterPlane index={i} frames={end - start} />
          </Sequence>
        );
      })}
      {plates.score_audio && <Audio src={file("score.wav")} />}
    </AbsoluteFill>
  );
}

function SceneName(i: number) {
  return ["开场", "三阶扫描", "健康评分", "编辑报告", "风险路由", "分层执行", "收尾"][i];
}
