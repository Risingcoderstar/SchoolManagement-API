import { prisma } from "../config/prisma.js";


// CREATE CLASS
export const createClassService = async (data) => {

    // Check if class already exists
    const existingClass = await prisma.class.findUnique({
        where: {
            name: data.name
        }
    });

    if (existingClass) {
        throw new Error("Class already exists");
    }

    const newClass = await prisma.class.create({
        data: {
            name: data.name
        }
    });

    return newClass;
};


// GET ALL CLASSES
export const getAllClassesService = async () => {

    const classes = await prisma.class.findMany({
        include: {
            sections: true,
            subjects: true
        },
        orderBy: {
            id: "asc"
        }
    });

    return classes;
};


// GET CLASS BY ID
export const getClassByIdService = async (id) => {

    const classData = await prisma.class.findUnique({
        where: {
            id: Number(id)
        },
        include: {
            sections: true,
            subjects: true
        }
    });

    if (!classData) {
        throw new Error("Class not found");
    }

    return classData;
};


// UPDATE CLASS
export const updateClassService = async (id, data) => {

    const existingClass = await prisma.class.findUnique({
        where: {
            id: Number(id)
        }
    });

    if (!existingClass) {
        throw new Error("Class not found");
    }

    // Check if another class has same name
    if (data.name) {

        const duplicateClass = await prisma.class.findFirst({
            where: {
                name: data.name,
                NOT: {
                    id: Number(id)
                }
            }
        });

        if (duplicateClass) {
            throw new Error("Class with this name already exists");
        }
    }

    const updatedClass = await prisma.class.update({
        where: {
            id: Number(id)
        },
        data: {
            name: data.name
        }
    });

    return updatedClass;
};


// DELETE CLASS
export const deleteClassService = async (id) => {

    const existingClass = await prisma.class.findUnique({
        where: {
            id: Number(id)
        },
        include: {
            sections: true,
            subjects: true
        }
    });

    if (!existingClass) {
        throw new Error("Class not found");
    }

    // Don't delete if sections or subjects exist
    if (
        existingClass.sections.length > 0 ||
        existingClass.subjects.length > 0
    ) {
        throw new Error(
            "Cannot delete class because sections or subjects exist"
        );
    }

    await prisma.class.delete({
        where: {
            id: Number(id)
        }
    });

    return {
        message: "Class deleted successfully"
    };
};