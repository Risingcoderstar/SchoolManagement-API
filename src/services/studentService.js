import { prisma } from "../config/prisma.js";

export const createStudentService = async (data) => {

    const section = await prisma.section.findFirst({
        where: {
            id: Number(data.section_id),
            disabled: false
        }
    });

    if (!section) {
        throw new Error("Section not found");
    }

    const existingStudent = await prisma.student.findFirst({
        where: {
            section_id: Number(data.section_id),
            roll_number: data.roll_number
        }
    });

    if (existingStudent) {
        throw new Error("Roll number already exists in this section");
    }

    const student = await prisma.student.create({
        data: {
            name: data.name,
            roll_number: data.roll_number,
            section_id: Number(data.section_id),
            parent_phone: data.parent_phone
        },
        include: {
            section: {
                include: {
                    class: true
                }
            }
        }
    });

    return student;
};


export const getStudentsService = async (query) => {

    const page = Number(query.page) || 1;
    const limit = Number(query.limit) || 10;
    const skip = (page - 1) * limit;

    const where = {
        disabled: false
    };

    if (query.section_id) {
        where.section_id = Number(query.section_id);
    }

    if (query.search) {
        where.name = {
            contains: query.search,
            mode: "insensitive"
        };
    }

    const [students, total] = await Promise.all([
        prisma.student.findMany({
            where,
            skip,
            take: limit,
            include: {
                section: {
                    include: {
                        class: true
                    }
                }
            },
            orderBy: {
                id: "asc"
            }
        }),

        prisma.student.count({
            where
        })
    ]);

    return {
        students,
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit)
        }
    };
};


export const getStudentByIdService = async (id) => {

    const student = await prisma.student.findFirst({
        where: {
            id: Number(id),
            disabled: false
        },
        include: {
            section: {
                include: {
                    class: true
                }
            },
            results: {
                include: {
                    exam: {
                        include: {
                            subject: true
                        }
                    }
                }
            }
        }
    });

    if (!student) {
        throw new Error("Student not found");
    }

    return student;
};


export const updateStudentService = async (id, data) => {

    const student = await prisma.student.findFirst({
        where: {
            id: Number(id),
            disabled: false
        }
    });

    if (!student) {
        throw new Error("Student not found");
    }

    if (data.section_id) {

        const section = await prisma.section.findFirst({
            where: {
                id: Number(data.section_id),
                disabled: false
            }
        });

        if (!section) {
            throw new Error("Section not found");
        }
    }

    if (data.roll_number || data.section_id) {

        const rollNumber = data.roll_number || student.roll_number;
        const sectionId = data.section_id
            ? Number(data.section_id)
            : student.section_id;

        const duplicate = await prisma.student.findFirst({
            where: {
                section_id: sectionId,
                roll_number: rollNumber,
                disabled: false,
                NOT: {
                    id: Number(id)
                }
            }
        });

        if (duplicate) {
            throw new Error(
                "Roll number already exists in this section"
            );
        }
    }

    const updatedStudent = await prisma.student.update({
        where: {
            id: Number(id)
        },
        data: {
            name: data.name,
            roll_number: data.roll_number,
            section_id: data.section_id
                ? Number(data.section_id)
                : undefined,
            parent_phone: data.parent_phone
        },
        include: {
            section: {
                include: {
                    class: true
                }
            }
        }
    });

    return updatedStudent;
};


export const deleteStudentService = async (id) => {

    const student = await prisma.student.findFirst({
        where: {
            id: Number(id),
            disabled: false
        }
    });

    if (!student) {
        throw new Error("Student not found");
    }

    await prisma.student.update({
        where: {
            id: Number(id)
        },
        data: {
            disabled: true
        }
    });

    return {
        message: "Student deleted successfully"
    };
};