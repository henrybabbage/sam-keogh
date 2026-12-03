import { css } from '@/styled-system/css'
import { DynamicImage } from './DynamicImage'
import { ImageBoxProps } from './NextImage'

export type ZoomModalProps = {
    ratio: number
    open: boolean
    setOpen: (open: boolean) => void
}

export default function ZoomImage({
    image,
    alt = '',
    sizes = '100vw',
    priority = true,
    fill = true,
    mode = 'contain',
    setOpen,
    ratio
}: ImageBoxProps & ZoomModalProps) {
    return (
        <div
            onClick={() => setOpen(false)}
            style={{ width: '100vw', height: `calc(100vw * ${ratio})` }}
            className={css({
                position: 'relative',
                overflowY: 'auto'
            })}
        >
            <DynamicImage
                image={image}
                alt={alt}
                sizes={sizes}
                fill={fill}
                priority={priority}
                mode={mode}
                position="top"
            />
        </div>
    )
}
