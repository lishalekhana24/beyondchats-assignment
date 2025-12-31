const mongoose = require("mongoose");
const ArticleSchema = new mongoose.Schema({
    title: String,
    url: String,
    content: String,
    updatedContent: String,
    references: [String]
});
module.exports = mongoose.model("Article", ArticleSchema);
