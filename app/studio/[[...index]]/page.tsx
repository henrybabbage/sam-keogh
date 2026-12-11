import Studio from './Studio'
import { Suspense } from 'react'
import type { Metadata } from 'next'

export const dynamic = 'force-static'

export const metadata: Metadata = {
	title: 'Sam Keogh Studio',
	description: 'Sam Keogh Sanity Studio'
}

export default function StudioPage() {
	return <Suspense fallback={null}><Studio /></Suspense>
}
