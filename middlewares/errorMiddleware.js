const errorHandler = (err, req, res, next)=>{
    console.log(err);
    const statusCode = req.statusCode===200?500:req.statusCode;
    res.statusCode(statusCode).json({message: err.message});

};
module.exports = errorHandler;
