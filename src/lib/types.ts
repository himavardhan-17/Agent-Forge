import { z } from 'zod';

export type EventType = 'bootcamp' | 'hackathon' | 'combo' | null;

export const TSHIRT_SIZES = ['S', 'M', 'L', 'XL', 'XXL'] as const;
const TShirtSizeEnum = z.enum(TSHIRT_SIZES, {
  required_error: 'T-shirt size is required.',
});

const paymentScreenshotSchema = z
  .any()
  .refine(
    (value) => {
      // Client-side check (value is a FileList)
      if (typeof window !== 'undefined' && value instanceof FileList) {
        return value.length > 0 && value[0] instanceof File && value[0].size > 0;
      }
      // Server-side check (value is a File-like object from FormData)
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
  );

export const bootcampSchema = z.object({
  fullName: z.string().min(3, 'Full name must be at least 3 characters.'),
  email: z.string().email('Please enter a valid email address.'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits.'),
  college: z.string().min(3, 'College name must be at least 3 characters.'),
  tshirtSize: TShirtSizeEnum,
  transactionId: z.string().min(3, 'Please enter a valid Transaction ID.'),
  paymentScreenshot: paymentScreenshotSchema,
});
export type BootcampFormValues = z.infer<typeof bootcampSchema>;

export const hackathonComboSchema = z
  .object({
    teamName: z.string().min(3, 'Team name must be at least 3 characters.'),
    teamSize: z.enum(['3', '4'], {
      required_error: 'You must select a team size.',
    }),
    teamLeadName: z
      .string()
      .min(3, "Lead's name must be at least 3 characters."),
    teamLeadEmail: z
      .string()
      .email('Please enter a valid email for the team lead.'),
    teamLeadPhone: z
      .string()
      .min(10, "Lead's phone number must be at least 10 digits."),
    teamLeadCollege: z.string().min(3, 'College name is required.'),
    teamLeadTshirtSize: TShirtSizeEnum,

    member2Name: z.string().min(3, "Member 2's name is required."),
    member2Email: z.string().email("Member 2's email is required."),
    member2Phone: z
      .string()
      .min(10, "Member 2's phone must be at least 10 digits."),
    member2College: z.string().min(3, "Member 2's college is required."),
    member2TshirtSize: TShirtSizeEnum,

    member3Name: z.string().min(3, "Member 3's name is required."),
    member3Email: z.string().email("Member 3's email is required."),
    member3Phone: z
      .string()
      .min(10, "Member 3's phone must be at least 10 digits."),
    member3College: z.string().min(3, "Member 3's college is required."),
    member3TshirtSize: TShirtSizeEnum,

    member4Name: z.string().optional(),
    member4Email: z.string().optional(),
    member4Phone: z.string().optional(),
    member4College: z.string().optional(),
    member4TshirtSize: TShirtSizeEnum.optional(),

    transactionId: z.string().min(3, 'Please enter a valid Transaction ID.'),
    paymentScreenshot: paymentScreenshotSchema,
  })
  .superRefine((data, ctx) => {
    if (data.teamSize === '4') {
      if (typeof data.member4Name !== 'string' || data.member4Name.length < 3) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['member4Name'],
          message: "Member 4's name must be at least 3 characters.",
        });
      }
      if (typeof data.member4Email !== 'string' || !z.string().email().safeParse(data.member4Email).success) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['member4Email'],
          message: "Member 4's email is required and must be valid.",
        });
      }
      if (typeof data.member4Phone !== 'string' || data.member4Phone.length < 10) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['member4Phone'],
          message: "Member 4's phone must be at least 10 digits.",
        });
      }
      if (typeof data.member4College !== 'string' || data.member4College.length < 3) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['member4College'],
          message: "Member 4's college must be at least 3 characters.",
        });
      }
      if (typeof data.member4TshirtSize !== 'string' || !TSHIRT_SIZES.includes(data.member4TshirtSize as any)) {
         ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['member4TshirtSize'],
          message: "Member 4's T-shirt size is required.",
        });
      }
    }
  });

export type HackathonComboFormValues = z.infer<typeof hackathonComboSchema>;
