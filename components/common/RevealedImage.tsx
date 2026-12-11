'use client'

import { css, cx } from '@/styled-system/css'
import { useInView } from 'framer-motion'
import { useCallback, useEffect, useRef, useState, type ComponentPropsWithoutRef } from 'react'

export type ImageReveal = 'load' | 'scroll'

type Props = ComponentPropsWithoutRef<'img'> & { reveal?: ImageReveal }

// Rendered through SanityImage's `as` prop, after it computes the native image URLs.
export default function RevealedImage({ reveal = 'load', alt = '', className, style, onLoad, onError, ...props }: Props) {
    const ref = useRef<HTMLImageElement>(null)
    const [ready, setReady] = useState(false)
    const inView = useInView(ref, { once: true })

    const markReady = useCallback(async (image: HTMLImageElement) => {
        const source = image.currentSrc
        try {
            await image.decode()
        } catch {
            // Failed downloads and browsers without decode must not stay hidden.
        }
        if (ref.current === image && image.currentSrc === source) setReady(true)
    }, [])

    useEffect(() => {
        const image = ref.current
        // A cached image may have completed before React attached its load handler.
        if (image?.complete) void markReady(image)
    }, [markReady])

    return (
        // SanityImage supplies its optimized CDN src/srcSet through the `as` adapter.
        // eslint-disable-next-line @next/next/no-img-element
        <img
            {...props}
            alt={alt}
            ref={ref}
            className={cx(
                className,
                css({
                    transition: 'opacity 300ms cubic-bezier(0.23, 1, 0.32, 1)',
                    '@media (prefers-reduced-motion: reduce)': { transition: 'none' }
                })
            )}
            style={{ ...style, opacity: ready && (reveal === 'load' || inView) ? 1 : 0 }}
            onLoad={(event) => {
                void markReady(event.currentTarget)
                onLoad?.(event)
            }}
            onError={(event) => {
                setReady(true)
                onError?.(event)
            }}
        />
    )
}
