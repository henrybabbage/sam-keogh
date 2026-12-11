'use client'

import { css } from '@/styled-system/css'
import type { ExhibitionProps } from '@/types'
import { useCallback, useEffect, useRef } from 'react'
import { useExhibitionStore } from '../../../app/(website)/store'

export type ListItemProps = {
    exhibition: ExhibitionProps
}

const HOVER_DELAY_MS = 75

export default function ExhibitionListItem(props: ListItemProps) {
    const { exhibition } = props

    const setSelectedExhibition = useExhibitionStore((state) => state.setSelectedExhibition)
    const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null)

    useEffect(
        () => () => {
            if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current)
        },
        []
    )

    const handleHover = useCallback(() => {
        hoverTimeoutRef.current = setTimeout(() => {
            setSelectedExhibition(exhibition._id)
        }, HOVER_DELAY_MS)
    }, [setSelectedExhibition, exhibition._id])

    const handleUnhover = useCallback(() => {
        if (hoverTimeoutRef.current) {
            clearTimeout(hoverTimeoutRef.current)
            hoverTimeoutRef.current = null
        }
    }, [])

    return (
        <li
            onMouseEnter={handleHover}
            onMouseLeave={handleUnhover}
            className={css({
                py: { base: '1', lg: '2' },
                '&:hover > h2': {
                    textDecorationLine: 'underline',
                    textUnderlineOffset: '4px',
                    textDecorationThickness: '2px',
                    color: 'hover'
                },
                '&:active > h2': { color: 'active' },
                '@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)': {
                    '& > h2': { transition: 'transform 200ms cubic-bezier(0.4, 0, 0.2, 1) 75ms' },
                    '&:hover > h2': { transform: 'translateX(20px)' }
                }
            })}
        >
            <h2
                className={css({
                    fontFamily: 'simula',
                    fontStyle: 'normal',
                    fontWeight: '400',
                    textTransform: 'uppercase',
                    fontSize: { base: 'sm', lg: 'lg' },
                    transform: 'translateX(0)'
                })}
            >
                {exhibition?.title}
            </h2>
        </li>
    )
}
