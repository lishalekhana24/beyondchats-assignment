const axios = require("axios");
const cheerio = require("cheerio");
async function googleSearch(query) {
    const url = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
    const { data } = await axios.get(url, { headers: { "User-Agent": "Mozilla/5.0" }});
    const $ = cheerio.load(data);
    const links = [];
    $("a").each((i, el) => {
        const href = $(el).attr("href");
        if (href && href.includes("http") && links.length < 2) {
            links.push(href.replace("/url?q=", "").split("&")[0]);
        }
    });
    return links;
}
async function scrapeContent(url) {
    try {
        const { data } = await axios.get(url);
        const $ = cheerio.load(data);
        return $("p").text().trim();
    } catch { return ""; }
}
async function run() {
    const { data: articles } = await axios.get("http://localhost:5000/api/articles");
    for (let article of articles) {
        const refs = await googleSearch(article.title);
        const contents = [];
        for (let link of refs) contents.push(await scrapeContent(link));
        const updated = `Improved article based on references.\n\n${article.content}\n\n---\nReferences:\n${refs.join("\n")}`;
        await axios.put(`http://localhost:5000/api/articles/${article._id}`, {
            updatedContent: updated,
            references: refs
        });
    }
    console.log("Updated all articles.");
}
run();
