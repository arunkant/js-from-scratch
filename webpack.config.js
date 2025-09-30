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
                test: /\.(js|jsx)$/,
                exclude: /node_modules/,
                use: {
                    loader: 'babel-loader',
                },
            },
            // -- CSS RULE
            {
                test: /\.css$/,
                // Loaders are applied from right to left?
                // css-loader turns css in JS
                // style-loader takes the js and injects it into the DOM
                use: ['style-loader', 'css-loader'],
            },
            // -- Assets rules (for images/fonts etc) --
            {
                test: /\.(png|svg|jpg|jpeg|gif)$/i,
                type: 'asset/resource', // use webpack built-in asset module
            },
        ],
    },

    // Resolve allow to import file without specifying extension
    resolve: {
        extensions: ['.js', '.jsx'],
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