const { getGithubStats } =
require("../lib/github");

const { generateSVG } =
require("../lib/svg");

module.exports = async (req, res) => {
  try {

    const username =
      req.query.username;

    if (!username) {
      return res
        .status(400)
        .send("Missing username");
    }

    const stats =
      await getGithubStats(username);

    const svg = generateSVG({
      username,
      ...stats
    });

    res.setHeader(
      "Content-Type",
      "image/svg+xml"
    );

    res.setHeader(
      "Cache-Control",
      "s-maxage=3600"
    );

    return res.send(svg);

  } catch (err) {
    console.error(err);

    return res
      .status(500)
      .send("Failed");
  }
};