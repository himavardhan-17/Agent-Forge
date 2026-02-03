'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { EventType } from '@/lib/types';

interface EventSelectionProps {
  selectedEvent: EventType;
  onSelectEvent: (event: EventType) => void;
}

const events = [
  {
    id: 'bootcamp' as const,
    title: 'Bootcamp',
    price: '₹399 + taxes',
    desc: 'Individual registration',
  },
  {
    id: 'hackathon' as const,
    title: 'Hackathon',
    price: '₹615 per person',
    desc: 'Team of 3-4',
  },
  {
    id: 'combo' as const,
    title: 'Combo',
    price: 'Bootcamp + Hackathon',
    desc: 'Team of 3-4',
  },
];

export function EventSelection({
  selectedEvent,
  onSelectEvent,
}: EventSelectionProps) {
  return (
    <section>
      <h2 className="mb-6 text-center text-2xl font-bold text-brand-dark-heading md:text-3xl">
        Choose Your Event
      </h2>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {events.map((event) => (
          <Card
            key={event.id}
            onClick={() => onSelectEvent(event.id)}
            className={cn(
              'cursor-pointer transition-all hover:shadow-lg',
              selectedEvent === event.id
                ? 'border-primary ring-2 ring-primary'
                : 'border-border'
            )}
          >
            <CardHeader>
              <CardTitle className="text-brand-dark-heading">
                {event.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold">{event.price}</p>
              <p className="text-sm text-muted-foreground">{event.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
