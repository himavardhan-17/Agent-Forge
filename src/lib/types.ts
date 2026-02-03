import { z } from 'zod';

export type EventType = 'bootcamp' | 'hackathon' | 'combo' | null;

export const TSHIRT_SIZES = ['S', 'M', 'L', 'XL', 'XXL'] as const;
const TShirtSizeEnum = z.enum(TSHIRT_SIZES, {
  required_error: 'T-shirt size is required.',
});

// Zod schema for file validation
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
const paymentScreenshotSchema = z
  .any()
  .refine((file): file is File => file instanceof File && file.size > 0, {
    message: 'Payment screenshot is required.',
  })
  .refine(
    (file): file is File => ACCEPTED_IMAGE_TYPES.includes(file.type),
    'Only .jpg, .jpeg, .png and .webp formats are supported.'
  )
  .refine(
    (file): file is File => file.size <= MAX_FILE_SIZE,
    `Max image size is 5MB.`
  );


export const bootcampSchema = z.object({
  fullName: z.string().min(3, 'Full name must be at least 3 characters.'),
  email: z.string().email('Please enter a valid email address.'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits.'),
  college: z.string().min(3, 'College name must be at least 3 characters.'),
  tshirtSize: TShirtSizeEnum,
  transactionId: z.string().min(1, 'Transaction ID is required.'),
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
    teamLeadTshirtSize: TShirtSizeEnum,
    transactionId: z.string().min(1, 'Transaction ID is required.'),
    paymentScreenshot: paymentScreenshotSchema,

    member2Name: z.string().min(3, "Member 2's name is required."),
    member2TshirtSize: TShirtSizeEnum,

    member3Name: z.string().min(3, "Member 3's name is required."),
    member3TshirtSize: TShirtSizeEnum,

    member4Name: z.string().optional(),
    member4TshirtSize: TShirtSizeEnum.optional(),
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
