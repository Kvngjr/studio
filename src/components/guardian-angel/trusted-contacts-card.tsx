'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { UserPlus } from 'lucide-react';

const contacts = [
  {
    name: 'Jane Doe',
    relation: 'Mother',
    avatar: 'https://picsum.photos/seed/jane/40/40',
    hint: 'woman face',
  },
  {
    name: 'John Smith',
    relation: 'Friend',
    avatar: 'https://picsum.photos/seed/john/40/40',
    hint: 'man face',
  },
  {
    name: 'Dr. Emily White',
    relation: 'Doctor',
    avatar: 'https://picsum.photos/seed/emily/40/40',
    hint: 'doctor face',
  },
];

export function TrustedContactsCard() {
  return (
    <Card className="bg-card/50">
      <CardHeader>
        <CardTitle>Trusted Contacts</CardTitle>
        <CardDescription>
          Notified alongside emergency services.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {contacts.map((contact) => (
            <div key={contact.name} className="flex items-center gap-4">
              <Avatar>
                <AvatarImage
                  src={contact.avatar}
                  data-ai-hint={contact.hint}
                  alt={`Avatar of ${contact.name}`}
                />
                <AvatarFallback>{contact.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold">{contact.name}</p>
                <p className="text-sm text-muted-foreground">
                  {contact.relation}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full" variant="secondary">
          <UserPlus className="mr-2 h-4 w-4" />
          Add New Contact
        </Button>
      </CardFooter>
    </Card>
  );
}
