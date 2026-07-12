export function globalErrorHandler(error, req,res, next){
    const err = {
        statusCode: error.status? error.status : 500,
        message: error.message? error.message : "Enternal error"
    }
    res.status(err.statusCode).json({message: err.message})
}