const path = require("path");
const CopyWebpackPlugin = require("copy-webpack-plugin");

module.exports = {
  mode: "development",
 // devtool: 'cheap-module-source-map',
  entry: {
    contentScript: "./src/content_script.js",
    backgroundScript: "./src/background_script.js",
    panel: "./src/panel.js",
    panelApp: "./src/panel-app.js",
  },
  plugins: [
    new CopyWebpackPlugin({
      patterns: [
        { from: path.resolve(__dirname, "src/panel.html") },
        { from: path.resolve(__dirname, "src/main.html") },
        { from: path.resolve(__dirname, "src/panel-base.css") },
        {
          from: path.resolve(__dirname, "src/inject"),
          to: path.resolve(__dirname, "build/inject"),
        },
      ],
    }),
  ],
  output: {
    filename: "[name].js",
    path: path.resolve(__dirname, "build"),
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: "babel-loader",
        },
      },
      {
        test: /\.css$/,
        use: ["style-loader", "css-loader"],
      },
    ],
  },
};
