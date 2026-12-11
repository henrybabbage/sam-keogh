import { css } from '@/styled-system/css'
import { DynamicImage } from './DynamicImage'
import { ImageBoxProps } from './NextImage'

export type ZoomModalProps = {
    ratio: number
    open: boolean
    setOpen: (open: boolean) => void
    preview?: string
}

export default function ZoomImage({
    image,
    alt = '',
    sizes = '100vw',
    priority = true,
    mode = 'contain',
    setOpen,
    preview
}: ImageBoxProps & ZoomModalProps) {
    return (
        <div
            onClick={() => setOpen(false)}
            style={{ width: '100%' }}
            className={css({
                position: 'relative',
                overflowY: 'auto'
            })}
        >
            <DynamicImage
                image={image}
                alt={alt}
                sizes={sizes}
                fill={false}
                priority={priority}
                mode={mode}
                position="top"
                preview={preview}
                style={{ display: 'block', width: '100%', height: 'auto' }}
            />
        </div>
    )
}
