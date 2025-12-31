const axios = require("axios");
const cheerio = require("cheerio");
const Article = require("./articleModel");
async function scrape() {
    const { data } = await axios.get("https://beyondchats.com/blogs/?page=999");
    const $ = cheerio.load(data);
    const articles = [];
    $("a.blog-card").each((i, el) => {
        if (i < 5) {
            articles.push({
                title: $(el).find(".title").text().trim(),
                url: "https://beyondchats.com" + $(el).attr("href"),
            });
        }
    });
    for (let art of articles) {
        const page = await axios.get(art.url);
        const $$ = cheerio.load(page.data);
        art.content = $$(".blog-content").text().trim();
        await Article.create(art);
    }
    console.log("Scraped & stored 5 articles.");
}
scrape();
