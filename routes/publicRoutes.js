const express = require("express");
const router = express.Router();
const Photo = require("../models/Photo");

router.get("/photos", async (req, res, next) => {
  try {
    const photos = await Photo.find({ isPublic: true }).sort({ createdAt: -1 });

    res.json(photos);
  } catch (e) {
    next(e);
  }
});

module.exports = router;
