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
        return value.length > 0 && value[0] instanceof File;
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
    { message: 'Payment screenshot is required.' }
  )
  .refine(
    (value) => {
      const file =
        typeof window !== 'undefined' && value instanceof FileList
          ? value[0]
          : value;
      return file && file.size > 0;
    },
    { message: 'Payment screenshot is required.' }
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
    member4Email: z.string().email().optional(),
    member4Phone: z.string().optional(),
    member4College: z.string().optional(),
    member4TshirtSize: TShirtSizeEnum.optional(),

    transactionId: z.string().min(3, 'Please enter a valid Transaction ID.'),
    paymentScreenshot: paymentScreenshotSchema,
  })
  .superRefine((data, ctx) => {
    if (data.teamSize === '4') {
      const member4Schema = z.object({
        member4Name: z.string().min(3, "Member 4's name is required."),
        member4Email: z
          .string()
          .email("Member 4's email is required and must be valid."),
        member4Phone: z
          .string()
          .min(
            10,
            "Member 4's phone number is required and must be at least 10 digits."
          ),
        member4College: z.string().min(3, "Member 4's college is required."),
        member4TshirtSize: TShirtSizeEnum,
      });

      const member4Data = {
        member4Name: data.member4Name,
        member4Email: data.member4Email,
        member4Phone: data.member4Phone,
        member4College: data.member4College,
        member4TshirtSize: data.member4TshirtSize,
      };

      const result = member4Schema.safeParse(member4Data);
      if (!result.success) {
        result.error.issues.forEach((issue) => {
          ctx.addIssue({
            ...issue,
            path: [issue.path[0]], // Flatten path to point to the correct field
          });
        });
      }
    }
  });

export type HackathonComboFormValues = z.infer<typeof hackathonComboSchema>;
