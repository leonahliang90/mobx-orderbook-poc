import React, { useEffect, useRef, useState } from "react";

const FPSCounter: React.FC = () => {
  const [fps, setFps] = useState(0);
  const frameCount = useRef(0);
  const lastTime = useRef(performance.now());

  useEffect(() => {
    let animationFrameId: number;

    const update = () => {
      frameCount.current += 1;
      const now = performance.now();
      const delta = now - lastTime.current;
      if (delta >= 1000) {
        setFps(Math.round((frameCount.current * 1000) / delta));
        frameCount.current = 0;
        lastTime.current = now;
      }
      animationFrameId = requestAnimationFrame(update);
    };

    animationFrameId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        top: 10,
        right: 10,
        background: "rgba(24,24,27,0.85)",
        color: "#e2e8f0",
        padding: "6px 14px",
        borderRadius: 8,
        fontFamily: "monospace",
        fontSize: 16,
        zIndex: 9999,
        boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
      }}
    >
      FPS: {fps}
    </div>
  );
};

export default FPSCounter;
