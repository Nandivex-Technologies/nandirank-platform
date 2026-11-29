'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { ExamPreviewDto } from '@parakh/shared';
import { QuestionImage, QuestionText } from '../../../components/question-content';
import { Alert, Button, Shell, useQueryParam } from '../../../components/ui';
import { api } from '../../../lib/api';
import { useRequireAuth } from '../../../lib/auth';

/** Shows the exam the way a student will see it. Nothing here can be submitted. */
export default function PreviewPage() {
  const { user, loading } = useRequireAuth();
  const id = useQueryParam('id');
  const directExport = useQueryParam('export') === 'pdf';
  const [prepareExport, setPrepareExport] = useState(false);
  const exporting = directExport || prepareExport;
  const [exam, setExam] = useState<ExamPreviewDto | null>(null);
  const [error, setError] = useState('');
  const [loadedImages, setLoadedImages] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    if (!id || (user?.role !== 'EXAMINER' && user?.role !== 'ADMIN')) return;
    api<ExamPreviewDto>(`/exams/${id}/preview`)
      .then(setExam)
      .catch(() => setError('Could not load the preview.'));
  }, [id, user]);

  useEffect(() => {
    if (!exporting || !exam) return;
    const previous = document.title;
    document.title = `${exam.title} - Question paper`;
    return () => {
      document.title = previous;
    };
  }, [exam, exporting]);

  if (loading || !user) {
    return (
      <Shell>
        <p className="muted">Loading…</p>
      </Shell>
    );
  }
  if (user.role !== 'EXAMINER' && user.role !== 'ADMIN') {
    return (
      <Shell>
        <Alert>Only trainers can preview exams.</Alert>
      </Shell>
    );
  }

  const imagesReady = exam?.questions.every((q) => !q.imageAlt || loadedImages.has(q.id));

  return (
    <Shell>
      <div className="no-print">
        {!exporting && <Alert kind="info">Preview only. Answer inputs are disabled.</Alert>}
        {error && <Alert>{error}</Alert>}
        {exam && (
          <div className="toolbar" style={{ marginTop: 16 }}>
            {exporting ? (
              <Button
                disabled={!imagesReady}
                onClick={async () => {
                  await document.fonts.ready;
                  window.print();
                }}
              >
                Print or save as PDF
              </Button>
            ) : (
              exam.questions.length > 0 && (
                <Button variant="secondary" onClick={() => setPrepareExport(true)}>
                  Export paper as PDF
                </Button>
              )
            )}
            <Link href={`/exams/edit/?id=${exam.id}`}>Back to editing</Link>
          </div>
        )}
        {exporting && exam && (
          <p className="muted" role="status">
            {imagesReady
              ? 'Choose Save as PDF in the print dialog.'
              : 'The paper will be ready once all question images load. If an image fails, retry it below.'}
          </p>
        )}
      </div>
      {exam && (
        <div className="stack exam-preview-paper">
          <section className="card exam-preview-heading">
            <h1>{exam.title}</h1>
            {exam.description && <p>{exam.description}</p>}
            <p className="muted">
              {exam.questions.length} questions, {exam.totalMarks} marks, {exam.durationMinutes}{' '}
              minutes, pass mark {exam.passPercent}%
            </p>
            {exam.instructions && <p style={{ whiteSpace: 'pre-wrap' }}>{exam.instructions}</p>}
          </section>
          {exam.questions.map((q) => (
            <section className="card exam-preview-question" key={q.id}>
              <div className="toolbar exam-preview-question-heading">
                <strong>Question {q.position}</strong>
                <span className="muted">{q.marks} marks</span>
              </div>
              <div className="q-body">
                <QuestionText text={q.body} markdown={q.markdown} />
                {q.imageAlt && (
                  <QuestionImage
                    path={`/exams/${exam.id}/questions/${q.id}/image`}
                    alt={q.imageAlt}
                    eager={exporting}
                    onLoad={() =>
                      setLoadedImages((current) =>
                        current.has(q.id) ? current : new Set(current).add(q.id),
                      )
                    }
                  />
                )}
              </div>
              {q.type === 'SUBJECTIVE' ? (
                <>
                  <textarea
                    className="no-print"
                    disabled
                    placeholder="Students type their answer here"
                    style={{ width: '100%', minHeight: 100 }}
                  />
                  <div className="exam-preview-answer-lines" aria-hidden="true">
                    <div />
                    <div />
                    <div />
                  </div>
                </>
              ) : (
                <div className="stack exam-preview-options">
                  {q.type === 'MULTI' && <small className="muted">Select all that apply.</small>}
                  {q.options.map((o, i) => (
                    <label className="check q-item" key={i}>
                      <input type={q.type === 'SINGLE' ? 'radio' : 'checkbox'} disabled />{' '}
                      <span>
                        {String.fromCharCode(65 + i)}.{' '}
                        <QuestionText text={o} markdown={q.markdown} />
                      </span>
                    </label>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>
      )}
    </Shell>
  );
}
