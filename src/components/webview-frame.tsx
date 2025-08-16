"use client";

import React, { useState, useRef, useLayoutEffect } from 'react';
import { Loader2, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CardHeader } from '@/components/ui/card';

interface WebviewFrameProps {
  url: string;
}

const DESKTOP_WIDTH = 1280;
const DESKTOP_HEIGHT = 720;

export function WebviewFrame({ url }: WebviewFrameProps) {
  const [loading, setLoading] = useState(true);
  const [iframeKey, setIframeKey] = useState(Date.now());
  const [scale, setScale] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleRefresh = () => {
    setLoading(true);
    setIframeKey(Date.now());
  };

  useLayoutEffect(() => {
    const calculateScale = () => {
      if (containerRef.current) {
        const containerWidth = containerRef.current.offsetWidth;
        setScale(containerWidth / DESKTOP_WIDTH);
      }
    };

    calculateScale();

    window.addEventListener('resize', calculateScale);
    return () => window.removeEventListener('resize', calculateScale);
  }, []);

  return (
    <div className="flex h-full w-full flex-col bg-background">
      <CardHeader className="flex flex-row items-center justify-between border-b bg-card p-2 text-primary sm:p-3">
        <h1 className="font-headline text-base font-bold sm:text-lg">
          AquaClima
        </h1>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleRefresh}
          aria-label="Refresh page"
        >
          <RefreshCw className="h-5 w-5" />
        </Button>
      </CardHeader>
      <div ref={containerRef} className="relative flex-1 overflow-hidden bg-white">
        {loading && (
          <div className="absolute z-10 flex h-full w-full flex-col items-center justify-center gap-4 bg-background/80 backdrop-blur-sm">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p className="font-body text-muted-foreground">
              Loading environment...
            </p>
          </div>
        )}
        <div
          style={{
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
            width: DESKTOP_WIDTH,
            height: DESKTOP_HEIGHT,
          }}
        >
          <iframe
            key={iframeKey}
            src={url}
            onLoad={() => setLoading(false)}
            className="h-full w-full border-0"
            title="AquaClima Website"
            sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
            style={{ width: `${DESKTOP_WIDTH}px`, height: `${DESKTOP_HEIGHT}px` }}
          />
        </div>
      </div>
    </div>
  );
}
