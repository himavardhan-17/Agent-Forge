'use client';

import { useState, useRef, useEffect } from 'react';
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
import { Button } from '@/components/ui/button';

export default function AgentforgePage() {
  const [selectedEvent, setSelectedEvent] = useState<EventType>(null);
  const formSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (selectedEvent && formSectionRef.current) {
        // A small delay to ensure the DOM is updated before scrolling
        const timer = setTimeout(() => {
            formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
        return () => clearTimeout(timer);
    }
  }, [selectedEvent]);

  return (
    <div className="flex min-h-screen flex-col bg-background/90 backdrop-blur-sm">
      <Header />
      <main className="container mx-auto w-full max-w-5xl flex-grow px-4 py-8 sm:px-6 lg:px-8">
        <div className="space-y-12">
          <TitleSection />

          {!selectedEvent ? (
            <EventSelection
              selectedEvent={selectedEvent}
              onSelectEvent={setSelectedEvent}
            />
          ) : (
            <div ref={formSectionRef} className="scroll-mt-24 space-y-12">
               <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                 <h2 className="text-2xl font-bold capitalize text-brand-dark-heading md:text-3xl">
                   {selectedEvent === 'combo' ? 'Combo (Bootcamp + Hackathon)' : selectedEvent} Registration
                 </h2>
                 <Button
                  variant="outline"
                  onClick={() => setSelectedEvent(null)}
                >
                  Change Event
                </Button>
               </div>
              <PaymentInstructions />
              <RegistrationForm key={selectedEvent} eventType={selectedEvent} />
              <InfoBox />
              <RulesSection />
              <SupportSection />
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
