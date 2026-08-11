const fs = require("fs");
const path = require("path");

const logFile = path.join(__dirname, "../automation-log.json");

function generateRequestId(logs) {
    const date = new Date();

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    const sequence = logs.length + 1;

    return `REQ-${year}${month}${day}-${String(sequence).padStart(3, "0")}`;
}

function loadLogs() {
    if (!fs.existsSync(logFile)) {
        return [];
    }

    return JSON.parse(
        fs.readFileSync(logFile, "utf-8")
    );
}

function saveAutomationLog(logs) {
    fs.writeFileSync(
        logFile,
        JSON.stringify(logs, null, 2)
    );
}

function findDuplicateRequest(logs, request) {

    return logs.find(log =>

        log.email.toLowerCase() === request.email.toLowerCase() &&
        log.message.toLowerCase().trim() === request.message.toLowerCase().trim()

    );
}

function executeAction(request) {

    const logs = loadLogs();

    const duplicate = findDuplicateRequest(logs, request);

    if (duplicate) {

        console.log("\nDuplicate request detected.");

        return {
            duplicate: true,
            existing_request_id: duplicate.request_id,
            status: "Duplicate - Existing Request"
        };
    }

    const {
        category,
        priority,
        suggested_action
    } = request.analysis;

    let assignedTeam = "General Support";

    switch (category) {

        case "Billing":
            assignedTeam = "Billing Team";
            break;

        case "Technical Support":
            assignedTeam = "Technical Support Team";
            break;

        case "Account":
            assignedTeam = "Account Team";
            break;

        case "Refund":
            assignedTeam = "Refund Team";
            break;
    }

    const action = {
        request_id: generateRequestId(logs),
        created_at: new Date().toISOString(),

        customer: request.name,
        email: request.email,
        message: request.message,

        category,
        priority,

        assigned_team: assignedTeam,

        suggested_action,

        status: "Pending",
        duplicate: false
    };

    logs.push(action);

    saveAutomationLog(logs);

    console.log("\nAutomation Action:");
    console.log(action);

    return action;
}

module.exports = {
    executeAction
};