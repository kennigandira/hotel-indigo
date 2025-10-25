import { DynamicPageParams } from '@/app/lib/types';
import { pressReleases } from '@/app/lib/data/press-releases';
import { ArticleHeader } from './components/ArticleHeader';
import { ArticleHeroImage } from './components/ArticleHeroImage';
import { ArticleContent } from './components/ArticleContent';

export function generateStaticParams({ params }: { params: { locale: string } }) {
  return pressReleases.map((pr) => ({
    locale: params.locale,
    slug: pr.slug,
  }));
}

export default async function PressReleaseDetailPage({ params }: DynamicPageParams) {
  const { slug } = await params;
  const pressRelease = pressReleases.find((pr) => pr.slug === slug);

  if (!pressRelease) {
    return <div>Press release not found</div>;
  }

  const contentToDisplay = pressRelease.htmlContent || `<p>${pressRelease.content}</p>`;

  return (
    <div className="container mx-auto md:px-[2rem] lg:px-[8rem]">
      <ArticleHeader title={pressRelease.title} publishedDate={pressRelease.publishedDate} />

      <ArticleHeroImage imageUrl={pressRelease.image} imageAlt={pressRelease.title} />

      <ArticleContent htmlContent={contentToDisplay} />
    </div>
  );
}
