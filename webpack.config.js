const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const WebpackObfuscator = require('webpack-obfuscator');


module.exports = {
  entry: './src/index.js', 
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'dist'),
    clean: true
  },
  // target: 'electron-renderer',
  // resolve: {
  //   extensions: ['.js', '.jsx'],
  //   fallback: {
  //     "crypto": require.resolve("crypto-browserify"),
  //     "stream": require.resolve("stream-browserify"),
  //     "path": require.resolve("path-browserify"),
  //     "fs": false,
  //     "tls": false,
  //     "net": false,
  //     "util": require.resolve("util/"),
  //     "assert": require.resolve("assert/"),
  //     "zlib": require.resolve("browserify-zlib"),
  //     "vm": require.resolve("vm-browserify")
  //   }
  // },
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,            
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env', '@babel/preset-react']
          }
        }
      },
      {
        test: /\.(png|jpg|gif|svg)$/,
        use:['file-loader'],
      },
      {
          test: /\.css$/i,
          use: ["style-loader", "css-loader", "postcss-loader"],
      }
    ]
  },
  resolve: {
    extensions: ['.js', '.jsx']         
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './src/index.html',
      filename: 'index.html'
    }),
    new WebpackObfuscator({
      rotateStringArray: true
    }, [])
  ]
};
