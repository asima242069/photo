const Photo = require("../models/Photo");

const createPhoto = async (req, res) => {
  const { title, imageUrl, category, isPublic } = req.body;

  if (!title || !imageUrl) {
    return res.status(400).json({ message: "title and imageUrl are required" });
  }

  const photo = await Photo.create({
    title: title.trim(),
    imageUrl: imageUrl.trim(),
    category: (category || "general").trim(),
    isPublic: typeof isPublic === "boolean" ? isPublic : true,
    user: req.user._id
  });

  res.status(201).json(photo);
};

const getMyPhotos = async (req, res) => {
  const photos = await Photo.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(photos);
};

const getPublicPhotos = async (req, res) => {
  const photos = await Photo.find({ isPublic: true })
    .populate("user", "username avatarUrl")
    .sort({ createdAt: -1 });

  res.json(photos);
};

const getPhotoById = async (req, res) => {
  const photo = await Photo.findById(req.params.id).populate("user", "username avatarUrl");
  if (!photo) return res.status(404).json({ message: "Photo not found" });
  res.json(photo);
};


const updatePhoto = async (req, res) => {
  const photo = await Photo.findById(req.params.id);
  if (!photo) return res.status(404).json({ message: "Photo not found" });

  if (String(photo.user) !== String(req.user._id)) {
    return res.status(403).json({ message: "Forbidden: not your photo" });
  }

  const { title, imageUrl, category, isPublic } = req.body;

  if (typeof title === "string") photo.title = title.trim();
  if (typeof imageUrl === "string") photo.imageUrl = imageUrl.trim();
  if (typeof category === "string") photo.category = category.trim();
  if (typeof isPublic === "boolean") photo.isPublic = isPublic;

  await photo.save();
  res.json(photo);
};

const deletePhoto = async (req, res) => {
  const photo = await Photo.findById(req.params.id);
  if (!photo) return res.status(404).json({ message: "Photo not found" });

  if (String(photo.user) !== String(req.user._id)) {
    return res.status(403).json({ message: "Forbidden: not your photo" });
  }

  await photo.deleteOne();
  res.json({ message: "Deleted" });
};

module.exports = {
  createPhoto,
  getMyPhotos,
  getPublicPhotos,
  getPhotoById,
  updatePhoto,
  deletePhoto
};
