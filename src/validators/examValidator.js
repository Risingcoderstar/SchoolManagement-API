import { z } from "zod";

export const createExamSchema = z.object({
    name: z.string().min(1).max(100),
    subject_id: z.coerce.number().int().positive(),
    total_marks: z.coerce.number().positive(),
    date: z.coerce.date()
});

export const updateExamStatusSchema = z.object({
    status: z.enum([
        "UPCOMING",
        "ONGOING",
        "COMPLETED",
        "CANCELLED"
    ])
});