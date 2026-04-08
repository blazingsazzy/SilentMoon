import { z } from 'zod';

export const signUpSchema = z.object({
  username: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(30, 'Name must be under 30 characters'),
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Enter a valid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters'),
 privacyPolicy: z
  .literal(true, {
    message: 'You must accept the Privacy Policy',
  }),
});

export type SignUpFormData = z.infer<typeof signUpSchema>;
