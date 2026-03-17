module.exports = {
    entry: './src/index.tsx',
    resolve: {
    extensions: ['.ts', '.tsx', '.js', '.jsx']
    },
    module: {
    rules: [
        {
        test: /\.(ts|tsx|js|jsx)$/,
        exclude: /node_modules/,
        use: {
            loader: 'babel-loader',
            options: {
            presets: [
                '@babel/preset-env',
                '@babel/preset-react',
                '@babel/preset-typescript'
            ]
            }
        }
        }
    ]
    }
};