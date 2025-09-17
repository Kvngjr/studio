'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Wifi, WifiOff } from 'lucide-react';
import { useNetworkStatus } from '@/hooks/use-network-status';

export function NetworkStatusCard() {
  const isOnline = useNetworkStatus();

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium">Network Status</CardTitle>
        {isOnline ? (
          <Wifi className="h-4 w-4 text-accent" />
        ) : (
          <WifiOff className="h-4 w-4 text-destructive" />
        )}
      </CardHeader>
      <CardContent>
        {isOnline ? (
          <Badge className="bg-accent hover:bg-accent/90 text-accent-foreground">
            Online
          </Badge>
        ) : (
          <Badge variant="destructive">Offline</Badge>
        )}
        <p className="text-xs text-muted-foreground mt-2">
          {isOnline
            ? 'Your device is connected.'
            : 'Emergency data is stored and will be sent once connected.'}
        </p>
      </CardContent>
    </Card>
  );
}
