import React from "react";
import { Audio, Video } from "@remotion/media";
import { AbsoluteFill, staticFile, useVideoConfig } from "remotion";
import { getFontFamily } from "./fonts";
import { Subtitles } from "./Subtitles";
import { Title } from "./Title";
import type { TemplateProps } from "./types";
import { Watermark } from "./Watermark";

/** Alamat di folder public memakai staticFile(); URL https dipakai apa adanya. */
export const resolveSrc = (src: string) =>
  /^https?:\/\//i.test(src) ? src : staticFile(src);

export const Template: React.FC<TemplateProps> = (props) => {
  const { fps } = useVideoConfig();
  const fontFamily = getFontFamily(props.theme.font);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0b1f17" }}>
      <Video
        src={resolveSrc(props.footage.src)}
        trimBefore={Math.round(props.footage.startSeconds * fps)}
        volume={props.footage.volume}
        loop
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />

      {/* lapisan gelap agar teks terbaca di footage terang */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(to bottom, rgba(0,0,0,${props.theme.scrim}) 0%, rgba(0,0,0,${props.theme.scrim * 0.35}) 45%, rgba(0,0,0,${props.theme.scrim}) 100%)`,
        }}
      />

      <Title
        title={props.title}
        kicker={props.kicker}
        align={props.titleAlign}
        seconds={props.titleSeconds}
        accent={props.theme.accent}
        fontFamily={fontFamily}
      />

      {props.captions.length > 0 ? (
        <Subtitles
          captions={props.captions}
          accent={props.theme.accent}
          fontFamily={fontFamily}
        />
      ) : null}

      <Watermark
        text={props.watermark.text}
        position={props.watermark.position}
        opacity={props.watermark.opacity}
        fontFamily={fontFamily}
      />

      {props.audio.src ? (
        <Audio src={resolveSrc(props.audio.src)} volume={props.audio.volume} />
      ) : null}
    </AbsoluteFill>
  );
};
