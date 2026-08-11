class AutomationError extends Error {
    constructor(message, code = "AUTOMATION_ERROR", statusCode = 500) {
        super(message);

        this.name = "AutomationError";
        this.code = code;
        this.statusCode = statusCode;
    }
}

module.exports = {
    AutomationError
};