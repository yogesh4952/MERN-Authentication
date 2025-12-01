import userModel from '../models/user.js';
import bcrypt from 'bcrypt';
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password)
            return res.status(404).json({
                success: false,
                message: 'Required Field is empty',
            });
        const findEmail = await userModel.findOne({ email: email });
        if (!findEmail)
            return res.json({
                success: false,
                message: 'Email not found in db',
            });
        const match = await bcrypt.compare(password, findEmail.password);
        if (match) {
            return res.json({
                success: true,
                message: 'Login Successfully',
            });
        }
        else {
            return res.json({
                success: false,
                message: "Password doesn't match !!! Please try again",
            });
        }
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
