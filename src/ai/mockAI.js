async function analyzeRequest(request) {
    const message = request.message.toLowerCase();

    let category = "General";
    let priority = "Medium";
    let suggestedAction = "Review the request and respond to the customer.";

    if (
        message.includes("charged") ||
        message.includes("payment") ||
        message.includes("billing")
    ) {
        category = "Billing";
        priority = "High";
        suggestedAction = "Investigate the customer's payment issue.";
    } else if (
        message.includes("password") ||
        message.includes("login") ||
        message.includes("error")
    ) {
        category = "Technical Support";
        priority = "High";
        suggestedAction = "Investigate the technical issue and assist the customer.";
    } else if (
        message.includes("refund") ||
        message.includes("money back")
    ) {
        category = "Refund";
        priority = "Medium";
        suggestedAction = "Review the refund request and applicable policy.";
    } else if (
        message.includes("email") ||
        message.includes("account")
    ) {
        category = "Account";
        priority = "Medium";
        suggestedAction = "Review the customer's account and assist with the requested change.";
    }

    return {
        category,
        priority,
        suggested_action: suggestedAction
    };
}

module.exports = {
    analyzeRequest
};