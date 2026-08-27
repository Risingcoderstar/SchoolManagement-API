import { prisma } from "../config/prisma.js";

export const createSectionService = async (data) => {

    const classData = await prisma.class.findUnique({
        where: {
            id: Number(data.class_id)
        }
    });

    if (!classData) {
        throw new Error("Class not found");
    }

    const existingSection = await prisma.section.findFirst({
        where: {
            class_id: Number(data.class_id),
            name: data.name
        }
    });

    if (existingSection) {
        throw new Error("Section already exists in this class");
    }

    const section = await prisma.section.create({
        data: {
            name: data.name,
            class_id: Number(data.class_id)
        },
        include: {
            class: true
        }
    });

    return section;
};


export const getSectionsService = async (classId) => {

    const sections = await prisma.section.findMany({
        where: {
            class_id: Number(classId),
            disabled: false
        },
        include: {
            class: true,
            students: {
                where: {
                    disabled: false
                }
            }
        },
        orderBy: {
            id: "asc"
        }
    });

    return sections;
};


export const getSectionByIdService = async (sectionId) => {

    const section = await prisma.section.findUnique({
        where: {
            id: Number(sectionId)
        },
        include: {
            class: true,
            students: {
                where: {
                    disabled: false
                }
            }
        }
    });

    if (!section) {
        throw new Error("Section not found");
    }

    return section;
};


export const assignClassTeacherService = async (
    sectionId,
    teacherId
) => {

    const section = await prisma.section.findUnique({
        where: {
            id: Number(sectionId)
        }
    });

    if (!section) {
        throw new Error("Section not found");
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

    const updatedSection = await prisma.section.update({
        where: {
            id: Number(sectionId)
        },
        data: {
            teacher_id: Number(teacherId)
        },
        include: {
            class: true
        }
    });

    return updatedSection;
};


export const updateSectionService = async (
    sectionId,
    data
) => {

    const section = await prisma.section.findUnique({
        where: {
            id: Number(sectionId)
        }
    });

    if (!section) {
        throw new Error("Section not found");
    }

    if (data.name) {

        const duplicate = await prisma.section.findFirst({
            where: {
                class_id: section.class_id,
                name: data.name,
                NOT: {
                    id: Number(sectionId)
                }
            }
        });

        if (duplicate) {
            throw new Error("Section already exists");
        }
    }

    const updatedSection = await prisma.section.update({
        where: {
            id: Number(sectionId)
        },
        data: {
            name: data.name
        }
    });

    return updatedSection;
};


export const deleteSectionService = async (sectionId) => {

    const section = await prisma.section.findUnique({
        where: {
            id: Number(sectionId)
        },
        include: {
            students: true
        }
    });

    if (!section) {
        throw new Error("Section not found");
    }

    if (section.students.length > 0) {
        throw new Error(
            "Cannot delete section because students exist"
        );
    }

    await prisma.section.update({
        where: {
            id: Number(sectionId)
        },
        data: {
            disabled: true
        }
    });

    return {
        message: "Section deleted successfully"
    };
};