import express from "express";

import {
    createSubject,
    getSubjects,
    getSubjectById,
    updateSubject,
    assignSubjectTeacher,
    deleteSubject
} from "../controllers/subjectController.js";

import { authenticate } from "../middlewares/authMiddleware.js";
import { checkRole } from "../middlewares/roleMiddleware.js";

const router = express.Router();


router.post(
    "/",
    authenticate,
    checkRole(["ADMIN"]),
    createSubject
);


router.get(
    "/",
    authenticate,
    checkRole(["ADMIN"]),
    getSubjects
);


router.get(
    "/:id",
    authenticate,
    checkRole(["ADMIN"]),
    getSubjectById
);


router.put(
    "/:id",
    authenticate,
    checkRole(["ADMIN"]),
    updateSubject
);


router.patch(
    "/:id/teacher",
    authenticate,
    checkRole(["ADMIN"]),
    assignSubjectTeacher
);


router.delete(
    "/:id",
    authenticate,
    checkRole(["ADMIN"]),
    deleteSubject
);


export default router;