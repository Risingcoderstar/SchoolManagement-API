import express from "express";

import {
    createExam,
    getAllExams,
    getExamById,
    updateExamStatus,
    deleteExam
} from "../controllers/examController.js";

import { authenticate } from "../middlewares/authMiddleware.js";
import { checkRole } from "../middlewares/roleMiddleware.js";

const router = express.Router();

router.post(
    "/",
    authenticate,
    checkRole(["TEACHER"]),
    createExam
);

router.get(
    "/",
    authenticate,
    checkRole(["TEACHER"]),
    getAllExams
);

router.get(
    "/:id",
    authenticate,
    checkRole(["TEACHER"]),
    getExamById
);

router.patch(
    "/:id/status",
    authenticate,
    checkRole(["TEACHER"]),
    updateExamStatus
);

router.delete(
    "/:id",
    authenticate,
    checkRole(["TEACHER"]),
    deleteExam
);

export default router;