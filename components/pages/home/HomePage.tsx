'use client'

import NextImage from '@/components/common/NextImage'
import { DynamicPictureSource } from '@/components/common/DynamicImage'
import { css } from '@/styled-system/css'
import { flex } from '@/styled-system/patterns'
import { HomePagePayload } from '@/types'

export type HomePageProps = {
    data: HomePagePayload | null
}

export default function HomePage({ data }: HomePageProps) {
    // Default to an empty object to allow previews on non-existent documents
    const { desktopHero, mobileHero } = data ?? {}
    const heroImage = desktopHero ?? mobileHero

    return (
        <main
            className={flex({
                justifyContent: 'center',
                px: { base: '12px', lg: '40px' },
                pt: { base: '12px', lg: '16px' },
                height: '100vh',
                maxHeight: '100vh',
                width: '100vw',
                position: 'relative'
            })}
        >
            {heroImage && (
                <section
                    className={css({
                        position: 'relative',
                        height: '80vh',
                        width: '100vw',
                        overflow: 'hidden'
                    })}
                >
                    <picture className={css({ display: 'block', height: '100%', position: 'relative', width: '100%' })}>
                        {mobileHero && (
                            <DynamicPictureSource image={mobileHero} media="(max-width: 767px)" width={1600} mode="contain" sizes="calc(100vw - 24px)" />
                        )}
                        <NextImage
                            reveal="load"
                            image={heroImage}
                            alt={desktopHero?.alt ?? mobileHero?.alt}
                            priority
                            fill
                            mode="cover"
                            position="top"
                            sizes="(min-width: 768px) calc(100vw - 80px), calc(100vw - 24px)"
                            className={css({ objectFit: { base: 'contain', md: 'cover' }, objectPosition: { base: 'center', md: 'top' } })}
                        />
                    </picture>
                </section>
            )}
        </main>
    )
}
