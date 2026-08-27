import express from "express";
import cors from "cors";

import authRoutes from "./src/routes/authRoutes.js";
import classRoutes from "./src/routes/classRoutes.js";
import sectionRoutes from "./src/routes/sectionRoutes.js";
import subjectRoutes from "./src/routes/subjectRoutes.js";
import studentRoutes from "./src/routes/studentRoutes.js";
import examRoutes from "./src/routes/examRoutes.js";
import resultRoutes from "./src/routes/resultRoutes.js";
import dashboardRoutes from "./src/routes/dashboardRoutes.js";

import  errorMiddleware  from "./src/middlewares/errorMiddleware.js";


const app = express();

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "School Management API is running"
    });
});

app.use("/api/auth", authRoutes);

app.use("/api/classes", classRoutes);

app.use("/api/sections", sectionRoutes);

app.use("/api/subjects", subjectRoutes);

app.use("/api/students", studentRoutes);

app.use("/api/exams", examRoutes);

app.use("/api", resultRoutes);

app.use("/api/dashboard", dashboardRoutes);


app.use(errorMiddleware);

export default app;