'use client';

import Link from 'next/link';
import type { AttemptDto } from '@parakh/shared';
import { Icon } from '../icons';
import { END_TEXT } from './helpers';

/** Shown after the exam ends. */
export function AttemptEnded({ attempt }: { attempt: AttemptDto }) {
  const steps = [
    {
      icon: 'check' as const,
      title: 'Submission complete',
      text: 'You can safely close this page.',
    },
    {
      icon: 'mail' as const,
      title: 'Result by email',
      text: 'We will email your result once marking is complete. If you earn a certificate, it will be included.',
    },
  ];
  return (
    <main className="gate gate-start gate-done">
      <section className="wr-hero gate-hero">
        <span className="done-mark" aria-hidden="true">
          <Icon name="check" size={30} />
        </span>
        <h1 className="wr-title">Exam submitted</h1>
        <p className="wr-by">{attempt.exam.title}</p>
        <p className="gate-lead">
          {END_TEXT[attempt.endReason ?? ''] ?? 'Your exam has been submitted.'}
        </p>
        <div className="gate-info">
          <div className="gate-info-card">
            <h3>Exam</h3>
            <dl>
              <div>
                <dt>Questions</dt>
                <dd>{attempt.exam.questionCount}</dd>
              </div>
              <div>
                <dt>Total marks</dt>
                <dd>{attempt.exam.totalMarks}</dd>
              </div>
              <div>
                <dt>Duration</dt>
                <dd>{attempt.exam.durationMinutes} min</dd>
              </div>
            </dl>
          </div>
          <div className="gate-info-card">
            <h3>Candidate</h3>
            <div className="gate-student">
              <span className="gate-avatar" aria-hidden="true">
                {attempt.student.name.trim().charAt(0).toUpperCase() || 'S'}
              </span>
              <b>{attempt.student.name}</b>
            </div>
          </div>
        </div>
      </section>
      <aside className="gate-side">
        <div className="wr-panel">
          <h3>What happens next</h3>
          <ol className="next-steps">
            {steps.map((st) => (
              <li key={st.title}>
                <span className="next-ico" aria-hidden="true">
                  <Icon name={st.icon} size={18} />
                </span>
                <div>
                  <b>{st.title}</b>
                  <p>{st.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <Link href="/" className="btn btn-primary btn-link done-home">
            Go to home page
          </Link>
        </div>
      </aside>
    </main>
  );
}
