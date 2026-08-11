# AI Support Automation

A small AI-powered customer support automation prototype built with Node.js and Express.

The project demonstrates how a manual customer-support process can be converted into an automated workflow using AI, APIs, webhooks, validation, duplicate detection, and business rules.

## Features

- Customer support HTML form
- REST API endpoint
- External webhook endpoint
- Webhook authentication using a secret
- Switchable AI provider
- Mock AI provider for development without API costs
- Claude AI provider integration
- AI response validation
- Input validation
- Duplicate request detection
- Automatic team assignment
- JSON-based prototype persistence
- Environment-based configuration
- Automated API tests with Jest and Supertest
- Health check endpoint

## Architecture

```text
Customer / External Application
              |
              v
       API / Webhook
              |
              v
       Input Validation
              |
              v
         AI Provider
         /         \
      Mock         Claude
         \         /
          v       v
        AI Response
          Validation
              |
              v
      Duplicate Detection
              |
              v
       Business Rules
              |
              v
       Team Assignment
              |
              v
       Automation Log
```

## Technology Stack

-   Node.js
-   Express.js
-   JavaScript
-   Anthropic Claude API
-   Jest
-   Supertest
-   dotenv
-   JSON-based persistence

## Project Structure

claude-support-automation/
│
├── public/
│   └── index.html
│
├── src/
│   ├── ai/
│   │   ├── index.js
│   │   ├── mockAI.js
│   │   └── claudeAI.js
│   │
│   ├── actions.js
│   ├── automation.js
│   ├── errors.js
│   ├── server.js
│   ├── start.js
│   └── validator.js
│
├── tests/
│   └── api.test.js
│
├── .env.example
├── .gitignore
├── package.json
└── README.md

## Installation

Clone the repository and install dependencies:

```text
npm install
```

## Environment Configuration

Create a .env file based on .env.example.

```text
AI_PROVIDER=mock
ENABLE_WEB_FORM=true
ENABLE_WEBHOOK=true
ANTHROPIC_API_KEY=
WEBHOOK_SECRET=
PORT=3000
```

## AI Provider

For local development without API usage:

```text
AI_PROVIDER=mock
```

When a valid Anthropic API account with available credits is configured:

```text
AI_PROVIDER=claude
```

The application uses the same automation workflow regardless of the selected AI provider.

## Running the Application

Start the application:

```text
npm start
```

The application runs by default at:

```text
http://localhost:3000
```

## API Endpoints

Health Check
```text
GET /health
```

Example response:
```text
{
  "status": "ok",
  "service": "claude-support-automation",
  "ai_provider": "mock",
  "web_form_enabled": true,
  "webhook_enabled": true
}
```

Support Request
```text
POST /api/support
```

Example request:
```text
{
  "name": "John",
  "email": "john@example.com",
  "message": "I was charged twice for my order."
}
```

Webhook
```text
POST /api/webhook/support
```

The webhook requires:
```text
X-Webhook-Secret: YOUR_SECRET
```

Example request:
```text
{
  "name": "John",
  "email": "john@example.com",
  "message": "I was charged twice for my order."
}
```

## Automation Workflow

A typical request follows this workflow:

```text
Request
   |
   v
Input Validation
   |
   v
AI Analysis
   |
   v
AI Response Validation
   |
   v
Duplicate Detection
   |
   v
Business Rules
   |
   v
Team Assignment
   |
   v
Automation Log
```

For example, a billing request may be classified as:
```text
{
  "category": "Billing",
  "priority": "High",
  "suggested_action": "Investigate the customer's payment issue."
}
```

The workflow can then assign the request to the Billing Team.

## Duplicate Detection

The prototype checks whether the same customer email and message already exist in the automation log.

Duplicate requests are not processed as new tickets.

This demonstrates a basic idempotency/duplicate-prevention strategy.

## Testing

Run the automated test suite:

```text
npm test
```

The test suite covers:

```text
Health endpoint
Valid support requests
Invalid input
Webhook authentication
Invalid webhook secrets
Valid webhook requests
AI classification
```

## Security

Secrets are stored in environment variables and should never be committed to Git.

The following files are excluded from Git:

```text
.env
automation-log.json
node_modules/
```

For production systems, additional security measures such as rate limiting, HTTPS, stronger webhook signature verification, persistent databases, and centralized logging would be recommended.

## Prototype Limitations

This project intentionally uses JSON-file persistence to keep the trial implementation small and easy to understand.

A production implementation could replace the file-based storage with:

```text
MySQL
PostgreSQL
MongoDB
CRM/ticketing system
External workflow platform
```

The webhook architecture also allows the automation to be connected to systems such as n8n, Make, Zapier, or other applications.

## Future Improvements

Potential next steps include:

```text
Persistent database integration
AI-based similarity detection for duplicate requests
Webhook signature verification
Rate limiting
Retry handling
Structured logging
n8n integration
CRM/ticketing system integration
Production deployment
Monitoring and alerting
```

## Purpose

This project was created as a learning and portfolio project to demonstrate practical AI automation concepts including AI integration, API/webhook workflows, validation, debugging, testing, and configurable automation logic.