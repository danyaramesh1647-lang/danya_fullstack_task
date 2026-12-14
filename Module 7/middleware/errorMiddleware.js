// Handles routes that don't exist
const notFound = (req, res, next) => {
    res.status(404).json({
        success: false,
        message: `Route not found: ${req.originalUrl}`
    });
};

// Handles any error passed to next(err), including bad JSON bodies
const errorHandler = (err, req, res, next) => {
    const statusCode = err.status || err.statusCode || 500;

    res.status(statusCode).json({
        success: false,
        message: err.message || "Internal server error"
    });
};

module.exports = { notFound, errorHandler };