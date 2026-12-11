import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTypescript from 'eslint-config-next/typescript'
import prettier from 'eslint-config-prettier/flat'

export default defineConfig([
    ...nextVitals,
    ...nextTypescript,
    prettier,
    {
        files: ['**/*.{js,jsx,ts,tsx}'],
        rules: {
            'react-hooks/rules-of-hooks': 'error',
            'react-hooks/exhaustive-deps': 'warn'
        }
    },
    globalIgnores(['.next/**', 'styled-system/**', 'dist/**', 'sam-keogh/**', 'sanity/studio-theme.mjs'])
])
