import userModel from '../models/user.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password)
            return res.status(404).json({
                success: false,
                message: 'Required Field is empty',
            });
        const findUser = await userModel.findOne({ email: email });
        if (!findUser)
            return res.json({
                success: false,
                message: 'Email not found in db',
            });
        const match = await bcrypt.compare(password, findUser.password);
        if (!match) {
            return res.json({
                success: false,
                message: "Password doesn't match !!! Please try again",
            });
        }
        const secret = process.env.JWT_SECRET;
        const token = jwt.sign({
            id: findUser._id,
        }, secret, { expiresIn: '3d' });
        res.cookie('authtoken', token, {
            httpOnly: true,
            secure: true,
            sameSite: 'lax',
        });
        return res.json({ message: 'Logged in', success: true });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};
export const signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const data = { name, email, password: hashedPassword };
        // console.log(`Email: ${email};  Hashed Password: ${hashedPassword}`);
        await userModel.create(data);
        return res.json({
            success: true,
            message: 'SignUp Successfully',
        });
    }
    catch (error) {
        const err = error;
        console.error('Signup Error:', err);
        return res.status(500).json({
            success: false,
            message: 'Internal Server Error during signup.',
        });
    }
};
export const logout = async (req, res) => {
    try {
        res.clearCookie('authtoken', {
            httpOnly: true,
            secure: true,
        });
        res.clearCookie('jwttoken', {
            httpOnly: true,
            secure: true,
        });
        return res.json({ success: true, message: 'Logged Out' });
    }
    catch (error) {
        if (error instanceof Error)
            return res.json({ success: true, message: error.message });
        return res.json({ success: true, message: 'Internal Server Error' });
    }
};
