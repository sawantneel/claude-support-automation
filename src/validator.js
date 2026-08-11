const allowedCategories = [
    "Billing",
    "Technical Support",
    "Account",
    "Refund",
    "General"
];

const allowedPriorities = [
    "Low",
    "Medium",
    "High"
];

function validateAnalysis(analysis) {

    if (!analysis || typeof analysis !== "object") {
        return {
            valid: false,
            errors: ["AI response is not a valid object."]
        };
    }

    const errors = [];

    if (!analysis.category) {
        errors.push("Category is missing.");
    } else if (!allowedCategories.includes(analysis.category)) {
        errors.push(`Invalid category: ${analysis.category}`);
    }

    if (!analysis.priority) {
        errors.push("Priority is missing.");
    } else if (!allowedPriorities.includes(analysis.priority)) {
        errors.push(`Invalid priority: ${analysis.priority}`);
    }

    if (!analysis.suggested_action) {
        errors.push("Suggested action is missing.");
    }

    return {
        valid: errors.length === 0,
        errors
    };
}

module.exports = {
    validateAnalysis
};