/// <reference types="vitest" />

import { defineConfig } from 'vite';
import analog from '@analogjs/platform';
import UnoCSS from '@unocss/vite';
import { resolve } from 'node:path';

// https://vitejs.dev/config/
export default defineConfig(() => ({
  build: {
    target: ['es2020'],
  },
  resolve: {
    mainFields: ['module'],
    alias: [
      // Consume the kernel from its built dist (emitted under its own, less-strict
      // tsconfig) to avoid re-typechecking it under the app's strict flags. Exact +
      // subpath entries so `@valoric/kernel/ir` resolves to `dist/ir.js`, not
      // `dist/index.js/ir`.
      {
        find: /^@valoric\/kernel$/,
        replacement: resolve(__dirname, 'packages/kernel/dist/index.js'),
      },
      {
        find: /^@valoric\/kernel\/(.*)$/,
        replacement: resolve(__dirname, 'packages/kernel/dist/$1'),
      },
      {
        find: '@valoric/ssg',
        replacement: resolve(__dirname, 'packages/ssg/src/index.ts'),
      },
      {
        find: '@valoric/storage',
        replacement: resolve(__dirname, 'packages/storage/src/index.ts'),
      },
      {
        find: '@valoric/layout',
        replacement: resolve(__dirname, 'packages/layout/src/index.ts'),
      },
    ],
  },
  ssr: {
    noExternal: ['node:sqlite'],
  },
  plugins: [
    analog({
      nitro: {
        // Nitro bundles server routes with its own resolver, which does NOT
        // inherit the Vite alias above. Point it at the same targets so the
        // bare `@valoric/*` imports resolve and get inlined (they aren't
        // symlinked into root node_modules, so a bare import can't resolve).
        alias: {
          // Kernel is consumed from its built dist (the canonical form the main
          // app build uses). dist files use extensionless internal imports
          // ('./ir') that only a bundler resolves — so we pair the alias with
          // externals.inline below to force Nitro to bundle them (resolving
          // those imports) instead of loading them as raw Node modules.
          '@valoric/kernel': resolve(
            __dirname,
            'packages/kernel/dist/index.js',
          ),
          '@valoric/kernel/ir': resolve(
            __dirname,
            'packages/kernel/dist/ir.js',
          ),
          '@valoric/kernel/parser': resolve(
            __dirname,
            'packages/kernel/dist/parser.js',
          ),
          '@valoric/kernel/runtime': resolve(
            __dirname,
            'packages/kernel/dist/runtime.js',
          ),
          '@valoric/kernel/demos': resolve(
            __dirname,
            'packages/kernel/dist/demos.js',
          ),
          '@valoric/kernel/axiom': resolve(
            __dirname,
            'packages/kernel/dist/axiom.js',
          ),
          '@valoric/kernel/render': resolve(
            __dirname,
            'packages/kernel/dist/render.js',
          ),
          '@valoric/ssg': resolve(__dirname, 'packages/ssg/src/index.ts'),
          '@valoric/storage': resolve(
            __dirname,
            'packages/storage/src/index.ts',
          ),
          '@valoric/layout': resolve(__dirname, 'packages/layout/src/index.ts'),
        },
        externals: {
          inline: [/@valoric/],
        },
      },
    }),
    UnoCSS(),
  ],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['src/test-setup.ts'],
    include: ['**/*.spec.ts'],
    reporters: ['default'],
  },
}));
