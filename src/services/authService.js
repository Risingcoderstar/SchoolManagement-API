import { prisma } from "../config/prisma.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


// REGISTER
export const registerService = async (data) => {

    // Find user by email
    const existingUser = await prisma.user.findUnique({
        where: {
            email: data.email
        }
    });

    if (existingUser) {
        throw new Error("User already exists");
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(data.password, 10);

    // Create user
    const newUser = await prisma.user.create({
        data: {
            name: data.name,
            email: data.email,
            password: hashedPassword,
            role: data.role,
            phone: data.phone
        }
    });

    // Remove password from response
    const { password, ...userWithoutPassword } = newUser;

    return userWithoutPassword;
};


// LOGIN
export const loginService = async (data) => {

    // Find user by email
    const user = await prisma.user.findUnique({
        where: {
            email: data.email
        }
    });

    if (!user) {
        throw new Error("Invalid email or password");
    }

    // Compare entered password with hashed password
    const check = await bcrypt.compare(
        data.password,
        user.password
    );

    if (!check) {
        throw new Error("Invalid email or password");
    }

    // Create JWT
    const token = jwt.sign(
        {
            id: user.id,
            email: user.email,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1d"
        }
    );

    // Remove password
    const { password, ...userWithoutPassword } = user;

    return {
        user: userWithoutPassword,
        token
    };
};