"use client";

import React, { useState, useRef, useLayoutEffect } from 'react';
import { Loader2, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

interface WebviewFrameProps {
  url: string;
}

const DESKTOP_WIDTH = 1024; // A common desktop width to trigger desktop CSS breakpoints

export function WebviewFrame({ url }: WebviewFrameProps) {
  const [loading, setLoading] = useState(true);
  const [iframeKey, setIframeKey] = useState(Date.now());
  const iframeContainerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const updateScale = () => {
      if (iframeContainerRef.current) {
        const containerWidth = iframeContainerRef.current.offsetWidth;
        setScale(containerWidth / DESKTOP_WIDTH);
      }
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  const handleRefresh = () => {
    setLoading(true);
    setIframeKey(Date.now());
  };
  
  const calculatedHeight = iframeContainerRef.current ? iframeContainerRef.current.offsetHeight / scale : 0;

  return (
    <Card className="flex h-full w-full flex-col overflow-hidden shadow-2xl">
      <CardHeader className="flex flex-row items-center justify-between border-b bg-card p-2 sm:p-3">
        <h1 className="font-headline text-base sm:text-lg font-bold text-primary">AquaClima</h1>
        <Button variant="ghost" size="icon" onClick={handleRefresh} aria-label="Refresh page">
          <RefreshCw className="h-5 w-5" />
        </Button>
      </CardHeader>
      <CardContent ref={iframeContainerRef} className="relative flex flex-1 items-start justify-start p-0 overflow-hidden">
        {loading && (
          <div className="absolute z-10 flex h-full w-full flex-col items-center justify-center gap-4 bg-background/80 backdrop-blur-sm transition-opacity duration-300">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p className="font-body text-muted-foreground">Loading environment...</p>
          </div>
        )}
        <div
          style={{
            width: `${DESKTOP_WIDTH}px`,
            height: calculatedHeight > 0 ? `${calculatedHeight}px` : '100%',
            transform: `scale(${scale})`,
            transformOrigin: '0 0',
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
