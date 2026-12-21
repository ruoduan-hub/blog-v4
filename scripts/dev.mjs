/**
 * Local dev runner: invokes contentlayer2 and Next.js CLI entrypoints directly via `process.execPath`
 * (avoiding slow `npx` spawns / ~/.npmrc warnings) and scopes `--no-deprecation` strictly to contentlayer2.
 */
import { spawn, spawnSync } from 'node:child_process'
import path from 'node:path'

const cwd = process.cwd()
const contentlayerCli = path.join(cwd, 'node_modules', 'contentlayer2', 'bin', 'cli.cjs')
const nextCli = path.join(cwd, 'node_modules', 'next', 'dist', 'bin', 'next')

const baseEnv = { ...process.env, INIT_CWD: cwd }
const contentlayerNodeOptions = [process.env.NODE_OPTIONS, '--no-deprecation']
  .filter(Boolean)
  .join(' ')
const contentlayerEnv = { ...baseEnv, NODE_OPTIONS: contentlayerNodeOptions }

const initialBuild = spawnSync(process.execPath, ['--no-deprecation', contentlayerCli, 'build'], {
  stdio: 'inherit',
  env: contentlayerEnv,
})

if (initialBuild.status !== 0) {
  process.exit(initialBuild.status ?? 1)
}

const contentlayerProc = spawn(process.execPath, ['--no-deprecation', contentlayerCli, 'dev'], {
  stdio: 'inherit',
  env: contentlayerEnv,
})

const nextProc = spawn(process.execPath, [nextCli, 'dev', ...process.argv.slice(2)], {
  stdio: 'inherit',
  env: baseEnv,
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
