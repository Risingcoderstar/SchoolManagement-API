import { prisma } from "../config/prisma.js";

export const createSubjectService = async (data) => {
    const classData = await prisma.class.findUnique({
        where: {
            id: Number(data.class_id)
        }
    });

    if (!classData) {
        throw new Error("Class not found");
    }

    const existingSubject = await prisma.subject.findFirst({
        where: {
            class_id: Number(data.class_id),
            name: data.name
        }
    });

    if (existingSubject) {
        throw new Error("Subject already exists in this class");
    }

    const subject = await prisma.subject.create({
        data: {
            name: data.name,
            class_id: Number(data.class_id)
        },
        include: {
            class: true
        }
    });

    return subject;
};


export const getSubjectsService = async (classId) => {
    const where = {};

    if (classId) {
        where.class_id = Number(classId);
    }

    return await prisma.subject.findMany({
        where,
        include: {
            class: true,
            exams: true
        },
        orderBy: {
            id: "asc"
        }
    });
};


export const getSubjectByIdService = async (id) => {
    const subject = await prisma.subject.findUnique({
        where: {
            id: Number(id)
        },
        include: {
            class: true,
            exams: true
        }
    });

    if (!subject) {
        throw new Error("Subject not found");
    }

    return subject;
};


export const updateSubjectService = async (id, data) => {
    const subject = await prisma.subject.findUnique({
        where: {
            id: Number(id)
        }
    });

    if (!subject) {
        throw new Error("Subject not found");
    }

    if (data.class_id) {
        const classData = await prisma.class.findUnique({
            where: {
                id: Number(data.class_id)
            }
        });

        if (!classData) {
            throw new Error("Class not found");
        }
    }

    const classId = data.class_id
        ? Number(data.class_id)
        : subject.class_id;

    if (data.name) {
        const duplicate = await prisma.subject.findFirst({
            where: {
                class_id: classId,
                name: data.name,
                NOT: {
                    id: Number(id)
                }
            }
        });

        if (duplicate) {
            throw new Error("Subject already exists in this class");
        }
    }

    return await prisma.subject.update({
        where: {
            id: Number(id)
        },
        data: {
            name: data.name,
            class_id: data.class_id
                ? Number(data.class_id)
                : undefined
        },
        include: {
            class: true
        }
    });
};


export const assignSubjectTeacherService = async (
    subjectId,
    teacherId
) => {
    const subject = await prisma.subject.findUnique({
        where: {
            id: Number(subjectId)
        }
    });

    if (!subject) {
        throw new Error("Subject not found");
    }

    const teacher = await prisma.user.findFirst({
        where: {
            id: Number(teacherId),
            role: "TEACHER"
        }
    });

    if (!teacher) {
        throw new Error("Teacher not found");
    }

    return await prisma.subject.update({
        where: {
            id: Number(subjectId)
        },
        data: {
            teacher_id: Number(teacherId)
        },
        include: {
            class: true
        }
    });
};


export const deleteSubjectService = async (id) => {
    const subject = await prisma.subject.findUnique({
        where: {
            id: Number(id)
        },
        include: {
            exams: true
        }
    });

    if (!subject) {
        throw new Error("Subject not found");
    }

    if (subject.exams.length > 0) {
        throw new Error(
            "Cannot delete subject because exams exist"
        );
    }

    await prisma.subject.delete({
        where: {
            id: Number(id)
        }
    });

    return {
        message: "Subject deleted successfully"
    };
};