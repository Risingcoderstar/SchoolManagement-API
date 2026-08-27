import {
    createSubjectService,
    getSubjectsService,
    getSubjectByIdService,
    updateSubjectService,
    assignSubjectTeacherService,
    deleteSubjectService
} from "../services/subjectService.js";


export const createSubject = async (req, res, next) => {
    try {
        const subject = await createSubjectService(req.body);

        res.status(201).json({
            success: true,
            message: "Subject created successfully",
            data: subject
        });
    } catch (error) {
        next(error);
    }
};


export const getSubjects = async (req, res, next) => {
    try {
        const subjects = await getSubjectsService(
            req.query.class_id
        );

        res.status(200).json({
            success: true,
            message: "Subjects fetched successfully",
            data: subjects
        });
    } catch (error) {
        next(error);
    }
};


export const getSubjectById = async (req, res, next) => {
    try {
        const subject = await getSubjectByIdService(
            req.params.id
        );

        res.status(200).json({
            success: true,
            message: "Subject fetched successfully",
            data: subject
        });
    } catch (error) {
        next(error);
    }
};


export const updateSubject = async (req, res, next) => {
    try {
        const subject = await updateSubjectService(
            req.params.id,
            req.body
        );

        res.status(200).json({
            success: true,
            message: "Subject updated successfully",
            data: subject
        });
    } catch (error) {
        next(error);
    }
};


export const assignSubjectTeacher = async (req, res, next) => {
    try {
        const subject = await assignSubjectTeacherService(
            req.params.id,
            req.body.teacher_id
        );

        res.status(200).json({
            success: true,
            message: "Subject teacher assigned successfully",
            data: subject
        });
    } catch (error) {
        next(error);
    }
};


export const deleteSubject = async (req, res, next) => {
    try {
        const result = await deleteSubjectService(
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