const { analyzeRequest } = require("./ai");
const { executeAction } = require("./actions");
const { validateAnalysis } = require("./validator");

async function processSupportRequest(request) {

    console.log("\nProcessing support request...");
    console.log(`Customer: ${request.name}`);
    console.log(`Message: ${request.message}`);

    const analysis = await analyzeRequest(request);

    console.log("\nAI Analysis:");
    console.log(analysis);

    const validation = validateAnalysis(analysis);

    if (!validation.valid) {

        console.error("\nAI response validation failed:");
        console.error(validation.errors);

        throw new Error(
            `Invalid AI response: ${validation.errors.join(", ")}`
        );
    }

    console.log("\nAI response validated successfully.");

    const result = {
        ...request,
        analysis
    };

    const action = executeAction(result);

    return {
        ...result,
        action
    };
}

module.exports = {
    processSupportRequest
};