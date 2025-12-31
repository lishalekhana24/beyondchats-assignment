const router = require("express").Router();
const Article = require("./articleModel");
router.post("/", async (req, res) => {res.json(await Article.create(req.body));});
router.get("/", async (req, res) => {res.json(await Article.find());});
router.get("/:id", async (req, res) => {res.json(await Article.findById(req.params.id));});
router.put("/:id", async (req, res) => {res.json(await Article.findByIdAndUpdate(req.params.id, req.body, { new: true }));});
router.delete("/:id", async (req, res) => {res.json(await Article.findByIdAndDelete(req.params.id));});
module.exports = router;
