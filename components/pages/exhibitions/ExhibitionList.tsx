'use client'

import type { ReactNode } from 'react'
import { useExhibitionStore } from '../../../app/(website)/store'

export default function ExhibitionList({ children, className }: { children: ReactNode; className: string }) {
    const setSelectedExhibition = useExhibitionStore((state) => state.setSelectedExhibition)

    return (
        <section className={className} onMouseLeave={() => setSelectedExhibition(null)}>
            {children}
        </section>
    )
}
