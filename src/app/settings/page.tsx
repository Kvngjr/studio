'use client';
import { SilentModeCard } from '@/components/guardian-angel/silent-mode-card';
import { NetworkStatusCard } from '@/components/guardian-angel/network-status-card';

export default function SettingsPage() {
  return (
    <div className="flex justify-center items-start p-4 md:p-6 lg:p-8 h-full">
      <div className="w-full max-w-md space-y-6">
        <SilentModeCard />
        <NetworkStatusCard />
      </div>
    </div>
  );
}
