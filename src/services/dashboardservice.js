import { prisma } from "../config/prisma.js";


// ADMIN DASHBOARD
export const getAdminDashboardService = async () => {

    const [
        totalUsers,
        totalClasses,
        totalSections,
        totalStudents,
        totalSubjects,
        totalExams
    ] = await Promise.all([

        prisma.user.count(),

        prisma.class.count(),

        prisma.section.count({
            where: {
                disabled: false
            }
        }),

        prisma.student.count({
            where: {
                disabled: false
            }
        }),

        prisma.subject.count(),

        prisma.exam.count()

    ]);

    return {
        role: "ADMIN",

        statistics: {
            totalUsers,
            totalClasses,
            totalSections,
            totalStudents,
            totalSubjects,
            totalExams
        }
    };
};


// TEACHER DASHBOARD
export const getTeacherDashboardService = async (teacherId) => {

    // Subjects assigned to teacher
    const subjects = await prisma.subject.findMany({
        where: {
            teacher_id: Number(teacherId)
        },
        include: {
            class: true,
            exams: true
        }
    });


    // Sections where teacher is class teacher
    const sections = await prisma.section.findMany({
        where: {
            teacher_id: Number(teacherId),
            disabled: false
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


    // Count students in teacher's sections
    let totalStudents = 0;

    sections.forEach((section) => {
        totalStudents += section.students.length;
    });


    // Count exams for teacher's subjects
    let totalExams = 0;

    subjects.forEach((subject) => {
        totalExams += subject.exams.length;
    });


    return {
        role: "TEACHER",

        statistics: {
            totalSubjects: subjects.length,
            totalSections: sections.length,
            totalStudents,
            totalExams
        },

        subjects,
        sections
    };
};


// STUDENT DASHBOARD
export const getStudentDashboardService = async (studentId) => {

    const student = await prisma.student.findUnique({
        where: {
            id: Number(studentId)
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
                },
                orderBy: {
                    created_at: "desc"
                }
            }
        }
    });


    if (!student) {
        throw new Error("Student not found");
    }


    // Calculate result statistics

    let totalMarks = 0;
    let obtainedMarks = 0;

    student.results.forEach((result) => {

        obtainedMarks += result.marks;

        totalMarks += result.exam.total_marks;

    });


    const percentage =
        totalMarks > 0
            ? ((obtainedMarks / totalMarks) * 100).toFixed(2)
            : 0;


    return {
        role: "STUDENT",

        student: {
            id: student.id,
            name: student.name,
            roll_number: student.roll_number,
            section: student.section.name,
            class: student.section.class.name
        },

        resultSummary: {
            totalExams: student.results.length,
            obtainedMarks,
            totalMarks,
            percentage: Number(percentage)
        },

        results: student.results
    };
};