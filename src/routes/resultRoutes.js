import express from "express";

import {
    bulkCreateResults,
    getStudentReportCard
} from "../controllers/resultController.js";

import { authenticate } from "../middlewares/authMiddleware.js";
import { checkRole } from "../middlewares/roleMiddleware.js";

const router = express.Router();

router.post(
    "/exams/:examId/results/bulk",
    authenticate,
    checkRole(["TEACHER"]),
    bulkCreateResults
);

router.get(
    "/students/:studentId/report-card",
    authenticate,
    checkRole(["TEACHER"]),
    getStudentReportCard
);

export default router;