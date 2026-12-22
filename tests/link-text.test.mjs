import assert from 'node:assert/strict'
import test from 'node:test'
import { formatBareUrlLabel } from '../lib/content/link-text.ts'

test('formatBareUrlLabel converts DOI, arXiv, GitHub, and bare web URLs into descriptive labels', () => {
  assert.equal(formatBareUrlLabel('https://doi.org/10.1038/323533a0'), 'DOI: 10.1038/323533a0')
  assert.equal(formatBareUrlLabel('https://arxiv.org/abs/1412.6980'), 'arXiv:1412.6980')
  assert.equal(formatBareUrlLabel('https://arxiv.org/pdf/1711.05101.pdf'), 'arXiv:1711.05101')
  assert.equal(
    formatBareUrlLabel('https://github.com/ruoduan-hub/blog-v4'),
    'GitHub: ruoduan-hub/blog-v4'
  )
  assert.equal(
    formatBareUrlLabel('http://jmlr.org/papers/v15/srivastava14a.html'),
    'jmlr.org/papers/v15/srivastava14a.html'
  )
  assert.equal(
    formatBareUrlLabel('https://www.pytorch.org/docs/stable/nn.html/'),
    'pytorch.org/docs/stable/nn.html'
  )
})

test('formatBareUrlLabel preserves non-URL text unchanged', () => {
  assert.equal(formatBareUrlLabel('PyTorch Documentation'), 'PyTorch Documentation')
})
