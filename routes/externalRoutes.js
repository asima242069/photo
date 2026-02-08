const express = require("express");
const router = express.Router();

router.get("/unsplash", async (req, res, next) => {
  try {
    const q = (req.query.q || "").trim();
    if (!q) return res.status(400).json({ message: "q is required" });

    const url = new URL("https://api.unsplash.com/search/photos");
    url.searchParams.set("query", q);
    url.searchParams.set("per_page", "12");

    const r = await fetch(url, {
      headers: {
        Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}`,
        "Accept-Version": "v1",
      },
    });

    const data = await r.json();
    if (!r.ok) return res.status(r.status).json(data);

    res.json({
      query: q,
      results: (data.results || []).map((p) => ({
        id: p.id,
        thumb: p.urls?.small,
        full: p.urls?.regular,
        alt: p.alt_description || p.description || "unsplash photo",
        authorName: p.user?.name,
        authorLink: p.user?.links?.html,
        photoLink: p.links?.html,
      })),
    });
  } catch (e) {
    next(e);
  }
});

module.exports = router;
