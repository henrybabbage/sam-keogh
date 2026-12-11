import { SanityImage } from 'sanity-image'
import type { CSSProperties } from 'react'
import { dataset, projectId } from '@/sanity/env'
import RevealedImage, { type ImageReveal } from './RevealedImage'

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
            projectId={projectId}
            dataset={dataset}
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
    reveal?: ImageReveal
    style?: CSSProperties
    preview?: string
}

export function DynamicImage({
    image,
    alt,
    width = 2400,
    height,
    sizes = '100vw',
    priority = false,
    fill = false,
    mode = 'contain',
    position = 'center',
    className,
    style,
    reveal,
    preview
}: Props) {
    const id = getImageId(image)
    if (!id) return null

    return (
        <SanityImage
            key={JSON.stringify([id, image?.crop, image?.hotspot, width, height, mode, reveal])}
            {...(reveal ? { as: RevealedImage, reveal } : {})}
            projectId={projectId}
            dataset={dataset}
            id={id}
            alt={alt ?? image?.alt ?? ''}
            width={width || 2400}
            height={height || undefined}
            mode={height ? mode : 'contain'}
            crop={image?.crop}
            hotspot={image?.hotspot}
            sizes={sizes}
            preview={preview}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
            className={className}
            style={{
                ...(fill ? { position: 'absolute', inset: 0, width: '100%', height: '100%' } : {}),
                ...(!className ? { objectFit: mode, objectPosition: position } : {}),
                ...style
            }}
        />
    )
}
