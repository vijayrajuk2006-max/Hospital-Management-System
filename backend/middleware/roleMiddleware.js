exports.isAdmin = (req, res, next) => {

    if (req.user.role !== "Admin") {
        return res.status(403).json({
            success: false,
            message: "Access Denied. Admin Only."
        });
    }

    next();
};

exports.isDoctor = (req, res, next) => {

    if (req.user.role !== "Doctor") {
        return res.status(403).json({
            success: false,
            message: "Access Denied. Doctor Only."
        });
    }

    next();
};

exports.isReceptionist = (req, res, next) => {

    if (req.user.role !== "Receptionist") {
        return res.status(403).json({
            success: false,
            message: "Access Denied. Receptionist Only."
        });
    }

    next();
};