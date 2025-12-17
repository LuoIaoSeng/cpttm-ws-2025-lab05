// vite.config.js
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

export default defineConfig({
    build: {
        rollupOptions: {
            input: {
                index: resolve(__dirname, 'index.html'),
                lab05_1: resolve(__dirname, 'lab05_1/index.html'),
                lab05_2: resolve(__dirname, 'lab05_2/index.html'),
                lab05_3: resolve(__dirname, 'lab05_3/index.html'),
                lab05_4: resolve(__dirname, 'lab05_4/index.html'),
            },
        },
    },
})
