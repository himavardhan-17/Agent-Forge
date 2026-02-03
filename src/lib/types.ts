import { z } from 'zod';

export type EventType = 'bootcamp' | 'hackathon' | 'combo' | null;

export const TSHIRT_SIZES = ['S', 'M', 'L', 'XL', 'XXL'] as const;
const TShirtSizeEnum = z.enum(TSHIRT_SIZES, {
  required_error: 'T-shirt size is required.',
});

export const bootcampSchema = z.object({
  fullName: z.string().min(3, 'Full name must be at least 3 characters.'),
  email: z.string().email('Please enter a valid email address.'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits.'),
  college: z.string().min(3, 'College name must be at least 3 characters.'),
  tshirtSize: TShirtSizeEnum,
  transactionId: z.string().min(3, 'Please enter a valid Transaction ID.'),
  paymentScreenshot: z.any().optional(),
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
    teamLeadTshirtSize: TShirtSizeEnum,

    member2Name: z.string().min(3, "Member 2's name is required."),
    member2TshirtSize: TShirtSizeEnum,

    member3Name: z.string().min(3, "Member 3's name is required."),
    member3TshirtSize: TShirtSizeEnum,

    member4Name: z.string().optional(),
    member4TshirtSize: TShirtSizeEnum.optional(),

    transactionId: z.string().min(3, 'Please enter a valid Transaction ID.'),
    paymentScreenshot: z.any().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.teamSize === '4') {
      if (!data.member4Name || data.member4Name.length < 3) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Member 4's name is required.",
          path: ['member4Name'],
        });
      }
      if (!data.member4TshirtSize) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Member 4's T-shirt size is required.",
          path: ['member4TshirtSize'],
        });
      }
    }
  });

export type HackathonComboFormValues = z.infer<typeof hackathonComboSchema>;
