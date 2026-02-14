const jwt = require('jsonwebtoken');

const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization']
    const token = authHeader && authHeader.split(' ')[1];

    // If no token is provided, return an error
    if (!token) {
        return res.send(401).json({ message: 'Unauthorized access' })
    }
    try {
        jwt.verify(token, process.env.jwtSecretKey)
        next();
    } catch (error) {
        return res.send(403).json({ message: 'Forbidden' })

    }
}