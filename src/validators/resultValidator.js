import { z } from "zod";

const resultSchema = z.object({
    student_id: z.coerce.number().int().positive(),
    marks: z.coerce.number().min(0),
    remarks: z.string().max(500).optional()
});

export const bulkResultSchema = z.object({
    results: z.array(resultSchema).min(1)
});