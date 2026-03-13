/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://dentistssydney.com.au",
  generateRobotsTxt: true,
  outDir: "./out",
  robotsTxtOptions: {
    policies: [{ userAgent: "*", allow: "/" }],
  },
};
