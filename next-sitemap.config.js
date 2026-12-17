/** @type {import('next-sitemap').IConfig} */
module.exports = {
	siteUrl: `https://${process.env.HOSTNAME || 'path-cc.io'}`,
	output: "export",
	// Match `trailingSlash: true` in next.config.mjs
	trailingSlash: true,
}
