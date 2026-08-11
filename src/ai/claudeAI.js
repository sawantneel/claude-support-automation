const Anthropic = require("@anthropic-ai/sdk");

const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY
});

async function analyzeRequest(request) {

    const prompt = `
            Analyze this customer support request.

            Customer: ${request.name}
            Email: ${request.email}
            Message: ${request.message}

            Return ONLY a JSON object.

            Required format:
            {
            "category": "Billing | Technical Support | Account | Refund | General",
            "priority": "Low | Medium | High",
            "suggested_action": "string"
            }

            Do not include markdown.
            Do not include explanations.
            `;

    try {

        const response = await anthropic.messages.create({
            model: "claude-sonnet-4-5",
            max_tokens: 500,
            messages: [
                {
                    role: "user",
                    content: prompt
                }
            ]
        });

        if (!response.content || response.content.length === 0) {
            throw new Error("Claude returned an empty response.");
        }

        const text = response.content
            .filter(item => item.type === "text")
            .map(item => item.text)
            .join("")
            .trim();

        if (!text) {
            throw new Error("Claude did not return any text.");
        }

        let analysis;

        try {
            analysis = JSON.parse(text);
        } catch (parseError) {
            throw new Error(
                `Claude returned invalid JSON: ${text}`
            );
        }

        return analysis;

    } catch (error) {

        console.error("Claude AI error:", error.message);

        throw new Error(
            `Claude AI processing failed: ${error.message}`
        );
    }
}

module.exports = {
    analyzeRequest
};