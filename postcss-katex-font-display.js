const postcssKatexFontDisplay = () => ({
  postcssPlugin: 'postcss-katex-font-display',
  AtRule: {
    'font-face'(atRule) {
      let hasFontDisplay = false
      atRule.walkDecls('font-display', () => {
        hasFontDisplay = true
      })
      if (!hasFontDisplay) {
        atRule.append({ prop: 'font-display', value: 'swap' })
      }
    },
  },
})

postcssKatexFontDisplay.postcss = true

module.exports = postcssKatexFontDisplay
