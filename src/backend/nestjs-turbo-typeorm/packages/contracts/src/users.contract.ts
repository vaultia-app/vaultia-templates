import { z } from 'zod';

export const CreateUserSchema = z.object({
  email: z.email(),
  name: z.string().trim().min(1).max(120),
});
export const UpdateUserSchema = CreateUserSchema.partial().refine(
  (value) => Object.keys(value).length > 0,
  'At least one field must be provided',
);

export const UserSchema = CreateUserSchema.extend({
  id: z.uuid(),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
});

export type CreateUserInput = z.infer<typeof CreateUserSchema>;
export type UpdateUserInput = z.infer<typeof UpdateUserSchema>;
export type UserContract = z.infer<typeof UserSchema>;
