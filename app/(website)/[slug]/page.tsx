import ExhibitionPage from '@/components/pages/exhibition/ExhibitionPage'
import { getExhibitionBySlug, getExhibitionsPaths } from '@/sanity/lib/sanity.fetch'
import { notFound } from 'next/navigation'

// export const runtime = 'edge'

type Props = {
    params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
    const slugs = await getExhibitionsPaths()
    return slugs.map((slug) => ({ slug }))
}

export default async function ExhibitionSlugRoute({ params }: Props) {
    const { slug } = await params
    const data = await getExhibitionBySlug(slug)

    if (!data) {
        notFound()
    }

    return <ExhibitionPage data={data} />
}
