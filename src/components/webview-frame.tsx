"use client";

import React, { useState, useRef, useLayoutEffect } from 'react';
import { Loader2 } from 'lucide-react';

interface WebviewFrameProps {
  url: string;
}

const DESKTOP_WIDTH = 1280;

export function WebviewFrame({ url }: WebviewFrameProps) {
  const [loading, setLoading] = useState(true);
  const [iframeKey, setIframeKey] = useState(Date.now());
  const [scale, setScale] = useState(1);
  const [scaledHeight, setScaledHeight] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const calculateScale = () => {
      if (containerRef.current) {
        const containerWidth = containerRef.current.offsetWidth;
        const containerHeight = containerRef.current.offsetHeight;
        const newScale = containerWidth / DESKTOP_WIDTH;
        setScale(newScale);
        setScaledHeight(containerHeight / newScale);
      }
    };

    calculateScale();

    const resizeObserver = new ResizeObserver(calculateScale);
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        resizeObserver.unobserve(containerRef.current);
      }
    };
  }, []);

  return (
    <div ref={containerRef} className="relative h-full w-full overflow-hidden bg-white">
      {loading && (
        <div className="absolute z-10 flex h-full w-full flex-col items-center justify-center gap-4 bg-background/80 backdrop-blur-sm">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
          <p className="font-body text-muted-foreground">
            Loading environment...
          </p>
        </div>
      )}
      {scale > 0 && (
        <div
          style={{
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
            width: DESKTOP_WIDTH,
            height: scaledHeight,
          }}
        >
          <iframe
            key={iframeKey}
            src={url}
            onLoad={() => setLoading(false)}
            className="border-0"
            title="CLIMANEER Website"
            sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
            style={{ width: `${DESKTOP_WIDTH}px`, height: `${scaledHeight}px` }}
          />
        </div>
      )}
    </div>
  );
}
