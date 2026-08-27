import { prisma } from "../config/prisma.js";

const calculateGrade = (percentage) => {
    if (percentage > 90) return "A+";
    if (percentage > 80) return "A";
    if (percentage > 70) return "B";
    if (percentage > 60) return "C";
    if (percentage > 50) return "D";
    return "F";
};

export const bulkCreateResultsService = async (examId, data, teacherId) => {

    const exam = await prisma.exam.findFirst({
        where: {
            id: Number(examId),
            subject: {
                teacher_id: Number(teacherId)
            }
        },
        include: {
            subject: true
        }
    });

    if (!exam) {
        throw new Error("Exam not found or not authorized");
    }

    const results = data.results;

    if (!Array.isArray(results) || results.length === 0) {
        throw new Error("Results are required");
    }

    for (const result of results) {

        if (result.marks < 0 || result.marks > exam.total_marks) {
            throw new Error(
                `Invalid marks for student ${result.student_id}`
            );
        }

        const student = await prisma.student.findFirst({
            where: {
                id: Number(result.student_id),
                section: {
                    class_id: exam.subject.class_id
                },
                disabled: false
            }
        });

        if (!student) {
            throw new Error(
                `Student ${result.student_id} not found in this class`
            );
        }
    }

    const createdResults = await prisma.$transaction(
        results.map((result) => {

            const percentage =
                (Number(result.marks) / exam.total_marks) * 100;

            const grade = calculateGrade(percentage);

            return prisma.result.upsert({
                where: {
                    student_id_exam_id: {
                        student_id: Number(result.student_id),
                        exam_id: Number(examId)
                    }
                },
                update: {
                    marks: Number(result.marks),
                    grade,
                    remarks: result.remarks || null
                },
                create: {
                    student_id: Number(result.student_id),
                    exam_id: Number(examId),
                    marks: Number(result.marks),
                    grade,
                    remarks: result.remarks || null
                }
            });
        })
    );

    return createdResults;
};


export const getStudentReportCardService = async (studentId) => {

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
                    exam: {
                        date: "desc"
                    }
                }
            }
        }
    });

    if (!student) {
        throw new Error("Student not found");
    }

    let totalMarks = 0;
    let obtainedMarks = 0;

    const results = student.results.map((result) => {

        totalMarks += result.exam.total_marks;
        obtainedMarks += result.marks;

        const percentage =
            (result.marks / result.exam.total_marks) * 100;

        return {
            exam_id: result.exam.id,
            exam_name: result.exam.name,
            subject: result.exam.subject.name,
            date: result.exam.date,
            total_marks: result.exam.total_marks,
            marks: result.marks,
            percentage: Number(percentage.toFixed(2)),
            grade: result.grade,
            remarks: result.remarks
        };
    });

    const overallPercentage =
        totalMarks > 0
            ? (obtainedMarks / totalMarks) * 100
            : 0;

    return {
        student: {
            id: student.id,
            name: student.name,
            roll_number: student.roll_number,
            section: student.section.name,
            class: student.section.class.name
        },

        summary: {
            total_exams: results.length,
            total_marks: totalMarks,
            obtained_marks: obtainedMarks,
            percentage: Number(overallPercentage.toFixed(2)),
            grade: calculateGrade(overallPercentage)
        },

        results
    };
};