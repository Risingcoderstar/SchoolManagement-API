import {
    getAdminDashboardService,
    getTeacherDashboardService,
    getStudentDashboardService
} from "../services/dashboardservice.js";


export const getDashboard = async (req, res, next) => {

    try {

        const userId = req.user.id;
        const role = req.user.role;

        let dashboard;


        if (role === "ADMIN") {

            dashboard = await getAdminDashboardService();

        } else if (role === "TEACHER") {

            dashboard = await getTeacherDashboardService(userId);

        } else if (role === "STUDENT") {

            dashboard = await getStudentDashboardService(userId);

        } else {

            throw new Error("Invalid user role");

        }


        res.status(200).json({
            success: true,
            message: "Dashboard fetched successfully",
            data: dashboard
        });


    } catch (error) {

        next(error);

    }
};