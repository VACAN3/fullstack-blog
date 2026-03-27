const { validationResult } = require("express-validator");

class ValidationError extends Error {
    constructor(body) {
        super("Validation Error");
        this.errorBody = body;
        this.statusCode = 400;
    }
}

module.exports.ValidationError = ValidationError;

module.exports.validateInterceptor = (req, res, next) => {
    // 1. 获取前面 query()/body() 记录在 req 里的所有验证结果
    const errors = validationResult(req);
    // 2. 如果结果不为空（说明有错误）
    if (!errors.isEmpty()) {
        // 3. 抛出异常，通常会被外层的全局错误处理中间件捕获，然后给前端返回 400 Bad Request
        throw new ValidationError({
            msg: "请求有误",
        });
    }
    // 4. 如果没错误，调用 next()，放行请求，进入你写的业务 handler
    next();
};
