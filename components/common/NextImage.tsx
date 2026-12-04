import { DynamicImage, type SanityImageValue } from './DynamicImage'

export type ImageBoxProps = {
    image: SanityImageValue
    alt?: string
    width?: number
    height?: number
    sizes?: string
    priority?: boolean
    fill?: boolean
    mode?: 'contain' | 'cover'
    position?: 'top' | 'center' | 'bottom'
    className?: string
}

export default function NextImage(props: ImageBoxProps) {
    return <DynamicImage {...props} />
}
