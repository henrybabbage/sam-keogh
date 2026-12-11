'use client'

import { css } from '@/styled-system/css'
import { DynamicImage } from './DynamicImage'
import { FigureProps } from '@/types'
import { useMediaQuery } from '@/utils/useMediaQuery'
import { useRef, useState } from 'react'
import Modal from './Modal'
import ZoomImage from './ZoomImage'
import type { ImageReveal } from './RevealedImage'

const LANDSCAPE_WIDTH_DESKTOP = '66vw'
const PORTRAIT_HEIGHT_DESKTOP = '90vh'
const LANDSCAPE_WIDTH_MOBILE = '90vw'
const PORTRAIT_HEIGHT_MOBILE = '90vh'

export type ImageBoxProps = {
    image: FigureProps
    alt: string
    width?: number
    height?: number
    priority: boolean
    fill: boolean
    mode: 'contain' | 'cover'
    reveal?: ImageReveal
}

export default function AspectImage({ image, alt = '', width = 0, height = 0, priority = false, fill = false, mode = 'contain', reveal }: ImageBoxProps) {
    const [open, setOpen] = useState(false)
    const [preview, setPreview] = useState<string>()
    const imageRef = useRef<HTMLDivElement>(null)

    function handleOpenChange(nextOpen: boolean) {
        if (nextOpen) {
            const loadedImage = imageRef.current?.querySelector('img')
            // Reuse the browser's loaded source, including its selected srcSet candidate.
            setPreview(loadedImage?.complete && loadedImage.naturalWidth ? loadedImage.currentSrc : undefined)
        }
        setOpen(nextOpen)
    }

    const ratioMultiplier = 1 / image.aspectRatio
    const landscape = ratioMultiplier < 1

    const desktopLandscapeWidth = LANDSCAPE_WIDTH_DESKTOP
    const desktopPortraitHeight = PORTRAIT_HEIGHT_DESKTOP
    const calcDesktopPortraitWidth = `calc((${desktopPortraitHeight})*(${1 / ratioMultiplier}))`
    const calcDesktopLandscapeHeight = `calc((${desktopLandscapeWidth})*(${ratioMultiplier}))`

    const mobileLandscapeWidth = LANDSCAPE_WIDTH_MOBILE
    const mobilePortraitHeight = PORTRAIT_HEIGHT_MOBILE
    const calcMobilePortraitWidth = `calc((${mobilePortraitHeight})*(${1 / ratioMultiplier}))`
    const calcMobileLandscapeHeight = `calc((${mobileLandscapeWidth})*(${ratioMultiplier}))`

    const sizes = landscape
        ? `(min-width: 1025px) ${desktopLandscapeWidth}, ${mobileLandscapeWidth}`
        : `(min-width: 1025px) min(66vw, calc(90vh * ${image.aspectRatio})), min(90vw, calc(90vh * ${image.aspectRatio}))`
    const responsiveImageWidth = landscape ? 1900 : 1850

    const aspectRatioValuesDesktop = {
        width: landscape ? desktopLandscapeWidth : calcDesktopPortraitWidth,
        height: landscape ? calcDesktopLandscapeHeight : desktopPortraitHeight,
        maxWidth: desktopLandscapeWidth,
        maxHeight: desktopPortraitHeight
    }

    const aspectRatioValuesMobile = {
        width: landscape ? mobileLandscapeWidth : calcMobilePortraitWidth,
        height: landscape ? calcMobileLandscapeHeight : mobilePortraitHeight,
        maxWidth: mobileLandscapeWidth,
        maxHeight: mobilePortraitHeight
    }

    const tabletAndBelow = useMediaQuery('(max-width: 1024px)')

    return tabletAndBelow ? (
        <div style={{ ...aspectRatioValuesMobile, position: 'relative' }}>
            <DynamicImage
                reveal={reveal}
                image={image}
                alt={alt}
                width={responsiveImageWidth}
                sizes={sizes}
                fill={fill}
                priority={priority}
                mode="cover"
                position="top"
            />
        </div>
    ) : (
        <Modal open={open} onOpenChange={handleOpenChange}>
            <Modal.Button className={css({ cursor: 'pointer' })}>
                <div ref={imageRef} style={{ ...aspectRatioValuesDesktop, position: 'relative' }}>
                    <DynamicImage
                        reveal={reveal}
                        image={image}
                        alt={alt}
                        width={width || responsiveImageWidth}
                        height={height}
                        sizes={sizes}
                        fill={fill}
                        priority={priority}
                        mode={mode}
                        position="top"
                    />
                </div>
            </Modal.Button>
            <Modal.Content>
                <ZoomImage image={image} alt={alt} preview={preview} ratio={ratioMultiplier} open={open} setOpen={setOpen} />
            </Modal.Content>
        </Modal>
    )
}
