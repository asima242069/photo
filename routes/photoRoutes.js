const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");

const {
  createPhoto,
  getMyPhotos,
  getPublicPhotos,
  getPhotoById,
  updatePhoto,
  deletePhoto
} = require("../controllers/photoController");

router.get("/public", getPublicPhotos);

router.post("/", protect, createPhoto);
router.get("/mine", protect, getMyPhotos);

router.get("/:id", protect, getPhotoById);
router.put("/:id", protect, updatePhoto);
router.delete("/:id", protect, deletePhoto);

module.exports = router;
