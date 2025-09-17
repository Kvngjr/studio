'use client';

import { Header } from './header';
import { SosButton } from './sos-button';
import { RiskDetectionCard } from './risk-detection-card';
import { TrustedContactsCard } from './trusted-contacts-card';
import { LiveStreamCard } from './live-stream-card';
import { PublicAlertCard } from './public-alert-card';
import { NetworkStatusCard } from './network-status-card';
import { SilentModeCard } from './silent-mode-card';

export function Dashboard() {
  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      <Header />
      <main className="p-4 md:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Main column */}
          <div className="lg:col-span-2 space-y-6">
            <SosButton />
            <RiskDetectionCard />
          </div>

          {/* Sidebar column */}
          <div className="space-y-6">
            <TrustedContactsCard />
            <LiveStreamCard />
            <PublicAlertCard />
            <SilentModeCard />
            <NetworkStatusCard />
          </div>
        </div>
      </main>
    </div>
  );
}
