const path = require("path");

module.exports = {
    mode: "production", // automatically sets NODE_ENV

    entry: {
        main: "./src/index.js",
    },

    output: {
        path: path.resolve(__dirname, "static/frontend_r"),
        filename: "[name].js",
        clean: true, // clears old builds
        publicPath: "auto",
    },

    module: {
        rules: [
            {
                test: /\.js$/,
                exclude: /node_modules/,
                use: "babel-loader",
            },
        ],
    },

    resolve: {
        extensions: [".js"],
    },

    optimization: {
        minimize: true,
        splitChunks: {
            chunks: "all",
        },
    },

    stats: "minimal",
};
