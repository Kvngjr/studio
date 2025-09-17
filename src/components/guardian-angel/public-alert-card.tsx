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
import { Megaphone } from 'lucide-react';

export function PublicAlertCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Public Alert</CardTitle>
        <CardDescription>
          Notify people in your immediate vicinity.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between space-x-2">
          <Label htmlFor="public-alert" className="flex items-center gap-2 cursor-pointer">
            <Megaphone className="h-5 w-5 text-muted-foreground" />
            <span>Enable Public Alert</span>
          </Label>
          <Switch id="public-alert" aria-label="Toggle public alert" />
        </div>
      </CardContent>
    </Card>
  );
}
