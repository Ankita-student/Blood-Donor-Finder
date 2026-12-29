
const jwt = require('jsonwebtoken');
const Donor = require('../models/Donor');

const requireAuth = async (req, res, next) => {
    try {
        const header = req.headers.authorization;

        if (!header || !header.startsWith('Bearer ')) {
            return res.status(401).json({
                error: 'Please log in first.'
            });
        }

        const token = header.split(' ')[1];

        if (!token) {
            return res.status(401).json({
                error: 'Authentication token missing.'
            });
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const user = await Donor.findById(decoded.id);

        if (!user) {
            return res.status(401).json({
                error: 'User account not found.'
            });
        }

        req.user = user;

        next();

    } catch (error) {
        return res.status(401).json({
            error: 'Invalid or expired session. Please log in again.'
        });
    }
};

const optionalAuth = async (req, res, next) => {
    try {
        const header = req.headers.authorization;

        if (header && header.startsWith('Bearer ')) {
            const token = header.split(' ')[1];

            const decoded = jwt.verify(
                token,
                process.env.JWT_SECRET
            );

            req.user = await Donor.findById(decoded.id);
        }

    } catch (error) {
        req.user = null;
    }

    next();
};

module.exports = {
    requireAuth,
    optionalAuth
};
