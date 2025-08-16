"use client";

import React, { useState } from 'react';
import { Loader2, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CardHeader } from '@/components/ui/card';

interface WebviewFrameProps {
  url: string;
}

export function WebviewFrame({ url }: WebviewFrameProps) {
  const [loading, setLoading] = useState(true);
  const [iframeKey, setIframeKey] = useState(Date.now());

  const handleRefresh = () => {
    setLoading(true);
    setIframeKey(Date.now());
  };

  return (
    <div className="flex h-screen w-screen flex-col bg-background">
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
      <div className="relative flex-1">
        {loading && (
          <div className="absolute z-10 flex h-full w-full flex-col items-center justify-center gap-4 bg-background/80 backdrop-blur-sm">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p className="font-body text-muted-foreground">
              Loading environment...
            </p>
          </div>
        )}
        <div className="mx-auto h-full w-full max-w-lg md:max-w-none">
          <div className="relative h-full w-full pt-[56.25%] md:pt-0">
            <iframe
              key={iframeKey}
              src={url}
              onLoad={() => setLoading(false)}
              className="absolute top-0 left-0 h-full w-full border-0 bg-white"
              title="AquaClima Website"
              sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
