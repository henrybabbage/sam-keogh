import { SanityImage } from 'sanity-image'
import type { CSSProperties } from 'react'

export type SanityImageValue = {
    id?: string
    alt?: string
    asset?: { _ref?: string; _id?: string }
    crop?: { top: number; bottom: number; left: number; right: number }
    hotspot?: { x: number; y: number }
}

function getImageId(image?: SanityImageValue | null) {
    return image?.id || image?.asset?._ref || image?.asset?._id
}

type PictureSourceProps = {
    image?: SanityImageValue | null
    media: string
    width?: number
    height?: number
    sizes?: string
    mode?: 'contain' | 'cover'
}

export function DynamicPictureSource({ image, media, width = 2400, height, sizes = '100vw', mode = 'contain' }: PictureSourceProps) {
    const id = getImageId(image)
    if (!id) return null

    return (
        <SanityImage
            as="source"
            media={media}
            projectId={process.env.NEXT_PUBLIC_SANITY_PROJECT_ID}
            dataset={process.env.NEXT_PUBLIC_SANITY_DATASET}
            id={id}
            width={width}
            height={height || undefined}
            mode={height ? mode : 'contain'}
            crop={image?.crop}
            hotspot={image?.hotspot}
            sizes={sizes}
        />
    )
}

type Props = {
    image?: SanityImageValue | null
    alt?: string
    width?: number
    height?: number
    sizes?: string
    priority?: boolean
    fill?: boolean
    mode?: 'contain' | 'cover'
    position?: 'top' | 'center' | 'bottom'
    className?: string
    style?: CSSProperties
}

export function DynamicImage({ image, alt, width = 2400, height, sizes = '100vw', priority = false, fill = false, mode = 'contain', position = 'center', className, style }: Props) {
    const id = getImageId(image)
    if (!id) return null

    return (
        <SanityImage
            projectId={process.env.NEXT_PUBLIC_SANITY_PROJECT_ID}
            dataset={process.env.NEXT_PUBLIC_SANITY_DATASET}
            id={id}
            alt={alt ?? image?.alt ?? ''}
            width={width || 2400}
            height={height || undefined}
            mode={height ? mode : 'contain'}
            crop={image?.crop}
            hotspot={image?.hotspot}
            sizes={sizes}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
            className={className}
            style={{ ...(fill ? { position: 'absolute', inset: 0, width: '100%', height: '100%' } : {}), ...(!className ? { objectFit: mode, objectPosition: position } : {}), ...style }}
        />
    )
}
