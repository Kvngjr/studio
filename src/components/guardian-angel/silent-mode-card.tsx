'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export function SilentModeCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Silent Mode</CardTitle>
        <CardDescription>Discreetly activate alerts.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground">
          Set a secret phrase to send an alert without drawing attention.
        </p>
        <div className="flex w-full items-center space-x-2">
          <Input id="secret-phrase" placeholder="e.g., 'Blue Orchid'" aria-label="Secret phrase for silent mode" />
          <Button type="submit">Save</Button>
        </div>
      </CardContent>
    </Card>
  );
}
