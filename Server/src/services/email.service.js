const { google } = require("googleapis");
const fs = require("fs/promises");
const path = require("path");

const oauth2Client = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET
);

oauth2Client.setCredentials({
    refresh_token: process.env.GOOGLE_REFRESH_TOKEN
});

const gmail = google.gmail({
    version: "v1",
    auth: oauth2Client
});

const encodeHeader = (value) => {
    return `=?UTF-8?B?${Buffer.from(value, "utf8").toString("base64")}?=`;
};

const encodeBody = (value) => {
    const base64 = Buffer.from(value, "utf8").toString("base64");
    return base64.match(/.{1,76}/g)?.join("\r\n") || "";
};

const validateHeader = (value, name) => {
    if (typeof value !== "string" || /[\r\n]/.test(value)) {
        throw new Error(`Invalid ${name} header`);
    }

    return value.trim();
};

const htmlToText = (html) => {
    return html
        .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "")
        .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "")
        .replace(/<br\s*\/?>/gi, "\n")
        .replace(/<\/(p|div|h[1-6])>/gi, "\n")
        .replace(/<[^>]+>/g, "")
        .replace(/&nbsp;/gi, " ")
        .replace(/&amp;/gi, "&")
        .replace(/&lt;/gi, "<")
        .replace(/&gt;/gi, ">")
        .replace(/&quot;/gi, '"')
        .trim();
};

const sendEmail = async (to, subject, text, html) => {
    try {
        const recipient = validateHeader(to, "recipient");
        const emailSubject = validateHeader(subject, "subject");

        if (!recipient || (!text && !html)) {
            throw new Error("Recipient and email content are required");
        }

        const sender = process.env.GOOGLE_USER;

        if (!sender) {
            throw new Error("GOOGLE_USER is not configured");
        }

        const plainText = text || htmlToText(html);
        const htmlContent = html || "";

        const alternativeBoundary = `alternative_${Date.now()}`;
        const relatedBoundary = `related_${Date.now()}`;

        const hasInlineLogo = htmlContent.includes("cid:gaanaverse-logo");

        const logoPath = path.join(__dirname, "../assets/icon.png");

        let logo;

        if (hasInlineLogo) {
            try {
                logo = await fs.readFile(logoPath);
            } catch {
                throw new Error("Inline email logo could not be loaded");
            }
        }

        const alternativeParts = [
            `--${alternativeBoundary}`,
            "Content-Type: text/plain; charset=UTF-8",
            "Content-Transfer-Encoding: base64",
            "",
            encodeBody(plainText),
            "",
            `--${alternativeBoundary}`,
            "Content-Type: text/html; charset=UTF-8",
            "Content-Transfer-Encoding: base64",
            "",
            encodeBody(htmlContent),
            "",
            `--${alternativeBoundary}--`
        ].join("\r\n");

        const messageParts = [
            `From: GaanaVerse <${sender}>`,
            `To: ${recipient}`,
            `Subject: ${encodeHeader(emailSubject)}`,
            "MIME-Version: 1.0"
        ];

        if (logo) {
            messageParts.push(
                `Content-Type: multipart/related; boundary="${relatedBoundary}"`,
                "",
                `--${relatedBoundary}`,
                `Content-Type: multipart/alternative; boundary="${alternativeBoundary}"`,
                "",
                alternativeParts,
                `--${relatedBoundary}`,
                "Content-Type: image/png; name=\"gaanaverse-logo.png\"",
                "Content-Transfer-Encoding: base64",
                "Content-ID: <gaanaverse-logo>",
                "Content-Disposition: inline; filename=\"gaanaverse-logo.png\"",
                "",
                encodeBody(logo.toString("base64")),
                "",
                `--${relatedBoundary}--`
            );
        } else {
            messageParts.push(
                `Content-Type: multipart/alternative; boundary="${alternativeBoundary}"`,
                "",
                alternativeParts
            );
        }

        const rawMessage = Buffer
            .from(messageParts.join("\r\n"))
            .toString("base64url");

        const response = await gmail.users.messages.send({
            userId: "me",
            requestBody: {
                raw: rawMessage
            }
        });

        console.log("Email sent successfully:", response.data.id);

        return response.data;

    } catch (error) {
        console.error("Email sending failed:", error.message);
        throw error;
    }
};

module.exports = { sendEmail }
