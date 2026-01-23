const express = require("express");
const router = express.Router();
const multer = require("multer");
const { createNews, getAllNews, deleteNews } = require("../controllers/newsController");

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "_" + file.originalname);
  },
});
const upload = multer({ storage });

router.post("/", upload.single("image"), createNews);
router.get("/", getAllNews);
router.delete("/:id", deleteNews);

module.exports = router;
