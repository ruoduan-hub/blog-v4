import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

test('search controller keeps heavy search dialog code out of the initial layout chunk', async () => {
  const controller = await readFile('components/search/SearchDialogController.tsx', 'utf8')

  assert.match(controller, /dynamic\(\s*\(\)\s*=>\s*import\('\.\/SearchDialog'\)/)
  assert.doesNotMatch(
    controller,
    /@base-ui\/react|components\/ui\/dialog|filterSearchDocuments|useRouter/
  )
})

test('full search dialog owns search filtering and dialog dependencies', async () => {
  const dialog = await readFile('components/search/SearchDialog.tsx', 'utf8')

  assert.match(dialog, /filterSearchDocuments/)
  assert.match(dialog, /@\/components\/ui\/dialog/)
  assert.match(dialog, /useRouter/)
})

test('home hero and post feed render without client component hydration', async () => {
  const hero = await readFile('components/home/LabHero.tsx', 'utf8')
  const feed = await readFile('components/home/PostFeed.tsx', 'utf8')

  assert.doesNotMatch(hero, /^'use client'/)
  assert.doesNotMatch(feed, /^'use client'/)
  assert.doesNotMatch(feed, /useEffect|IntersectionObserver|useRef/)
})

test('ThemeSwitch and MobileNav do not import @headlessui/react', async () => {
  const themeSwitch = await readFile('components/ThemeSwitch.tsx', 'utf8')
  const mobileNav = await readFile('components/MobileNav.tsx', 'utf8')

  assert.doesNotMatch(themeSwitch, /@headlessui\/react/)
  assert.doesNotMatch(mobileNav, /@headlessui\/react/)
})

test('ListLayoutWithTags renders as a Server Component', async () => {
  const listLayout = await readFile('layouts/ListLayoutWithTags.tsx', 'utf8')

  assert.doesNotMatch(listLayout, /^['"]use client['"]/m)
})

test('LabHero does not gate above-the-fold LCP behind animate-hero-reveal or opacity-0', async () => {
  const hero = await readFile('components/home/LabHero.tsx', 'utf8')

  assert.doesNotMatch(hero, /animate-hero-reveal|opacity-0/)
})

test('HorizonCommandDial uses lightweight motion/react-m and avoids full motion bundle or domMax', async () => {
  const dial = await readFile('components/motion/HorizonCommandDial.tsx', 'utf8')
  const island = await readFile('components/motion/MotionIsland.tsx', 'utf8')

  assert.match(dial, /from 'motion\/react-m'/)
  assert.doesNotMatch(dial, /import\s*\{[^}]*\bmotion\b[^}]*\}\s*from\s*['"]motion\/react['"]/)
  assert.doesNotMatch(dial, /\bdomMax\b/)
  assert.match(island, /LazyMotion/)
  assert.match(island, /import\(['"]@\/lib\/motion-features['"]\)/)
})

test('PostFeed avoids hover padding shifts that cause layout jitter', async () => {
  const feed = await readFile('components/home/PostFeed.tsx', 'utf8')

  assert.doesNotMatch(feed, /hover:pl-|group-hover:pl-/)
})
