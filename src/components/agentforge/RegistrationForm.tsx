'use client';

import { BootcampForm } from './BootcampForm';
import { HackathonComboForm } from './HackathonComboForm';
import type { EventType } from '@/lib/types';

interface RegistrationFormProps {
  eventType: EventType;
}

export function RegistrationForm({ eventType }: RegistrationFormProps) {
  if (eventType === 'bootcamp') {
    return <BootcampForm />;
  }

  if (eventType === 'hackathon' || eventType === 'combo') {
    return <HackathonComboForm eventType={eventType} />;
  }

  return null;
}
