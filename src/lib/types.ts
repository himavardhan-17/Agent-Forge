
import { z } from 'zod';

export type EventType = 'bootcamp' | 'hackathon' | 'combo' | null;

export const TSHIRT_SIZES = ['S', 'M', 'L', 'XL', 'XXL'] as const;
const TShirtSizeEnum = z.enum(TSHIRT_SIZES, {
  required_error: 'T-shirt size is required.',
});

const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB in bytes

const paymentScreenshotSchema = z
  .any()
  .refine(
    (value) => {
      // This part checks for presence
      if (typeof window !== 'undefined' && value instanceof FileList) {
        return value.length > 0 && value[0] instanceof File && value[0].size > 0;
      }
      if (
        typeof window === 'undefined' &&
        value &&
        typeof value.size === 'number'
      ) {
        return value.size > 0;
      }
      return false;
    },
    { message: 'Payment screenshot is required and cannot be empty.' }
  )
  .refine(
    (value) => {
      // This part checks for size
      const file = (typeof window !== 'undefined' && value instanceof FileList) ? value[0] : value;
      return file && file.size <= MAX_FILE_SIZE;
    },
    { message: 'The payment screenshot must be less than 2MB.' }
  );

export const bootcampSchema = z.object({
  fullName: z.string().min(3, 'Full name must be at least 3 characters.'),
  email: z.string().email('Please enter a valid email address.'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits.'),
  college: z.string().min(1, 'College name is required.'),
  tshirtSize: TShirtSizeEnum,
  transactionId: z.string().min(3, 'Please enter a valid Transaction ID.'),
  paymentScreenshot: paymentScreenshotSchema,
});
export type BootcampFormValues = z.infer<typeof bootcampSchema>;

const hackathonComboBaseSchema = z.object({
  teamName: z.string().min(3, 'Team name must be at least 3 characters.'),
  teamLeadName: z
    .string()
    .min(3, "Lead's name must be at least 3 characters."),
  teamLeadEmail: z
    .string()
    .email('Please enter a valid email for the team lead.'),
  teamLeadPhone: z
    .string()
    .min(10, "Lead's phone number must be at least 10 digits."),
  teamLeadCollege: z.string().min(1, 'College name is required.'),
  teamLeadTshirtSize: TShirtSizeEnum,

  member2Name: z.string().min(3, "Member 2's name is required."),
  member2Email: z.string().email("Member 2's email is required."),
  member2Phone: z
    .string()
    .min(10, "Member 2's phone must be at least 10 digits."),
  member2College: z.string().min(1, "Member 2's college is required."),
  member2TshirtSize: TShirtSizeEnum,

  member3Name: z.string().min(3, "Member 3's name is required."),
  member3Email: z.string().email("Member 3's email is required."),
  member3Phone: z
    .string()
    .min(10, "Member 3's phone must be at least 10 digits."),
  member3College: z.string().min(1, "Member 3's college is required."),
  member3TshirtSize: TShirtSizeEnum,

  transactionId: z.string().min(3, 'Please enter a valid Transaction ID.'),
  paymentScreenshot: paymentScreenshotSchema,
});

export const hackathonComboSchema = z.discriminatedUnion('teamSize', [
  hackathonComboBaseSchema.extend({
    teamSize: z.literal('3'),
  }),
  hackathonComboBaseSchema.extend({
    teamSize: z.literal('4'),
    member4Name: z.string().min(3, "Member 4's name is required."),
    member4Email: z.string().email("Member 4's email is required."),
    member4Phone: z
      .string()
      .min(10, "Member 4's phone must be at least 10 digits."),
    member4College: z.string().min(1, "Member 4's college is required."),
    member4TshirtSize: TShirtSizeEnum,
  }),
], {
  errorMap: (issue, ctx) => {
    if (issue.code === "invalid_union_discriminator") {
       return { message: 'Team size must be selected.' };
    }
    return { message: ctx.defaultError };
  }
});


export type HackathonComboFormValues = z.infer<typeof hackathonComboSchema>;
