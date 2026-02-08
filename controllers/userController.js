const User = require("../models/User");
const Photo = require("../models/Photo");

const getProfile = async (req, res) => {
  const worksCount = await Photo.countDocuments({ user: req.user._id });

  res.json({
    ...req.user.toObject(),
    worksCount
  });
};

const updateProfile = async (req, res) => {
  const user = await User.findById(req.user._id);
  if (!user) return res.status(404).json({ message: "User not found" });

  if (typeof req.body.username === "string")
    user.username = req.body.username.trim();

  if (typeof req.body.bio === "string")
    user.bio = req.body.bio.trim();

  if (typeof req.body.avatarUrl === "string")
    user.avatarUrl = req.body.avatarUrl.trim();

  await user.save();

  res.json(user);
};

module.exports = { getProfile, updateProfile };
