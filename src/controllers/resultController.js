import {
    bulkCreateResultsService,
    getStudentReportCardService
} from "../services/resultService.js";


export const bulkCreateResults = async (req, res, next) => {

    try {

        const results = await bulkCreateResultsService(
            req.params.examId,
            req.body,
            req.user.id
        );

        res.status(201).json({
            success: true,
            message: "Results uploaded successfully",
            data: results
        });

    } catch (error) {
        next(error);
    }
};


export const getStudentReportCard = async (req, res, next) => {

    try {

        const report = await getStudentReportCardService(
            req.params.studentId
        );

        res.status(200).json({
            success: true,
            message: "Report card fetched successfully",
            data: report
        });

    } catch (error) {
        next(error);
    }
};