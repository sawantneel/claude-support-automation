require("dotenv").config();

const express = require("express");
const path = require("path");

const { processSupportRequest } = require("./automation");

const app = express();
const PORT = process.env.PORT || 3000;

const enableWebForm =
    process.env.ENABLE_WEB_FORM === "true";

const enableWebhook =
    process.env.ENABLE_WEBHOOK === "true";

app.use(express.json());

/*
|--------------------------------------------------------------------------
| HTML Form
|--------------------------------------------------------------------------
*/

if (enableWebForm) {

    app.use(
        express.static(
            path.join(__dirname, "../public")
        )
    );

    console.log("HTML form: ENABLED");

} else {

    console.log("HTML form: DISABLED");
}

/*
|--------------------------------------------------------------------------
| Common Request Handler
|--------------------------------------------------------------------------
*/

async function handleSupportRequest(req, res) {

    const { name, email, message } = req.body;

    /*
    |--------------------------------------------------------------------------
    | Input Validation
    |--------------------------------------------------------------------------
    */

    if (!name || !email || !message) {

        return res.status(400).json({
            success: false,
            error: {
                code: "INVALID_INPUT",
                message: "Name, email and message are required."
            }
        });
    }

    try {

        const result = await processSupportRequest({
            name,
            email,
            message
        });

        console.log("\nRequest processed successfully.");

        console.log(
            JSON.stringify(result, null, 2)
        );

        return res.status(200).json({
            success: true,
            message: "Request processed successfully.",
            data: result
        });

    } catch (error) {

        console.error("\nAutomation error:");
        console.error(error);

        return res.status(
            error.statusCode || 500
        ).json({

            success: false,

            error: {
                code: error.code || "AUTOMATION_ERROR",
                message: error.statusCode
                    ? error.message
                    : "Unable to process the request."
            }
        });
    }
}

/*
|--------------------------------------------------------------------------
| Webhook Authentication
|--------------------------------------------------------------------------
*/

function verifyWebhookSecret(req, res, next) {

    const providedSecret =
        req.headers["x-webhook-secret"];

    const expectedSecret =
        process.env.WEBHOOK_SECRET;

    if (!expectedSecret) {

        console.error(
            "WEBHOOK_SECRET is not configured."
        );

        return res.status(500).json({
            success: false,
            error: {
                code: "WEBHOOK_NOT_CONFIGURED",
                message: "Webhook authentication is not configured."
            }
        });
    }

    if (!providedSecret) {

        return res.status(401).json({
            success: false,
            error: {
                code: "WEBHOOK_AUTH_REQUIRED",
                message: "Webhook authentication required."
            }
        });
    }

    if (providedSecret !== expectedSecret) {

        return res.status(401).json({
            success: false,
            error: {
                code: "INVALID_WEBHOOK_SECRET",
                message: "Invalid webhook secret."
            }
        });
    }

    next();
}

/*
|--------------------------------------------------------------------------
| HTML Form API
|--------------------------------------------------------------------------
*/

if (enableWebForm) {

    app.post(
        "/api/support",
        handleSupportRequest
    );

    console.log(
        "Form API: POST /api/support"
    );
}

/*
|--------------------------------------------------------------------------
| Webhook API
|--------------------------------------------------------------------------
*/

if (enableWebhook) {

    app.post(
        "/api/webhook/support",
        verifyWebhookSecret,
        handleSupportRequest
    );

    console.log(
        "Webhook API: POST /api/webhook/support"
    );
}

/*
|--------------------------------------------------------------------------
| Health Check
|--------------------------------------------------------------------------
*/

app.get("/health", (req, res) => {

    res.status(200).json({
        status: "ok",
        service: "claude-support-automation",
        ai_provider:
            process.env.AI_PROVIDER || "mock",
        web_form_enabled:
            enableWebForm,
        webhook_enabled:
            enableWebhook
    });
});

/*
|--------------------------------------------------------------------------
| Global Error Handler
|--------------------------------------------------------------------------
*/

app.use((error, req, res, next) => {

    console.error(
        "Unhandled server error:",
        error
    );

    res.status(500).json({
        success: false,
        error: {
            code: "INTERNAL_SERVER_ERROR",
            message: "An unexpected error occurred."
        }
    });
});

/*
|--------------------------------------------------------------------------
| Start Server
|--------------------------------------------------------------------------
*/

module.exports = app;