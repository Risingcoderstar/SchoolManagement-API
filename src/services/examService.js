import { prisma } from "../config/prisma.js";

export const createExamService = async (data, teacherId) => {
    const subject = await prisma.subject.findFirst({
        where: {
            id: Number(data.subject_id),
            teacher_id: Number(teacherId)
        }
    });

    if (!subject) {
        throw new Error("Subject not found or not assigned to this teacher");
    }

    const existingExam = await prisma.exam.findFirst({
        where: {
            subject_id: Number(data.subject_id),
            name: data.name
        }
    });

    if (existingExam) {
        throw new Error("Exam with this name already exists for this subject");
    }

    const exam = await prisma.exam.create({
        data: {
            name: data.name,
            subject_id: Number(data.subject_id),
            total_marks: Number(data.total_marks),
            date: new Date(data.date)
        },
        include: {
            subject: true
        }
    });

    return exam;
};

export const getAllExamsService = async (teacherId) => {
    const exams = await prisma.exam.findMany({
        where: {
            subject: {
                teacher_id: Number(teacherId)
            }
        },
        include: {
            subject: {
                include: {
                    class: true
                }
            }
        },
        orderBy: {
            date: "desc"
        }
    });

    return exams;
};

export const getExamByIdService = async (examId, teacherId) => {
    const exam = await prisma.exam.findFirst({
        where: {
            id: Number(examId),
            subject: {
                teacher_id: Number(teacherId)
            }
        },
        include: {
            subject: {
                include: {
                    class: true
                }
            },
            results: {
                include: {
                    student: true
                }
            }
        }
    });

    if (!exam) {
        throw new Error("Exam not found or you are not authorized");
    }

    return exam;
};

export const updateExamStatusService = async (
    examId,
    status,
    teacherId
) => {
    const exam = await prisma.exam.findFirst({
        where: {
            id: Number(examId),
            subject: {
                teacher_id: Number(teacherId)
            }
        }
    });

    if (!exam) {
        throw new Error("Exam not found or you are not authorized");
    }

    const validStatuses = [
        "UPCOMING",
        "ONGOING",
        "COMPLETED",
        "CANCELLED"
    ];

    if (!validStatuses.includes(status)) {
        throw new Error("Invalid exam status");
    }

    return await prisma.exam.update({
        where: {
            id: Number(examId)
        },
        data: {
            status: status
        }
    });
};

export const deleteExamService = async (examId, teacherId) => {
    const exam = await prisma.exam.findFirst({
        where: {
            id: Number(examId),
            subject: {
                teacher_id: Number(teacherId)
            }
        }
    });

    if (!exam) {
        throw new Error("Exam not found or you are not authorized");
    }

    const resultCount = await prisma.result.count({
        where: {
            exam_id: Number(examId)
        }
    });

    if (resultCount > 0) {
        throw new Error(
            "Cannot delete exam because results already exist"
        );
    }

    await prisma.exam.delete({
        where: {
            id: Number(examId)
        }
    });

    return {
        message: "Exam deleted successfully"
    };
};