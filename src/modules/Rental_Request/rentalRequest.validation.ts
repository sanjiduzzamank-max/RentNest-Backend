
import { z } from "zod";

const createRentalRequestValidationSchema = z.object({
  body: z.object({
    propertyId: z.string().uuid("Invalid property ID"),

    moveInDate: z.string().datetime().optional(),

    message: z
      .string()
      .trim()
      .max(1000, "Message cannot exceed 1000 characters")
      .optional(),
  }),
});

export const RentalRequestValidation = {
  createRentalRequestValidationSchema,
};
