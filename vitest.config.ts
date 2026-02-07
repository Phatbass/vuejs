import { mergeConfig, defineConfig } from 'vitest/config'
import viteConfig from './vite.config'

export default mergeConfig(
    viteConfig,
    defineConfig({
        test: {
            setupFiles: ['tests/globalSetup.ts'],
            environment: 'jsdom',
            coverage: {
                provider: 'v8',
                reporter: ['text', 'html'],
                include: ['src/**/*.{ts,vue}'],
                exclude: ['src/main.ts', '**/*.d.ts', '**/*.test.ts', '**/*.spec.ts'],
            },
        },
    }),
)