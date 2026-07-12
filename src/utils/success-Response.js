export function successRes(res, data, status=200 ){
return res.status(status).json({
    status,
    message:"success",
    data
})
}