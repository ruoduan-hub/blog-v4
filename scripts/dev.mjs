import { spawn, spawnSync } from 'node:child_process'

const isWindows = process.platform === 'win32'
const binExt = isWindows ? '.cmd' : ''

const initialBuild = spawnSync(`npx${binExt}`, ['contentlayer2', 'build'], {
  stdio: 'inherit',
  env: { ...process.env, INIT_CWD: process.cwd() },
})

if (initialBuild.status !== 0) {
  process.exit(initialBuild.status ?? 1)
}

const contentlayerProc = spawn(`npx${binExt}`, ['contentlayer2', 'dev'], {
  stdio: 'inherit',
  env: { ...process.env, INIT_CWD: process.cwd() },
})

const nextProc = spawn(`npx${binExt}`, ['next', 'dev', ...process.argv.slice(2)], {
  stdio: 'inherit',
  env: { ...process.env, INIT_CWD: process.cwd() },
})

const shutdown = (signal) => {
  contentlayerProc.kill(signal)
  nextProc.kill(signal)
}

process.on('SIGINT', () => shutdown('SIGINT'))
process.on('SIGTERM', () => shutdown('SIGTERM'))

nextProc.on('exit', (code) => {
  contentlayerProc.kill('SIGTERM')
  process.exit(code ?? 0)
})
