const HtmlWebpackPlugin = require('html-webpack-plugin');
const path = require('path');

module.exports = {
    // 1. Entry Where webpack starts building the dependency graph
    entry: './src/index.js',

    // 2. Output: where webpack places the final bundled file
    output: {
        filename: 'bundle.js',
        path: path.resolve(__dirname, 'dist'), // Absolute path to the dist dir
        clean: true,    // Clean the dist folder
    },

    // 3. LOADERS (crucial part for processing files)
    module: {
        rules: [
            {
                // test for js or jsx files
                test: /\.js$/,
                exclude: /node_modules/,
                use: {
                    loader: 'babel-loader',
                },
            },
        ],
    },

    devServer: {
        static: './dist',
        hot: true,
        open: true,
    },

    // 5. Plugins (generate html plugin here)
    plugins: [
        new HtmlWebpackPlugin({
            template: path.resolve(__dirname, "src/index.html"),
            filename: 'index.html',
        }),
    ],

    mode: 'development'
}