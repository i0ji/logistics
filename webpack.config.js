const path = require('path');
const { defineConfig } = require('webpack');

module.exports = defineConfig({
  context: path.resolve(__dirname, 'src'),
  entry: './index.html',
  output: {
    filename: 'bundle.[contenthash].js',
    htmlFilename: 'index.html',
    cssFilename: 'style.css',
    assetModuleFilename: 'assets/[name].[contenthash][ext]',
    path: path.resolve(__dirname, 'dist'),
    clean: true,
    copy: [{ from: 'img', to: 'img' }],
  },
  experiments: { html: true, css: true },
  module: {
    rules: [
      {
        test: /\.s[ac]ss$/i,
        use: ['sass-loader'],
        type: 'css/auto',
      },
    ],
  },
  devServer: {
    static: { directory: path.join(__dirname, 'src') },
    open: true,
    compress: true,
    port: 9000,
  },
});
