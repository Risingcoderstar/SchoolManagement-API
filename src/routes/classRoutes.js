import express from "express";

import {
    createClass,
    getAllClasses,
    getClassById,
    updateClass,
    deleteClass
} from "../controllers/classController.js";

import { authenticate } from "../middlewares/authMiddleware.js";
import { checkRole } from "../middlewares/roleMiddleware.js";

const router = express.Router();


// CREATE CLASS
router.post(
    "/",
    authenticate,
    checkRole(["ADMIN"]),
    createClass
);


// GET ALL CLASSES
router.get(
    "/",
    authenticate,
    checkRole(["ADMIN"]),
    getAllClasses
);


// GET CLASS BY ID
router.get(
    "/:id",
    authenticate,
    checkRole(["ADMIN"]),
    getClassById
);


// UPDATE CLASS
router.put(
    "/:id",
    authenticate,
    checkRole(["ADMIN"]),
    updateClass
);


// DELETE CLASS
router.delete(
    "/:id",
    authenticate,
    checkRole(["ADMIN"]),
    deleteClass
);


export default router;