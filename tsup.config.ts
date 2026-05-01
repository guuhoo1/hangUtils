import { defineConfig } from 'tsup'

export default defineConfig({
  entry: [
    'src/index.ts',
    'src/array/index.ts',
    'src/string/index.ts',
    'src/number/index.ts',
    'src/object/index.ts',
    'src/function/index.ts',
    'src/browser/index.ts',
    'src/async/index.ts',
    'src/url/index.ts',
    'src/debug/index.ts'
  ],
  format: ['esm', 'cjs'],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  treeshake: true,
  outDir: 'dist'
})
