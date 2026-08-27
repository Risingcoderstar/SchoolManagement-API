import {
    createClassService,
    getAllClassesService,
    getClassByIdService,
    updateClassService,
    deleteClassService
} from "../services/classService.js";


// CREATE CLASS
export const createClass = async (req, res, next) => {

    try {

        const newClass = await createClassService(req.body);

        res.status(201).json({
            success: true,
            message: "Class created successfully",
            data: newClass
        });

    } catch (error) {
        next(error);
    }
};


// GET ALL CLASSES
export const getAllClasses = async (req, res, next) => {

    try {

        const classes = await getAllClassesService();

        res.status(200).json({
            success: true,
            message: "Classes fetched successfully",
            data: classes
        });

    } catch (error) {
        next(error);
    }
};


// GET CLASS BY ID
export const getClassById = async (req, res, next) => {

    try {

        const classData = await getClassByIdService(req.params.id);

        res.status(200).json({
            success: true,
            message: "Class fetched successfully",
            data: classData
        });

    } catch (error) {
        next(error);
    }
};


// UPDATE CLASS
export const updateClass = async (req, res, next) => {

    try {

        const updatedClass = await updateClassService(
            req.params.id,
            req.body
        );

        res.status(200).json({
            success: true,
            message: "Class updated successfully",
            data: updatedClass
        });

    } catch (error) {
        next(error);
    }
};


// DELETE CLASS
export const deleteClass = async (req, res, next) => {

    try {

        const result = await deleteClassService(req.params.id);

        res.status(200).json({
            success: true,
            message: result.message
        });

    } catch (error) {
        next(error);
    }
};