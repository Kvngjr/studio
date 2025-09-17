'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Siren, Check, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';

type SosState = 'idle' | 'confirming' | 'sending' | 'sent';

export function SosButton() {
  const [state, setState] = useState<SosState>('idle');
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    let timer: NodeJS.Timeout | undefined;
    if (state === 'confirming' && countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    } else if (state === 'confirming' && countdown === 0) {
      setState('sending');
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [state, countdown]);

  useEffect(() => {
    let timer: NodeJS.Timeout | undefined;
    if (state === 'sending') {
      timer = setTimeout(() => setState('sent'), 2000); // Simulate network request
    }
    if (state === 'sent') {
      timer = setTimeout(() => {
        setState('idle');
        setCountdown(3);
      }, 5000); // Reset after 5 seconds
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [state]);

  const handleSosClick = () => {
    if (state === 'idle') {
      setState('confirming');
      setCountdown(3);
    } else if (state === 'confirming') {
      setState('idle');
      setCountdown(3);
    }
  };

  const getButtonContent = () => {
    switch (state) {
      case 'confirming':
        return <span className="text-5xl font-bold font-headline">{countdown}</span>;
      case 'sending':
        return <Loader2 className="h-24 w-24 animate-spin" />;
      case 'sent':
        return <Check className="h-24 w-24" />;
      case 'idle':
      default:
        return <Siren className="h-24 w-24" />;
    }
  };

  const getButtonText = () => {
    switch (state) {
      case 'idle':
        return 'Tap for Emergency';
      case 'confirming':
        return 'Confirming... Tap to Cancel';
      case 'sending':
        return 'Sending Alert...';
      case 'sent':
        return 'Alert Sent!';
    }
  };

  return (
    <Card className="w-full max-w-sm bg-card/50 border-0 shadow-none">
      <CardContent className="flex flex-col items-center justify-center p-6 h-full gap-4 text-center min-h-[350px]">
        <Button
          aria-label="SOS Button"
          onClick={handleSosClick}
          className={cn(
            'h-52 w-52 rounded-full shadow-2xl transition-all duration-300 ease-in-out text-primary-foreground transform active:scale-95',
            state === 'idle' && 'bg-destructive hover:bg-destructive/90 animate-pulse',
            state === 'confirming' && 'bg-blue-600 hover:bg-blue-700',
            state === 'sending' && 'bg-blue-500 cursor-not-allowed',
            state === 'sent' && 'bg-green-500 cursor-not-allowed'
          )}
        >
          {getButtonContent()}
        </Button>
        <div className="text-center">
          <p className="text-xl font-semibold font-headline">{getButtonText()}</p>
          <p className="text-sm text-muted-foreground">
            {state === 'idle' && 'Press and hold is not required.'}
            {state === 'sent' && 'Help is on the way.'}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
