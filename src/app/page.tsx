'use client';

import { useState } from 'react';
import type { EventType } from '@/lib/types';

import { Header } from '@/components/agentforge/Header';
import { TitleSection } from '@/components/agentforge/TitleSection';
import { EventSelection } from '@/components/agentforge/EventSelection';
import { RegistrationForm } from '@/components/agentforge/RegistrationForm';
import { InfoBox } from '@/components/agentforge/InfoBox';
import { SupportSection } from '@/components/agentforge/SupportSection';
import { Footer } from '@/components/agentforge/Footer';
import { PaymentInstructions } from '@/components/agentforge/PaymentInstructions';
import { RulesSection } from '@/components/agentforge/RulesSection';

export default function AgentforgePage() {
  const [selectedEvent, setSelectedEvent] = useState<EventType>('bootcamp');

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="container mx-auto w-full max-w-5xl flex-grow px-4 py-8 sm:px-6 lg:px-8">
        <div className="space-y-12">
          <TitleSection />
          <EventSelection
            selectedEvent={selectedEvent}
            onSelectEvent={setSelectedEvent}
          />
          <PaymentInstructions />
          <RegistrationForm key={selectedEvent} eventType={selectedEvent} />
          <InfoBox />
          <RulesSection />
          <SupportSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
