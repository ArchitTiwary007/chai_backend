//wrapper function creation

//M-2(using promises!!)
const asyncHandler = (requestHandler) => {
    return (req, res, next) => {
        Promise.resolve(requestHandler(req, res, next))
            .catch((err) => next(err));
    };
};

export { asyncHandler };

// const asyncHandler=()=>{}
// const asyncHandler = (func) => () => { }

//M-1(try-catch)
// const asyncHandler = (func) => async (re, res, next) => {
//     try {
//         await func(req,res,next)
        
//     } catch (error) {
//         res.status(err.code || 500).json({
//             success: false,
//             message:err.message,
//         })
//     }
// }