import { css, cx } from '@/styled-system/css'
import { DynamicImage, type SanityImageValue } from './DynamicImage'

interface ImageBoxProps {
    image?: SanityImageValue
    alt?: string
    width?: number
    height?: number
    size?: string
    classesWrapper?: string
}

export default function ImageBox({ image, alt = 'Cover image', width = 3500, height = 2000, size = '100vw', classesWrapper }: ImageBoxProps) {
    return (
        <div className={cx(css({ width: '100%', overflow: 'hidden' }), classesWrapper)}>
            <DynamicImage image={image} alt={alt} width={width} height={height} sizes={size} fill mode="cover" />
        </div>
    )
}
