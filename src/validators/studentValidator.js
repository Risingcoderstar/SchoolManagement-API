import { z } from "zod";

export const createStudentSchema = z.object({
    name: z.string().min(2).max(100),
    roll_number: z.string().min(1).max(20),
    section_id: z.coerce.number().int().positive(),
    parent_phone: z.string().min(10).max(15)
});

export const updateStudentSchema = z.object({
    name: z.string().min(2).max(100).optional(),
    roll_number: z.string().min(1).max(20).optional(),
    section_id: z.coerce.number().int().positive().optional(),
    parent_phone: z.string().min(10).max(15).optional()
});