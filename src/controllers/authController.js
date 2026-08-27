import {
    registerService,
    loginService
} from "../services/authService.js";


// REGISTER
export const register = async (req, res, next) => {
    try {

        const user = await registerService(req.body);

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: user
        });

    } catch (error) {
        next(error);
    }
};


// LOGIN
export const login = async (req, res, next) => {
    try {

        const result = await loginService(req.body);

        res.status(200).json({
            success: true,
            message: "Login successful",
            data: result
        });

    } catch (error) {
        next(error);
    }
};