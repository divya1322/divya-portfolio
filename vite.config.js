import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// For a GitHub project repository, set VITE_BASE to "/repository-name/" in the workflow.
export default defineConfig({ plugins: [react()], base: process.env.VITE_BASE || '/' })
