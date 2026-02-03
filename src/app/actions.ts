'use server';

import { db } from '@/lib/firebase';
import {
  bootcampSchema,
  hackathonComboSchema,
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

  try {
    if (eventType === 'bootcamp') {
      const rawData = {
        fullName: formData.get('fullName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        college: formData.get('college'),
        tshirtSize: formData.get('tshirtSize'),
        transactionId: formData.get('transactionId'),
        paymentScreenshot: formData.get('paymentScreenshot'),
      };
      
      const parsedData = bootcampSchema.safeParse(rawData);
      
      if (!parsedData.success) {
        console.error(parsedData.error.flatten().fieldErrors);
        return { status: 'error', message: 'Invalid form data. Please check all fields.' };
      }
      
      const { paymentScreenshot, ...dataToSave } = parsedData.data;
      
      // NOTE: File upload requires a storage service like Firebase Storage.
      // This is a placeholder for where you would upload the file and get a URL.
      const paymentScreenshotUrl = '';

      await addDoc(collection(db, 'bootcamp_registrations'), {
        ...dataToSave,
        paymentScreenshotUrl,
        eventType,
        paymentStatus: 'verification_pending',
        timestamp: serverTimestamp(),
      });
    } else if (eventType === 'hackathon' || eventType === 'combo') {
      const teamSizeValue = formData.get('teamSize');
      const rawData = {
        teamName: formData.get('teamName'),
        teamSize: teamSizeValue,
        teamLeadName: formData.get('teamLeadName'),
        teamLeadEmail: formData.get('teamLeadEmail'),
        teamLeadPhone: formData.get('teamLeadPhone'),
        teamLeadTshirtSize: formData.get('teamLeadTshirtSize'),
        transactionId: formData.get('transactionId'),
        paymentScreenshot: formData.get('paymentScreenshot'),
        member2Name: formData.get('member2Name'),
        member2TshirtSize: formData.get('member2TshirtSize'),
        member3Name: formData.get('member3Name'),
        member3TshirtSize: formData.get('member3TshirtSize'),
        member4Name: teamSizeValue === '4' ? formData.get('member4Name') : undefined,
        member4TshirtSize: teamSizeValue === '4' ? formData.get('member4TshirtSize') : undefined,
      };

      const parsedData = hackathonComboSchema.safeParse(rawData);

      if (!parsedData.success) {
        console.error(parsedData.error.flatten().fieldErrors);
        return { status: 'error', message: 'Invalid form data. Please check all fields.' };
      }
      
      const { 
        teamName, teamSize, teamLeadName, teamLeadEmail, teamLeadPhone, teamLeadTshirtSize, 
        member2Name, member2TshirtSize, member3Name, member3TshirtSize, 
        member4Name, member4TshirtSize, transactionId, paymentScreenshot
      } = parsedData.data;

      const paymentScreenshotUrl = '';

      const registrationData = {
        eventType,
        teamName,
        teamSize: Number(teamSize),
        transactionId,
        paymentScreenshotUrl,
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
        paymentStatus: 'verification_pending',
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
