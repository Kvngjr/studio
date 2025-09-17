import { ShieldCheck } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { SidebarTrigger } from '../ui/sidebar';

export function Header() {
  return (
    <header className="flex items-center justify-between p-4 border-b bg-card/80 backdrop-blur-sm sticky top-0 z-10">
      <div className="flex items-center gap-3">
        <SidebarTrigger className="md:hidden" />
        <ShieldCheck className="h-8 w-8 text-primary hidden md:block" />
        <h1 className="text-xl md:text-2xl font-bold text-foreground font-headline">
          Guardian Angel
        </h1>
      </div>
      <Avatar>
        <AvatarImage
          src="https://picsum.photos/seed/user/40/40"
          data-ai-hint="person face"
          alt="User avatar"
        />
        <AvatarFallback>U</AvatarFallback>
      </Avatar>
    </header>
  );
}
