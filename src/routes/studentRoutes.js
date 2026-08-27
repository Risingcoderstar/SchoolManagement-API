import express from "express";

import {
    createStudent,
    getStudents,
    getStudentById,
    updateStudent,
    deleteStudent
} from "../controllers/studentController.js";

import { authenticate } from "../middlewares/authMiddleware.js";
import { checkRole } from "../middlewares/roleMiddleware.js";

const router = express.Router();


router.post(
    "/",
    authenticate,
    checkRole(["ADMIN", "TEACHER"]),
    createStudent
);


router.get(
    "/",
    authenticate,
    checkRole(["ADMIN", "TEACHER"]),
    getStudents
);


router.get(
    "/:id",
    authenticate,
    checkRole(["ADMIN", "TEACHER"]),
    getStudentById
);


router.put(
    "/:id",
    authenticate,
    checkRole(["ADMIN", "TEACHER"]),
    updateStudent
);


router.delete(
    "/:id",
    authenticate,
    checkRole(["ADMIN", "TEACHER"]),
    deleteStudent
);


export default router;