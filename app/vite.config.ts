import inertia from '@inertiajs/vite';
import tailwindcss from '@tailwindcss/vite';
import { wgslVitePlugin } from '@vgpu/wgsl/loader-vite';
import react from '@vitejs/plugin-react';
import laravel from 'laravel-vite-plugin';
import { defineConfig, lazyPlugins } from 'vite-plus';

export default defineConfig({
    lint: {
        ignorePatterns: ['public/**', 'bootstrap/ssr/**', 'storage/**', 'target/**'],
        options: { denyWarnings: true, typeAware: true, typeCheck: true },
    },
    fmt: {
        printWidth: 120,
        tabWidth: 4,
        singleQuote: true,
        ignorePatterns: ['**/*.md', 'resources/views/**'],
    },
    plugins: lazyPlugins(() => [
        laravel({
            input: 'resources/js/app.tsx',
            refresh: ['resources/views/**'],
            // The Rust server uses HTTP by default.
            detectTls: false,
        }),
        inertia(),
        react(),
        tailwindcss(),
        wgslVitePlugin(),
    ]),
    server: {
        // Docker: VITE_HOST=0.0.0.0 để trình duyệt trên máy host truy cập được Vite trong container
        host: process.env.VITE_HOST ?? 'localhost',
        port: Number(process.env.VITE_PORT ?? 5173),
        strictPort: true,
        origin: process.env.VITE_ORIGIN,
        // App chạy ở cổng khác Vite (8000 qua nginx) -> cho phép CORS từ mọi cổng localhost
        cors: { origin: /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/ },
        hmr: process.env.VITE_ORIGIN ? { host: new URL(process.env.VITE_ORIGIN).hostname } : undefined,
        // The app writes to storage/ and Cargo to target/: neither is a change to the frontend.
        // Bind mount từ Windows không phát sự kiện file -> bật polling qua CHOKIDAR_USEPOLLING=true
        watch: {
            ignored: ['**/storage/**', '**/target/**'],
            usePolling: process.env.CHOKIDAR_USEPOLLING === 'true',
            interval: 500,
        },
    },
});
