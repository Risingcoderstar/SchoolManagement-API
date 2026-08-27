import {
    createStudentService,
    getStudentsService,
    getStudentByIdService,
    updateStudentService,
    deleteStudentService
} from "../services/studentService.js";


export const createStudent = async (req, res, next) => {

    try {

        const student = await createStudentService(req.body);

        res.status(201).json({
            success: true,
            message: "Student created successfully",
            data: student
        });

    } catch (error) {
        next(error);
    }
};


export const getStudents = async (req, res, next) => {

    try {

        const result = await getStudentsService(req.query);

        res.status(200).json({
            success: true,
            message: "Students fetched successfully",
            data: result
        });

    } catch (error) {
        next(error);
    }
};


export const getStudentById = async (req, res, next) => {

    try {

        const student = await getStudentByIdService(
            req.params.id
        );

        res.status(200).json({
            success: true,
            message: "Student fetched successfully",
            data: student
        });

    } catch (error) {
        next(error);
    }
};


export const updateStudent = async (req, res, next) => {

    try {

        const student = await updateStudentService(
            req.params.id,
            req.body
        );

        res.status(200).json({
            success: true,
            message: "Student updated successfully",
            data: student
        });

    } catch (error) {
        next(error);
    }
};


export const deleteStudent = async (req, res, next) => {

    try {

        const result = await deleteStudentService(
            req.params.id
        );

        res.status(200).json({
            success: true,
            message: result.message
        });

    } catch (error) {
        next(error);
    }
};