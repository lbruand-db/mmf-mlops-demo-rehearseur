import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// rehearseur builds its rrweb Replayer with fixed options and no canvas replay, so the
// AI/BI dashboard charts (drawn on <canvas>) would stay empty. This plugin adds
// UNSAFE_replayCanvas to those options at build time, without editing node_modules.
// It is "unsafe" only for untrusted recordings; this one is our own.
function rehearseurReplayCanvas() {
  const needle = 'showDebug: !1'
  return {
    name: 'rehearseur-replay-canvas',
    enforce: 'pre',
    transform(code, id) {
      if (!id.includes('rehearseur') || !code.includes(needle)) return null
      return code.replace(needle, `${needle},\n      UNSAFE_replayCanvas: !0`)
    },
  }
}

export default defineConfig({
  plugins: [rehearseurReplayCanvas(), react()],
  base: '/mmf-mlops-demo-rehearseur/',
  optimizeDeps: { exclude: ['rehearseur'] },
})
