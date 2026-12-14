import React from "react";
import { SAFE } from "./layout";
import type { WatermarkPosition } from "./types";

type Props = {
  text: string;
  position: WatermarkPosition;
  opacity: number;
  fontFamily: string;
};

const MAX_WIDTH = 560;

export const Watermark: React.FC<Props> = ({ text, position, opacity, fontFamily }) => {
  const label = text.trim();
  if (!label) return null;

  const isTop = position.startsWith("top");
  const isLeft = position.endsWith("left");
  // Username panjang dikecilkan agar tetap satu baris dan tidak keluar dari area aman.
  const fontSize = Math.max(28, Math.min(44, Math.floor(MAX_WIDTH / (label.length * 0.62))));

  return (
    <div
      style={{
        position: "absolute",
        // atas: di bawah area antarmuka aplikasi; bawah: di bawah subtitle
        [isTop ? "top" : "bottom"]: isTop ? 150 : 330,
        [isLeft ? "left" : "right"]: SAFE.side,
        maxWidth: MAX_WIDTH,
        textAlign: isLeft ? "left" : "right",
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
        fontFamily,
        fontSize,
        fontWeight: 600,
        color: "white",
        opacity,
        textShadow: "0 3px 10px rgba(0,0,0,0.85)",
      }}
    >
      {label}
    </div>
  );
};
