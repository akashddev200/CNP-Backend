const News = require("../models/News");

exports.createNews = async (req, res) => {
  const news = new News({
    ...req.body,
    image: req.file ? req.file.filename : "",
  });
  await news.save();
  res.json(news);
};

exports.getAllNews = async (req, res) => {
  const news = await News.find().sort({ date: -1 });
  res.json(news);
};

exports.deleteNews = async (req, res) => {
  await News.findByIdAndDelete(req.params.id);
  res.json({ message: "News deleted" });
};
