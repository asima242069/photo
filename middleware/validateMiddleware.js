const validateRegister = (req, res, next) => {
  const username = String(req.body.username || "").trim();
  const email = String(req.body.email || "").trim().toLowerCase();
  const password = String(req.body.password || "");

  if (!username) return res.status(400).json({ message: "username is required" });

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailOk) return res.status(400).json({ message: "invalid email" });

  if (password.length < 6) return res.status(400).json({ message: "password must be at least 6 chars" });

  req.body.username = username;
  req.body.email = email;

  next();
};

const validateLogin = (req, res, next) => {
  const email = String(req.body.email || "").trim().toLowerCase();
  const password = String(req.body.password || "");

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailOk) return res.status(400).json({ message: "invalid email" });

  if (!password) return res.status(400).json({ message: "password is required" });

  req.body.email = email;
  next();
};

module.exports = { validateRegister, validateLogin };
