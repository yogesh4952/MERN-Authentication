import userModel from '../models/user.js';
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
        // const match = await
        //  // const match = await bcrypt.compare(password);
        console.log(email, password);
        res.send('OK');
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};
