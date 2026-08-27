import { z } from "zod";

export const createSubjectSchema = z.object({
    name: z.string().min(1).max(100),
    class_id: z.coerce.number().int().positive()
});

export const updateSubjectSchema = z.object({
    name: z.string().min(1).max(100),
    class_id: z.coerce.number().int().positive().optional()
});

export const assignSubjectTeacherSchema = z.object({
    teacher_id: z.coerce.number().int().positive()
});