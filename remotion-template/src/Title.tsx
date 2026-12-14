import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CONTENT_WIDTH, SAFE, fitTitleFontSize } from "./layout";
import type { TitleAlign } from "./types";

type Props = {
  title: string;
  kicker: string;
  align: TitleAlign;
  seconds: number;
  accent: string;
  fontFamily: string;
};

export const Title: React.FC<Props> = ({
  title,
  kicker,
  align,
  seconds,
  accent,
  fontFamily,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const visibleFrames = seconds > 0 ? Math.round(seconds * fps) : durationInFrames;
  const fade = Math.round(0.4 * fps);
  const opacity = interpolate(
    frame,
    [0, fade, visibleFrames - fade, visibleFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  if (frame > visibleFrames) return null;

  const fontSize = fitTitleFontSize(title);
  const isCenter = align === "center";

  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.side,
        top: SAFE.top,
        width: CONTENT_WIDTH,
        // judul berada di bagian atas-tengah bingkai, di atas area subtitle
        height: 820,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: isCenter ? "center" : "flex-start",
        textAlign: isCenter ? "center" : "left",
        opacity,
        fontFamily,
      }}
    >
      {kicker ? (
        <div
          style={{
            fontSize: 48,
            fontWeight: 800,
            letterSpacing: 6,
            color: accent,
            marginBottom: 28,
            textShadow: "0 4px 18px rgba(0,0,0,0.7)",
          }}
        >
          {kicker}
        </div>
      ) : null}
      <div
        style={{
          width: isCenter ? 160 : 120,
          height: 10,
          borderRadius: 5,
          background: accent,
          marginBottom: 36,
        }}
      />
      <div
        style={{
          fontSize,
          lineHeight: 1.12,
          fontWeight: 800,
          color: "white",
          overflowWrap: "anywhere",
          textShadow: "0 6px 28px rgba(0,0,0,0.75)",
        }}
      >
        {title}
      </div>
    </div>
  );
};
