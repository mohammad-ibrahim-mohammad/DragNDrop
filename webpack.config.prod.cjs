const path = require("path");
const CleanPlugin = require("clean-webpack-plugin");
const CopyPlugin = require("copy-webpack-plugin");

module.exports = {
  mode: "production",
  entry: "./src/app.ts",
  output: {
    filename: "bundle.js",
    path: path.resolve(__dirname, "dist"),
  },
  devtool: "source-map",
  module: {
    rules: [
      {
        test: /\.ts$/,
        use: "ts-loader",
        exclude: /node_modules/,
      },
    ],
  },
  resolve: {
    extensions: [".ts", ".js"],
  },
  devServer: {
    static: {
      directory: path.join(__dirname, ""),
    },
  },
  plugins: [
    new CleanPlugin.CleanWebpackPlugin(),
    new CopyPlugin({
      patterns: [
        { from: "index.html", to: "index.html" },
        { from: "app.css", to: "app.css" },
      ],
    }),
  ],
};
