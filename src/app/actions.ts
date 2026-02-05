'use server';

import { db, storage } from '@/lib/firebase';
import { bootcampSchema, hackathonComboSchema } from '@/lib/types';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

type FormState = {
  status: 'idle' | 'success' | 'error';
  message?: string;
};

function formatValidationErrors(error: any): string {
  const fieldErrors = error.flatten().fieldErrors;
  const errorMessages = Object.entries(fieldErrors)
    .map(([field, messages]) => {
        if (Array.isArray(messages)) {
            return `${field}: ${messages.join(', ')}`;
        }
        return '';
    })
    .filter(Boolean)
    .join('; ');
  return `Invalid form data. Please check all fields. Errors: ${errorMessages}`;
}


async function uploadScreenshot(
  file: File,
  eventType: string,
  identifier: string
): Promise<string> {
  const filePath = `payment_screenshots/${eventType}/${identifier}/${Date.now()}-${
    file.name
  }`;
  const storageRef = ref(storage, filePath);
  const snapshot = await uploadBytes(storageRef, file);
  const downloadURL = await getDownloadURL(snapshot.ref);
  return downloadURL;
}

export async function registerForEvent(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const eventType = formData.get('eventType') as
    | 'bootcamp'
    | 'hackathon'
    | 'combo';

  let success = false;
  let redirectUrl = '/registration-success';

  try {
    const paymentScreenshotFile = formData.get('paymentScreenshot');

    if (eventType === 'bootcamp') {
      const rawData = {
        fullName: formData.get('fullName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        college: formData.get('college'),
        tshirtSize: formData.get('tshirtSize'),
        transactionId: formData.get('transactionId'),
        paymentScreenshot: paymentScreenshotFile,
      };

      const parsedData = bootcampSchema.safeParse(rawData);

      if (!parsedData.success) {
        return {
          status: 'error',
          message: formatValidationErrors(parsedData.error),
        };
      }

      const { paymentScreenshot, ...bootcampData } = parsedData.data;
      const phoneId = (bootcampData.phone || '').replace(/\D/g, '');
      if (!phoneId) {
        return {
          status: 'error',
          message: 'A valid phone number is required.',
        };
      }

      let paymentScreenshotURL = '';
      if (paymentScreenshot && paymentScreenshot.size > 0) {
        paymentScreenshotURL = await uploadScreenshot(
          paymentScreenshot,
          eventType,
          phoneId
        );
      } else {
        return { status: 'error', message: 'Payment screenshot is required.' };
      }

      const registrationRef = doc(db, 'bootcamp_registrations', phoneId);
      await setDoc(registrationRef, {
        ...bootcampData,
        eventType,
        paymentScreenshotURL,
        paymentStatus: 'verification_pending',
        timestamp: serverTimestamp(),
      });
      redirectUrl = `/registration-success?name=${encodeURIComponent(
        bootcampData.fullName
      )}&event=bootcamp`;
    } else if (eventType === 'hackathon' || eventType === 'combo') {
      const teamSizeValue = formData.get('teamSize');
      const rawData: { [key: string]: any } = {
        teamName: formData.get('teamName'),
        teamSize: teamSizeValue,
        teamLeadName: formData.get('teamLeadName'),
        teamLeadEmail: formData.get('teamLeadEmail'),
        teamLeadPhone: formData.get('teamLeadPhone'),
        teamLeadCollege: formData.get('teamLeadCollege'),
        teamLeadTshirtSize: formData.get('teamLeadTshirtSize'),
        member2Name: formData.get('member2Name'),
        member2Email: formData.get('member2Email'),
        member2Phone: formData.get('member2Phone'),
        member2College: formData.get('member2College'),
        member2TshirtSize: formData.get('member2TshirtSize'),
        member3Name: formData.get('member3Name'),
        member3Email: formData.get('member3Email'),
        member3Phone: formData.get('member3Phone'),
        member3College: formData.get('member3College'),
        member3TshirtSize: formData.get('member3TshirtSize'),
        transactionId: formData.get('transactionId'),
        paymentScreenshot: paymentScreenshotFile,
      };

      if (teamSizeValue === '4') {
        rawData.member4Name = formData.get('member4Name');
        rawData.member4Email = formData.get('member4Email');
        rawData.member4Phone = formData.get('member4Phone');
        rawData.member4College = formData.get('member4College');
        rawData.member4TshirtSize = formData.get('member4TshirtSize');
      }

      const parsedData = hackathonComboSchema.safeParse(rawData);

      if (!parsedData.success) {
        return {
          status: 'error',
          message: formatValidationErrors(parsedData.error),
        };
      }

      const { paymentScreenshot, ...data } = parsedData.data;
      const teamLeadPhoneId = (data.teamLeadPhone || '').replace(/\D/g, '');
      if (!teamLeadPhoneId) {
        return {
          status: 'error',
          message: 'A valid team lead phone number is required.',
        };
      }

      let paymentScreenshotURL = '';
      if (paymentScreenshot && paymentScreenshot.size > 0) {
        paymentScreenshotURL = await uploadScreenshot(
          paymentScreenshot,
          eventType,
          teamLeadPhoneId
        );
      } else {
        return { status: 'error', message: 'Payment screenshot is required.' };
      }

      const hackathonRegistrationData: any = {
        eventType,
        teamName: data.teamName,
        teamSize: Number(data.teamSize),
        teamLead: {
          name: data.teamLeadName,
          email: data.teamLeadEmail,
          phone: data.teamLeadPhone,
          college: data.teamLeadCollege,
          tshirtSize: data.teamLeadTshirtSize,
        },
        teamMembers: [
          {
            name: data.member2Name,
            email: data.member2Email,
            phone: data.member2Phone,
            college: data.member2College,
            tshirtSize: data.member2TshirtSize,
          },
          {
            name: data.member3Name,
            email: data.member3Email,
            phone: data.member3Phone,
            college: data.member3College,
            tshirtSize: data.member3TshirtSize,
          },
        ],
        transactionId: data.transactionId,
        paymentScreenshotURL,
        paymentStatus: 'verification_pending',
        timestamp: serverTimestamp(),
      };

      if (data.teamSize === '4' && data.member4Name) {
        hackathonRegistrationData.teamMembers.push({
          name: data.member4Name,
          email: data.member4Email,
          phone: data.member4Phone,
          college: data.member4College,
          tshirtSize: data.member4TshirtSize,
        });
      }
      
      const members = [
        data.teamLeadName,
        data.member2Name,
        data.member3Name,
      ];
      if (data.teamSize === '4' && data.member4Name) {
        members.push(data.member4Name);
      }

      const memberParams = members.map(m => `member=${encodeURIComponent(m)}`).join('&');

      const hackathonRef = doc(
        db,
        'hackathon_registrations',
        teamLeadPhoneId
      );
      await setDoc(hackathonRef, hackathonRegistrationData);
       redirectUrl = `/registration-success?teamName=${encodeURIComponent(
        data.teamName
      )}&event=${eventType}&${memberParams}`;

      if (eventType === 'combo') {
        const bootcampMembers = [
          {
            fullName: data.teamLeadName,
            email: data.teamLeadEmail,
            phone: data.teamLeadPhone,
            college: data.teamLeadCollege,
            tshirtSize: data.teamLeadTshirtSize,
          },
          {
            fullName: data.member2Name,
            email: data.member2Email,
            phone: data.member2Phone,
            college: data.member2College,
            tshirtSize: data.member2TshirtSize,
          },
          {
            fullName: data.member3Name,
            email: data.member3Email,
            phone: data.member3Phone,
            college: data.member3College,
            tshirtSize: data.member3TshirtSize,
          },
        ];

        if (data.teamSize === '4' && data.member4Name) {
          bootcampMembers.push({
            fullName: data.member4Name,
            email: data.member4Email,
            phone: data.member4Phone,
            college: data.member4College,
            tshirtSize: data.member4TshirtSize,
          });
        }

        for (const member of bootcampMembers) {
          if (!member.phone) continue;
          const memberPhoneId = member.phone.replace(/\D/g, '');
          if (!memberPhoneId) continue;
          
          const bootcampRef = doc(db, 'bootcamp_registrations', memberPhoneId);
          await setDoc(bootcampRef, {
            ...member,
            eventType: 'bootcamp_from_combo',
            transactionId: data.transactionId,
            paymentScreenshotURL,
            paymentStatus: 'verification_pending',
            timestamp: serverTimestamp(),
          });
        }
      }
    } else {
      return { status: 'error', message: 'Invalid event type.' };
    }

    success = true;
  } catch (error: any) {
    console.error('Registration Error:', error);

    if (error && typeof error === 'object' && 'code' in error) {
      switch (error.code) {
        case 'storage/unauthorized':
          return {
            status: 'error',
            message:
              'Permission Denied: Please check your Firebase Storage rules to allow uploads.',
          };
        case 'storage/unknown':
          return {
            status: 'error',
            message:
              'An unknown storage error occurred. This can be due to CORS configuration on your bucket. Please check your Firebase project settings.',
          };
        default:
          return {
            status: 'error',
            message: `A Firebase error occurred: ${error.code}`,
          };
      }
    }

    return { status: 'error', message: `An unexpected error occurred: ${error.message}` };
  }

  if (success) {
    revalidatePath('/');
    redirect(redirectUrl);
  }

  // This should not be reached if successful, but it satisfies TypeScript
  return { status: 'idle', message: 'An unknown state occurred.' };
}
