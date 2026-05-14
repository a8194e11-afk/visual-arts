import { mockTeachingUnits } from '@/data/mock';
import { notFound } from 'next/navigation';
import CurriculumBadge from '@/components/CurriculumBadge';

export function generateStaticParams() {
  return mockTeachingUnits.map(u => ({ unitId: u.unit_id }));
}

interface PageProps {
  params: Promise<{ unitId: string }>;
}

export default async function UnitDetailPage({ params }: PageProps) {
  const { unitId } = await params;
  const unit = mockTeachingUnits.find(u => u.unit_id === unitId);
  if (!unit) notFound();

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-3xl mb-2">{unit.unit_title}</h1>
      {unit.unit_subtitle && (
        <p className="text-text-light italic mb-4">{unit.unit_subtitle}</p>
      )}

      <div className="flex flex-wrap gap-2 mb-6">
        <CurriculumBadge type="level" label={`Year ${unit.target_level}`} />
        {unit.strands_covered.map(s => (
          <CurriculumBadge key={s} type="strand" label={s} />
        ))}
        {unit.content_descriptions.map(cd => (
          <CurriculumBadge key={cd} type="cd" label={cd} />
        ))}
      </div>

      <section className="bg-bg-card border border-border rounded-xl p-6 mb-8">
        <h2 className="text-xl mb-3">Learning Intention</h2>
        <p className="text-text-dark text-sm leading-relaxed">{unit.learning_intention}</p>
      </section>

      <section className="bg-bg-card border border-border rounded-xl p-6 mb-8">
        <h2 className="text-xl mb-3">Success Criteria</h2>
        <ul className="list-disc pl-5 space-y-2 text-text-dark text-sm">
          {unit.success_criteria.map((sc, i) => (
            <li key={i}>{sc}</li>
          ))}
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl mb-6">Lesson Sequence</h2>
        <div className="space-y-6">
          {unit.lesson_sequence.map((lesson) => (
            <div key={lesson.lesson_number} className="bg-bg-card border border-border rounded-xl p-6">
              <h3 className="text-lg mb-1">
                Lesson {lesson.lesson_number}: {lesson.title}
              </h3>
              <p className="text-text-light text-xs mb-4">{lesson.duration_minutes} minutes</p>

              <div className="space-y-3 text-sm">
                <div>
                  <span className="font-medium text-deep-warm">Warm-up:</span>
                  <span className="text-text-dark ml-2">{lesson.warm_up}</span>
                </div>
                <div>
                  <span className="font-medium text-deep-warm">Main Activity:</span>
                  <span className="text-text-dark ml-2">{lesson.main_activity}</span>
                </div>
                <div>
                  <span className="font-medium text-deep-warm">Discussion:</span>
                  <span className="text-text-dark ml-2">{lesson.discussion}</span>
                </div>
                <div>
                  <span className="font-medium text-deep-warm">Exit Ticket:</span>
                  <span className="text-text-dark ml-2">{lesson.exit_ticket}</span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-border">
                <span className="text-xs text-text-light">Materials: {lesson.materials_needed.join(', ')}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {unit.assessment_task && (
        <section className="bg-cream rounded-xl p-6">
          <h2 className="text-xl mb-3">Assessment Task</h2>
          <p className="text-text-dark text-sm leading-relaxed">{unit.assessment_task}</p>
        </section>
      )}
    </div>
  );
}
