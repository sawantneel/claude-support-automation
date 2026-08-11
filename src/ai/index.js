const mockAI = require("./mockAI");
const claudeAI = require("./claudeAI");

const provider = process.env.AI_PROVIDER || "mock";

let selectedProvider;

if (provider === "claude") {
    console.log("AI Provider: Claude");
    selectedProvider = claudeAI;
} else {
    console.log("AI Provider: Mock");
    selectedProvider = mockAI;
}

module.exports = selectedProvider;