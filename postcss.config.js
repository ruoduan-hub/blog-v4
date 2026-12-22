module.exports = {
  plugins: {
    '@tailwindcss/postcss': {},
    [require.resolve('./postcss-katex-font-display.js')]: {},
  },
}
