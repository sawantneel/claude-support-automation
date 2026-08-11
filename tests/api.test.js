const request = require("supertest");

process.env.AI_PROVIDER = "mock";
process.env.ENABLE_WEB_FORM = "true";
process.env.ENABLE_WEBHOOK = "true";
process.env.WEBHOOK_SECRET = "test-secret";

const app = require("../src/server");

describe("Support Automation API", () => {

    test("Health endpoint should return OK", async () => {

        const response = await request(app)
            .get("/health");

        expect(response.statusCode).toBe(200);

        expect(response.body.status).toBe("ok");
    });


    test("Should process a valid support request", async () => {

        const response = await request(app)
            .post("/api/support")
            .send({
                name: "John",
                email: "john@example.com",
                message: "I was charged twice for my order."
            });

        expect(response.statusCode).toBe(200);

        expect(response.body.success).toBe(true);

        expect(
            response.body.data.analysis.category
        ).toBe("Billing");

        expect(
            response.body.data.analysis.priority
        ).toBe("High");
    });


    test("Should reject missing fields", async () => {

        const response = await request(app)
            .post("/api/support")
            .send({
                name: "John",
                email: "john@example.com"
            });

        expect(response.statusCode).toBe(400);

        expect(response.body.success).toBe(false);

        expect(
            response.body.error.code
        ).toBe("INVALID_INPUT");
    });


    test("Webhook should reject missing secret", async () => {

        const response = await request(app)
            .post("/api/webhook/support")
            .send({
                name: "John",
                email: "john@example.com",
                message: "I need help."
            });

        expect(response.statusCode).toBe(401);

        expect(
            response.body.error.code
        ).toBe("WEBHOOK_AUTH_REQUIRED");
    });


    test("Webhook should reject invalid secret", async () => {

        const response = await request(app)
            .post("/api/webhook/support")
            .set("x-webhook-secret", "wrong-secret")
            .send({
                name: "John",
                email: "john@example.com",
                message: "I need help."
            });

        expect(response.statusCode).toBe(401);

        expect(
            response.body.error.code
        ).toBe("INVALID_WEBHOOK_SECRET");
    });


    test("Webhook should accept valid secret", async () => {

        const response = await request(app)
            .post("/api/webhook/support")
            .set("x-webhook-secret", "test-secret")
            .send({
                name: "Sarah",
                email: "sarah@example.com",
                message: "I forgot my password and cannot login."
            });

        expect(response.statusCode).toBe(200);

        expect(response.body.success).toBe(true);

        expect(
            response.body.data.analysis.category
        ).toBe("Technical Support");
    });

});