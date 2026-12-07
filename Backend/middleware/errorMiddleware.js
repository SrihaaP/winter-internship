const errorHandler = (err, req, res, next) => {
    console.log(err.stack);

    if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({
            success: false,
            message: 'File size must not exceed 2 MB'
        });
    }

    res.status(err.statusCode || 500).json({
        message: err.message || 'Internal Server Error'
    });
};

module.exports = errorHandler;