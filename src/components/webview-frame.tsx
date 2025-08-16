"use client";

import React, { useState } from 'react';
import { Loader2, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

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
    <Card className="flex h-full w-full flex-col overflow-hidden shadow-2xl">
      <CardHeader className="flex flex-row items-center justify-between border-b bg-card p-2 sm:p-3">
        <h1 className="font-headline text-base sm:text-lg font-bold text-primary">AquaClima</h1>
        <Button variant="ghost" size="icon" onClick={handleRefresh} aria-label="Refresh page">
          <RefreshCw className="h-5 w-5" />
        </Button>
      </CardHeader>
      <CardContent className="relative flex flex-1 items-center justify-center p-0">
        {loading && (
          <div className="absolute z-10 flex h-full w-full flex-col items-center justify-center gap-4 bg-background/80 backdrop-blur-sm transition-opacity duration-300">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p className="font-body text-muted-foreground">Loading environment...</p>
          </div>
        )}
        <div style={{width: '100%', height: '100%', overflow: 'hidden'}}>
          <iframe
            key={iframeKey}
            src={url}
            onLoad={() => setLoading(false)}
            className="h-full w-full border-0 bg-white"
            style={{transform: 'scale(1)', transformOrigin: '0 0', width: '100%', height: '100%'}}
            title="AquaClima Website"
            sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
          />
        </div>
      </CardContent>
    </Card>
  );
}
