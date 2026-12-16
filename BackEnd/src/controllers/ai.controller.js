const aiService = require("../services/ai.service");

function createReviewHandler(generateReview = aiService) {
    return async (req, res) => {
        const code = req.body?.code;
        if (typeof code !== "string" || !code.trim() || code.length > 50000) {
            return res.status(400).send("Code must contain between 1 and 50000 characters.");
        }
        try {
            const response = await generateReview(code);
            if (typeof response !== "string" || !response.trim()) {
                return res.status(502).send("The AI service returned no review.");
            }
            return res.status(200).send(response);
        } catch (error) {
            if (error.code === "AI_NOT_CONFIGURED") {
                return res.status(503).send("The AI service is not configured.");
            }
            return res.status(502).send("The AI service is temporarily unavailable.");
        }
    };
}

module.exports = { createReviewHandler, getReview: createReviewHandler() };
