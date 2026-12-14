import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],
    // نسبي عشان المشروع يشتغل من أي مسار (جذر دومين أو فولدر زي GitHub Pages)
    base: './',
});
