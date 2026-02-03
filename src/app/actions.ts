'use server';

import { db } from '@/lib/firebase';
import {
  bootcampSchema,
  hackathonComboSchema,
  type BootcampFormValues,
  type HackathonComboFormValues,
} from '@/lib/types';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { revalidatePath } from 'next/cache';

type FormState = {
  status: 'idle' | 'success' | 'error';
  message?: string;
};

export async function registerForEvent(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const eventType = formData.get('eventType') as 'bootcamp' | 'hackathon' | 'combo';
  const rawFormData = Object.fromEntries(formData.entries());

  try {
    if (eventType === 'bootcamp') {
      const parsedData = bootcampSchema.safeParse(rawFormData);
      if (!parsedData.success) {
        return { status: 'error', message: 'Invalid form data.' };
      }
      await addDoc(collection(db, 'bootcamp_registrations'), {
        ...parsedData.data,
        eventType,
        paymentStatus: 'pending',
        timestamp: serverTimestamp(),
      });
    } else if (eventType === 'hackathon' || eventType === 'combo') {
      const parsedData = hackathonComboSchema.safeParse(rawFormData);
      if (!parsedData.success) {
        console.error(parsedData.error.flatten().fieldErrors);
        return { status: 'error', message: 'Invalid form data. Please check all fields.' };
      }
      
      const { 
        teamName, teamSize, teamLeadName, teamLeadEmail, teamLeadPhone, teamLeadTshirtSize, 
        member2Name, member2TshirtSize, member3Name, member3TshirtSize, 
        member4Name, member4TshirtSize 
      } = parsedData.data;

      const registrationData = {
        eventType,
        teamName,
        teamSize: Number(teamSize),
        teamLead: {
          name: teamLeadName,
          email: teamLeadEmail,
          phone: teamLeadPhone,
          tshirtSize: teamLeadTshirtSize,
        },
        teamMembers: [
          { name: member2Name, tshirtSize: member2TshirtSize },
          { name: member3Name, tshirtSize: member3TshirtSize },
        ],
        paymentStatus: 'pending',
        timestamp: serverTimestamp(),
      };

      if (teamSize === '4' && member4Name && member4TshirtSize) {
        registrationData.teamMembers.push({
          name: member4Name,
          tshirtSize: member4TshirtSize,
        });
      }

      await addDoc(collection(db, 'hackathon_registrations'), registrationData);
    } else {
      return { status: 'error', message: 'Invalid event type.' };
    }

    revalidatePath('/');
    return { status: 'success' };
  } catch (error) {
    console.error('Registration Error:', error);
    return { status: 'error', message: 'An unexpected error occurred.' };
  }
}
