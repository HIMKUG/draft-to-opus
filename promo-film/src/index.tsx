import React from "react";
import {Composition, registerRoot} from "remotion";
import {DURATION, FPS, Film} from "./Film";

const Root = () => <Composition id="DraftToOpus" component={Film} durationInFrames={DURATION} fps={FPS} width={1920} height={1080} />;
registerRoot(Root);
