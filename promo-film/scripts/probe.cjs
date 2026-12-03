const {spawnSync} = require("node:child_process");
const r = spawnSync("npx", ["remotion", "ffmpeg", "-i", "out/draft-to-opus-master.mp4", "-hide_banner"], {
  encoding: "utf8",
  shell: true,
});
console.log("STATUS", r.status);
console.log(((r.stderr || "") + (r.stdout || "")).slice(-1200));
