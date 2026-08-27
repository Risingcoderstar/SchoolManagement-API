import express from "express";

import {
    createSection,
    getSections,
    getSectionById,
    assignClassTeacher,
    updateSection,
    deleteSection
} from "../controllers/sectionController.js";

import { authenticate } from "../middlewares/authMiddleware.js";
import { checkRole } from "../middlewares/roleMiddleware.js";

const router = express.Router();


router.post(
    "/",
    authenticate,
    checkRole(["ADMIN"]),
    createSection
);


router.get(
    "/class/:classId",
    authenticate,
    checkRole(["ADMIN"]),
    getSections
);


router.get(
    "/:id",
    authenticate,
    checkRole(["ADMIN"]),
    getSectionById
);


router.patch(
    "/:id/teacher",
    authenticate,
    checkRole(["ADMIN"]),
    assignClassTeacher
);


router.put(
    "/:id",
    authenticate,
    checkRole(["ADMIN"]),
    updateSection
);


router.delete(
    "/:id",
    authenticate,
    checkRole(["ADMIN"]),
    deleteSection
);


export default router;