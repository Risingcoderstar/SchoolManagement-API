import {
    createExamService,
    getAllExamsService,
    getExamByIdService,
    updateExamStatusService,
    deleteExamService
} from "../services/examService.js";

export const createExam = async (req, res, next) => {
    try {
        const exam = await createExamService(
            req.body,
            req.user.id
        );

        res.status(201).json({
            success: true,
            message: "Exam created successfully",
            data: exam
        });
    } catch (error) {
        next(error);
    }
};

export const getAllExams = async (req, res, next) => {
    try {
        const exams = await getAllExamsService(req.user.id);

        res.status(200).json({
            success: true,
            message: "Exams fetched successfully",
            data: exams
        });
    } catch (error) {
        next(error);
    }
};

export const getExamById = async (req, res, next) => {
    try {
        const exam = await getExamByIdService(
            req.params.id,
            req.user.id
        );

        res.status(200).json({
            success: true,
            message: "Exam fetched successfully",
            data: exam
        });
    } catch (error) {
        next(error);
    }
};

export const updateExamStatus = async (req, res, next) => {
    try {
        const exam = await updateExamStatusService(
            req.params.id,
            req.body.status,
            req.user.id
        );

        res.status(200).json({
            success: true,
            message: "Exam status updated successfully",
            data: exam
        });
    } catch (error) {
        next(error);
    }
};

export const deleteExam = async (req, res, next) => {
    try {
        const result = await deleteExamService(
            req.params.id,
            req.user.id
        );

        res.status(200).json({
            success: true,
            message: result.message
        });
    } catch (error) {
        next(error);
    }
};