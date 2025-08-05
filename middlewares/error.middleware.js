const errorMiddleware = (err, req, res, next) => {
    try {
        const error = { ...err };
        error.message = err.message;

        console.log(error);

        if (err.name === 'CastError') {
            error.message = `Resource not found. Invalid: ${err.path}`;
            error.statusCode = 400;
        }

        if (err.code === 11000) {
            error.message = `Duplicate ${Object.keys(err.keyValue)} entered`;
            error.statusCode = 400;
        }

        if (err.name === 'ValidationError') {
            error.message = Object.values(err.errors).map(val => val.message).join(', ');
            error.statusCode = 400;
        }

        res.status(error.statusCode || 500).json({
            success: false,
            error: error.message || 'Internal Server Error'
        });
    } catch (error) {
        next(error);
    }
}

export default errorMiddleware;