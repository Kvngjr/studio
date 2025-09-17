'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, Radio, AlertTriangle, CheckCircle, ShieldOff } from 'lucide-react';
import { useToast } from "@/hooks/use-toast"

type DetectionState = 'idle' | 'monitoring' | 'detecting' | 'detected' | 'no_risk';

const DUMMY_AUDIO_DATA_URI =
  'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAAABkYXRhAAAAAA==';

export function RiskDetectionCard() {
  const [state, setState] = useState<DetectionState>('idle');
  const { toast } = useToast();

  const handleToggleMonitoring = () => {
    if (state === 'idle' || state === 'no_risk' || state === 'detected') {
      setState('monitoring');
    } else {
      setState('idle');
    }
  };

  const handleSimulateDetection = async () => {
    setState('detecting');
    try {
      const response = await fetch('/api/ai/detectAndConfirmRiskFlow', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input: { audioDataUri: DUMMY_AUDIO_DATA_URI } }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || `API error: ${response.statusText}`);
      }

      const result = await response.json();
      
      if (result.output?.confirmationAlertSent) {
        setState('detected');
      } else {
        setState('no_risk');
      }
    } catch (e) {
      const message = e instanceof Error ? e.message : 'An unknown error occurred.';
      toast({
        variant: "destructive",
        title: "Detection Failed",
        description: message,
      });
      setState('monitoring'); // Revert to monitoring state on error
    }
  };

  const renderContent = () => {
    switch (state) {
      case 'detecting':
        return (
          <div className="flex flex-col items-center gap-4 text-center">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p className="font-semibold">Analyzing for Risks...</p>
          </div>
        );
      case 'detected':
        return (
          <div className="flex flex-col items-center gap-4 text-center text-destructive">
            <AlertTriangle className="h-12 w-12" />
            <p className="font-semibold">Potential Risk Detected!</p>
            <p className="text-sm">A silent confirmation alert has been sent.</p>
          </div>
        );
      case 'no_risk':
        return (
          <div className="flex flex-col items-center gap-4 text-center">
            <CheckCircle className="h-12 w-12 text-accent" />
            <p className="font-semibold">No Risk Detected</p>
            <p className="text-sm text-muted-foreground">Environment appears safe.</p>
          </div>
        );
      case 'monitoring':
        return (
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="relative flex items-center justify-center">
              <Radio className="h-12 w-12 text-primary" />
              <div className="absolute h-12 w-12 animate-ping rounded-full bg-primary/50" />
            </div>
            <p className="font-semibold">Monitoring Surroundings</p>
            <Button onClick={handleSimulateDetection}>Simulate Crash Sound</Button>
          </div>
        );
      case 'idle':
      default:
        return (
           <div className="flex flex-col items-center gap-4 text-center">
            <ShieldOff className="h-12 w-12 text-muted-foreground" />
            <p className="font-semibold">Monitoring is Off</p>
            <p className="text-sm text-muted-foreground">Enable to detect risks automatically.</p>
          </div>
        );
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Risk Detection</CardTitle>
        <CardDescription>Automatic alerts from sound analysis.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col items-center justify-center min-h-[220px] p-4 bg-muted/30 rounded-lg">
          {renderContent()}
        </div>
        <Button
          onClick={handleToggleMonitoring}
          variant={state === 'monitoring' ? 'outline' : 'default'}
        >
          {state === 'monitoring' ? 'Stop Monitoring' : 'Start Monitoring'}
        </Button>
      </CardContent>
    </Card>
  );
}
