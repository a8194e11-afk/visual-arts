import { mockArtworks, mockArtists } from '@/data/mock';
import { notFound } from 'next/navigation';
import LearnerQuestions from '@/components/LearnerQuestions';
import CurriculumBadge from '@/components/CurriculumBadge';

export function generateStaticParams() {
  return mockArtworks
    .filter(a => a.lineage === 'self_as_subject')
    .map(a => ({ artworkId: a.artwork_id }));
}

interface PageProps {
  params: Promise<{ artworkId: string }>;
}

export default async function ArtworkDetailPage({ params }: PageProps) {
  const { artworkId } = await params;
  const artwork = mockArtworks.find(a => a.artwork_id === artworkId);
  if (!artwork) notFound();

  const artist = mockArtists.find(a => a.artist_id === artwork.artist_id);

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="w-full rounded-xl overflow-hidden mb-8 bg-bg-light">
        <img
          src={artwork.image_url_high}
          alt={artwork.title_english}
          className="w-full h-auto"
        />
      </div>

      <h1 className="text-3xl mb-2">{artwork.title_english}</h1>
      {artwork.title_original !== artwork.title_english && (
        <p className="text-text-light italic mb-2">{artwork.title_original}</p>
      )}
      <p className="text-text-light mb-1">
        {artist?.name_display} · {artwork.year_created}
      </p>
      <p className="text-text-light text-sm mb-1">{artwork.medium} · {artwork.dimensions}</p>
      <p className="text-text-light text-sm mb-6">{artwork.current_location}</p>

      <div className="flex flex-wrap gap-2 mb-8">
        {artwork.strands_relevant.map(s => (
          <CurriculumBadge key={s} type="strand" label={s} />
        ))}
        {artwork.levels_applicable.map(l => (
          <CurriculumBadge key={l} type="level" label={`Year ${l}`} />
        ))}
        {artwork.content_descriptions.map(cd => (
          <CurriculumBadge key={cd} type="cd" label={cd} />
        ))}
      </div>

      <section className="mb-8">
        <h2 className="text-xl mb-3">Visual Conventions</h2>
        <div className="flex flex-wrap gap-2">
          {artwork.visual_conventions.map(vc => (
            <span key={vc} className="text-xs px-3 py-1 rounded-full bg-dusty-pink/30 text-deep-warm capitalize">
              {vc}
            </span>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl mb-3">Teaching Themes</h2>
        <div className="flex flex-wrap gap-2">
          {artwork.teaching_themes.map(t => (
            <span key={t} className="text-xs px-3 py-1 rounded-full bg-sage/20 text-deep-warm capitalize">
              {t}
            </span>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl mb-4">Learner Questions</h2>
        <LearnerQuestions questions={artwork.learner_questions} />
      </section>

      {artwork.art_making_prompt && (
        <section className="mb-8 bg-bg-card border border-border rounded-xl p-6">
          <h2 className="text-xl mb-3">Art-Making Prompt</h2>
          <p className="text-text-dark text-sm leading-relaxed">{artwork.art_making_prompt}</p>
        </section>
      )}

      {artwork.vce_pathway_link && (
        <section className="mb-8">
          <h2 className="text-xl mb-2">VCE Pathway</h2>
          <p className="text-text-light text-sm">{artwork.vce_pathway_link}</p>
        </section>
      )}

      <footer className="border-t border-border pt-4 mt-8 text-xs text-text-light">
        <p>Image: {artwork.image_credit_text}</p>
        <p>License: {artwork.image_license} · <a href={artwork.source_url} target="_blank" rel="noopener noreferrer" className="text-muted-blue">Source ↗</a></p>
      </footer>
    </div>
  );
}
