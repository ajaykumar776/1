const path = require("path")

module.exports = function override(config) {
	config.resolve.alias = {
		...config.resolve.alias,
		"@feature": path.resolve(__dirname, "src/features"),
	}
	return config
}

