import {
    createSectionService,
    getSectionsService,
    getSectionByIdService,
    assignClassTeacherService,
    updateSectionService,
    deleteSectionService
} from "../services/sectionService.js";


export const createSection = async (req, res, next) => {

    try {

        const section = await createSectionService(req.body);

        res.status(201).json({
            success: true,
            message: "Section created successfully",
            data: section
        });

    } catch (error) {
        next(error);
    }
};


export const getSections = async (req, res, next) => {

    try {

        const sections = await getSectionsService(
            req.params.classId
        );

        res.status(200).json({
            success: true,
            message: "Sections fetched successfully",
            data: sections
        });

    } catch (error) {
        next(error);
    }
};


export const getSectionById = async (req, res, next) => {

    try {

        const section = await getSectionByIdService(
            req.params.id
        );

        res.status(200).json({
            success: true,
            message: "Section fetched successfully",
            data: section
        });

    } catch (error) {
        next(error);
    }
};


export const assignClassTeacher = async (req, res, next) => {

    try {

        const section = await assignClassTeacherService(
            req.params.id,
            req.body.teacher_id
        );

        res.status(200).json({
            success: true,
            message: "Class teacher assigned successfully",
            data: section
        });

    } catch (error) {
        next(error);
    }
};


export const updateSection = async (req, res, next) => {

    try {

        const section = await updateSectionService(
            req.params.id,
            req.body
        );

        res.status(200).json({
            success: true,
            message: "Section updated successfully",
            data: section
        });

    } catch (error) {
        next(error);
    }
};


export const deleteSection = async (req, res, next) => {

    try {

        const result = await deleteSectionService(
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