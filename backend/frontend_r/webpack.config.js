const path = require("path");

module.exports = {
  mode: "development",

  entry: {
    main: "./src/index.js",
  },

  output: {
    path: path.resolve(__dirname, "static/frontend_r"),
    filename: "[name].js",
    clean: true,
  },

  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        type: "javascript/auto",   // 🔑 THIS IS THE KEY FIX
        use: {
          loader: "babel-loader",
        },
      },
    ],
  },

  resolve: {
    extensions: [".js"],
  },

  stats: "minimal",
};
