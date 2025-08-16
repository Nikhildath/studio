"use client";

import React, { useState, useRef, useLayoutEffect } from 'react';
import { Loader2, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

interface WebviewFrameProps {
  url: string;
}

const DESKTOP_WIDTH = 1280;
const DESKTOP_HEIGHT = 800; // A reasonable default height

export function WebviewFrame({ url }: WebviewFrameProps) {
  const [loading, setLoading] = useState(true);
  const [iframeKey, setIframeKey] = useState(Date.now());
  const [scale, setScale] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const calculateScale = () => {
      if (containerRef.current) {
        const { width } = containerRef.current.getBoundingClientRect();
        setScale(width / DESKTOP_WIDTH);
      }
    };

    calculateScale();
    window.addEventListener('resize', calculateScale);
    return () => window.removeEventListener('resize', calculateScale);
  }, []);

  const handleRefresh = () => {
    setLoading(true);
    setIframeKey(Date.now());
  };

  return (
    <Card className="flex h-full w-full flex-col overflow-hidden shadow-none rounded-none border-0 bg-transparent">
      <CardHeader className="flex flex-row items-center justify-between border-b bg-card p-2 sm:p-3 text-primary">
        <h1 className="font-headline text-base sm:text-lg font-bold">AquaClima</h1>
        <Button variant="ghost" size="icon" onClick={handleRefresh} aria-label="Refresh page">
          <RefreshCw className="h-5 w-5" />
        </Button>
      </CardHeader>
      <CardContent ref={containerRef} className="relative flex-1 p-0 overflow-hidden flex justify-center items-start pt-4">
        {loading && (
          <div className="absolute z-10 flex h-full w-full flex-col items-center justify-center gap-4 bg-background/80 backdrop-blur-sm">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p className="font-body text-muted-foreground">Loading environment...</p>
          </div>
        )}
        <div
          style={{
            width: `${DESKTOP_WIDTH}px`,
            height: `${DESKTOP_HEIGHT}px`,
            transform: `scale(${scale})`,
            transformOrigin: 'top center',
          }}
        >
          <iframe
            key={iframeKey}
            src={url}
            onLoad={() => setLoading(false)}
            className="h-full w-full border-0 bg-white"
            title="AquaClima Website"
            sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
          />
        </div>
      </CardContent>
    </Card>
  );
}
