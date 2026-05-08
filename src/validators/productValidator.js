// src/validators/productValidator.js
const { z } = require("zod");

const createProductSchema = z.object({
  productName: z
    .string({ required_error: "Name is required" })
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name too long"),

  description: z.string().max(500, "Description too long").optional(), // optional — មិន required

  price: z
    .number({ required_error: "Price is required" })
    .positive("Price must be greater than 0")
    .max(99999, "Price too high"),

  qty: z
    .number({ required_error: "Quantity is required" })
    .int("Quantity must be a whole number")
    .min(0, "Quantity cannot be negative"),

  categoryId: z
    .number({ required_error: "Category is required" })
    .int("Category ID must be a whole number")
    .positive("Invalid category ID"),
});

const updateProductSchema = createProductSchema.partial().extend({
  isActive: z.boolean().optional(),
});

module.exports = { createProductSchema, updateProductSchema };
