import {defineConfig} from 'vite'
import vue from '@vitejs/plugin-vue'
import AutoImport from 'unplugin-auto-import/vite'
import path from 'node:path'

// https://vite.dev/config/
export default defineConfig({
    plugins: [vue(), AutoImport({
        include: [
            /\.[tj]sx?$/, // .ts, .tsx, .js, .jsx
            /\.vue$/,
            /\.vue\?vue/, // .vue
            /\.vue\.[tj]sx?\?vue/, // .vue (vue-loader with experimentalInlineMatchResource enabled)
            /\.md$/, // .md
        ],
        imports: [
            'vue',
            'vue-router',
            'pinia'
        ]
    })],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
        },
    }
})
