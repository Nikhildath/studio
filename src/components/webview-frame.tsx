"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Loader2, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

const DESKTOP_VIEW_WIDTH = 1366;
const DESKTOP_VIEW_HEIGHT = 768;

interface WebviewFrameProps {
  url: string;
}

export function WebviewFrame({ url }: WebviewFrameProps) {
  const [loading, setLoading] = useState(true);
  const [iframeKey, setIframeKey] = useState(Date.now());
  const [scale, setScale] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateScale = useCallback(() => {
    if (containerRef.current) {
      const { offsetWidth, offsetHeight } = containerRef.current;
      const scaleX = offsetWidth / DESKTOP_VIEW_WIDTH;
      const scaleY = offsetHeight / DESKTOP_VIEW_HEIGHT;
      // Cap scale at 1 to prevent upscaling on large screens
      setScale(Math.min(scaleX, scaleY, 1));
    }
  }, []);

  useEffect(() => {
    // Set initial scale
    updateScale();

    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, [updateScale]);

  const handleRefresh = () => {
    setLoading(true);
    setIframeKey(Date.now());
  };

  return (
    <Card className="flex h-full w-full flex-col overflow-hidden shadow-2xl">
      <CardHeader className="flex flex-row items-center justify-between border-b bg-card p-2 sm:p-3">
        <h1 className="font-headline text-base sm:text-lg font-bold text-primary">AquaClima</h1>
        <Button variant="ghost" size="icon" onClick={handleRefresh} aria-label="Refresh page">
          <RefreshCw className="h-5 w-5" />
        </Button>
      </CardHeader>
      <CardContent className="relative flex flex-1 items-center justify-center p-0" ref={containerRef}>
        {loading && (
          <div className="absolute z-10 flex h-full w-full flex-col items-center justify-center gap-4 bg-background/80 backdrop-blur-sm transition-opacity duration-300">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p className="font-body text-muted-foreground">Loading environment...</p>
          </div>
        )}
        <div
          style={{
            width: `${DESKTOP_VIEW_WIDTH}px`,
            height: `${DESKTOP_VIEW_HEIGHT}px`,
            transform: `scale(${scale})`,
            transformOrigin: 'center center',
          }}
          className="absolute transition-transform duration-200"
        >
          <iframe
            key={iframeKey}
            src={url}
            onLoad={() => setLoading(false)}
            width={DESKTOP_VIEW_WIDTH}
            height={DESKTOP_VIEW_HEIGHT}
            className="border-0 bg-white"
            title="AquaClima Website"
            sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
          />
        </div>
      </CardContent>
    </Card>
  );
}
