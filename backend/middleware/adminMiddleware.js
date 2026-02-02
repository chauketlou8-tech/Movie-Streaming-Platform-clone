const adminMiddleware = (req, res, next) => {
    const isAdmin = req.user.isAdmin;

    if (!isAdmin) {
        return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    next();
}

module.exports = adminMiddleware;