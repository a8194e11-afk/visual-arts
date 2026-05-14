import { mockArtworks, mockArtists } from '@/data/mock';
import { notFound } from 'next/navigation';
import LearnerQuestions from '@/components/LearnerQuestions';

export function generateStaticParams() {
  return mockArtworks
    .filter(a => a.lineage === 'self_as_subject')
    .map(a => ({ artworkId: a.artwork_id }));
}

interface PageProps {
  params: Promise<{ artworkId: string }>;
}

export default async function StudentArtworkPage({ params }: PageProps) {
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
      <p className="text-text-light mb-1">
        {artist?.name_display} · {artwork.year_created}
      </p>
      <p className="text-text-light text-sm mb-6">{artwork.medium} · {artwork.current_location}</p>

      <section className="mb-8">
        <h2 className="text-xl mb-4">Questions to Explore</h2>
        <LearnerQuestions questions={artwork.learner_questions} />
      </section>

      {artwork.art_making_prompt && (
        <section className="bg-bg-card border border-border rounded-xl p-6 mb-8">
          <h2 className="text-xl mb-3">Your Turn: Art-Making Activity</h2>
          <p className="text-text-dark text-sm leading-relaxed">{artwork.art_making_prompt}</p>
        </section>
      )}

      <footer className="border-t border-border pt-4 mt-8 text-xs text-text-light">
        <p>{artwork.image_credit_text}</p>
      </footer>
    </div>
  );
}
