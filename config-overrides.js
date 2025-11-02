const { override, addWebpackAlias } = require("customize-cra");
const path = require("path");

module.exports = override(
  addWebpackAlias({
    "@": path.resolve(__dirname, "src"),
    "@api": path.resolve(__dirname, "src/api"),
    "@components": path.resolve(__dirname, "src/components"),
    "@helper": path.resolve(__dirname, "src/helper"),
    "@store": path.resolve(__dirname, "src/store"),
    "@utilities": path.resolve(__dirname, "src/utilities"),
    "@assets": path.resolve(__dirname, "src/assets"),
    "@UI": path.resolve(__dirname, "src/components/UI"),
    "@Asset": path.resolve(__dirname, "src/components/Asset"),
    "@hooks": path.resolve(__dirname, "src/hooks"),
    // Add more aliases for other directories if needed
    // Example: '@utils': path.resolve(__dirname, 'src/utils'),
  })
);
