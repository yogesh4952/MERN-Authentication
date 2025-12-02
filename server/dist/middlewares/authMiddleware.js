import jwt from 'jsonwebtoken';
export const auth = (req, res, next) => {
    const token = req.cookies.authtoken;
    if (!token)
        return res.status(401).json({ message: 'Not Authenticated' });
    try {
        const secret = process.env.JWT_SECRET;
        const decoded = jwt.verify(token, secret);
        req.user = decoded.id;
        next();
    }
    catch (error) {
        return res.status(401).json({ message: 'Invalid Token' });
    }
};
