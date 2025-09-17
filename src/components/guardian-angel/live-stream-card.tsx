'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Video, Mic } from 'lucide-react';

export function LiveStreamCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Live Streaming</CardTitle>
        <CardDescription>
          Share real-time video & audio with responders.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between space-x-2">
          <Label htmlFor="video-stream" className="flex items-center gap-2 cursor-pointer">
            <Video className="h-5 w-5 text-muted-foreground" />
            <span>Video Stream</span>
          </Label>
          <Switch id="video-stream" aria-label="Toggle video stream" />
        </div>
        <div className="flex items-center justify-between space-x-2">
          <Label htmlFor="audio-stream" className="flex items-center gap-2 cursor-pointer">
            <Mic className="h-5 w-5 text-muted-foreground" />
            <span>Audio Stream</span>
          </Label>
          <Switch id="audio-stream" aria-label="Toggle audio stream" />
        </div>
      </CardContent>
    </Card>
  );
}
