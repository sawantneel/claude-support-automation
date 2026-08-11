require("dotenv").config();

const app = require("./server");

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {

    console.log("");

    console.log(
        `Server running at http://localhost:${PORT}`
    );

    console.log(
        `AI Provider: ${process.env.AI_PROVIDER || "mock"
        }`
    );

    console.log(
        `Web Form: ${process.env.ENABLE_WEB_FORM === "true"
            ? "Enabled"
            : "Disabled"
        }`
    );

    console.log(
        `Webhook: ${process.env.ENABLE_WEBHOOK === "true"
            ? "Enabled"
            : "Disabled"
        }`
    );
});