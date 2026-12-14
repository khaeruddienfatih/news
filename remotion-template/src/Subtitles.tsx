import React, { useMemo } from "react";
import { createTikTokStyleCaptions, type Caption } from "@remotion/captions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { CONTENT_WIDTH, SAFE } from "./layout";

type Props = {
  captions: Caption[];
  accent: string;
  fontFamily: string;
};

// Kata dalam satu halaman subtitle digabung bila jaraknya dekat.
const COMBINE_MS = 1400;

export const Subtitles: React.FC<Props> = ({ captions, accent, fontFamily }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeMs = (frame / fps) * 1000;

  const { pages } = useMemo(
    () =>
      createTikTokStyleCaptions({
        captions,
        combineTokensWithinMilliseconds: COMBINE_MS,
      }),
    [captions],
  );

  const page = pages.find(
    (p) => timeMs >= p.startMs && timeMs < p.startMs + p.durationMs,
  );
  if (!page) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.side,
        width: CONTENT_WIDTH,
        bottom: SAFE.bottom,
        textAlign: "center",
        fontFamily,
        fontSize: 64,
        fontWeight: 800,
        lineHeight: 1.2,
        color: "white",
        // whiteSpace pre-wrap menjaga spasi di awal kata (teks subtitle sensitif spasi)
        whiteSpace: "pre-wrap",
        overflowWrap: "anywhere",
        textShadow: "0 4px 6px rgba(0,0,0,0.9), 0 0 24px rgba(0,0,0,0.8)",
      }}
    >
      {page.tokens.map((token) => {
        const active = timeMs >= token.fromMs && timeMs < token.toMs;
        return (
          <span key={`${token.fromMs}-${token.text}`} style={{ color: active ? accent : "white" }}>
            {token.text}
          </span>
        );
      })}
    </div>
  );
};
