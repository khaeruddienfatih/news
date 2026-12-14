import React from "react";
import type { Caption } from "@remotion/captions";
import { Composition, type CalculateMetadataFunction } from "remotion";
import { Template, resolveSrc } from "./Template";
import { defaultProps, type TemplateProps } from "./types";

const FPS = 30;
const MIN_SECONDS = 20;
const MAX_SECONDS = 30;

const calculateMetadata: CalculateMetadataFunction<TemplateProps> = async ({
  props,
  abortSignal,
}) => {
  const seconds = Math.min(MAX_SECONDS, Math.max(MIN_SECONDS, props.durationSeconds));

  let captions: Caption[] = [];
  if (props.captionsSrc) {
    const response = await fetch(resolveSrc(props.captionsSrc), { signal: abortSignal });
    if (!response.ok) {
      throw new Error(`Berkas subtitle tidak ditemukan: ${props.captionsSrc}`);
    }
    captions = (await response.json()) as Caption[];
  }

  return {
    durationInFrames: Math.round(seconds * FPS),
    props: { ...props, captions },
  };
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="VideoHajiUmroh"
      component={Template}
      durationInFrames={24 * FPS}
      fps={FPS}
      width={1080}
      height={1920}
      defaultProps={defaultProps}
      calculateMetadata={calculateMetadata}
    />
  );
};
