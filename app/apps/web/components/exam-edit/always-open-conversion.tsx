'use client';

import { useEffect, useState, type FormEvent } from 'react';
import {
  convertExamToAlwaysOpenSchema,
  type CategoryDto,
  type ExamDetailDto,
} from '@parakh/shared';
import { ApiError, api } from '../../lib/api';
import { Alert, Button, Field, Req, describeError, validate, type FieldErrors } from '../ui';

const NEW_CATEGORY = '__new__';

export function AlwaysOpenConversion({
  exam,
  onConverted,
}: {
  exam: ExamDetailDto;
  onConverted: (exam: ExamDetailDto) => void;
}) {
  const [open, setOpen] = useState(false);
  const [categories, setCategories] = useState<CategoryDto[] | null>(null);
  const [choice, setChoice] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [fields, setFields] = useState<FieldErrors>({});

  useEffect(() => {
    if (!open || categories) return;
    let active = true;
    api<CategoryDto[]>('/admin/categories')
      .then((rows) => {
        if (active) setCategories(rows);
      })
      .catch((err) => {
        if (active) setError(describeError(err).message);
      });
    return () => {
      active = false;
    };
  }, [open, categories]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || !categories) return;
    const form = new FormData(event.currentTarget);
    const result = validate(convertExamToAlwaysOpenSchema, {
      catalogCategory: choice === NEW_CATEGORY ? form.get('catalogCategoryNew') : choice,
      catalogSummary: form.get('catalogSummary'),
      catalogTopics: String(form.get('catalogTopics') ?? '')
        .split(',')
        .map((topic) => topic.trim())
        .filter(Boolean),
    });
    setError('');
    setFields(result.ok ? {} : result.errors);
    if (!result.ok) return;

    setBusy(true);
    try {
      if (choice === NEW_CATEGORY) {
        try {
          await api('/admin/categories', {
            method: 'POST',
            body: { name: result.data.catalogCategory },
          });
        } catch (err) {
          // The conversion API resolves an existing category by name, ignoring case.
          if (!(err instanceof ApiError && err.status === 409)) throw err;
        }
      }
      const converted = await api<ExamDetailDto>(`/exams/${exam.id}/convert-to-always-open`, {
        method: 'POST',
        body: result.data,
      });
      onConverted(converted);
    } catch (err) {
      const problem = describeError(err);
      setError(problem.message);
      setFields(problem.fields);
    } finally {
      setBusy(false);
    }
  }

  if (!open) {
    return (
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Convert to always-open
      </Button>
    );
  }

  return (
    <form className="card" aria-label="Convert to always-open" onSubmit={submit} noValidate>
      <h2>Convert to always-open</h2>
      <p className="card-sub">
        {exam.status === 'PUBLISHED'
          ? 'This removes the schedule and lists the exam publicly right away. Students keep their seats, and attempts already in progress keep their deadlines.'
          : 'This removes the schedule. The exam will appear on the public list when you publish it.'}
      </p>
      {error && <Alert>{error}</Alert>}
      <label className="field">
        <span>
          Summary for the exam list <Req />
        </span>
        <textarea
          name="catalogSummary"
          maxLength={300}
          aria-required
          defaultValue={exam.catalogSummary ?? ''}
        />
        {fields.catalogSummary && <small className="error-text">{fields.catalogSummary}</small>}
      </label>
      <label className="field">
        <span>
          Category <Req />
        </span>
        <select
          aria-required
          value={choice}
          onChange={(event) => setChoice(event.target.value)}
          disabled={!categories || busy}
        >
          <option value="">{categories ? 'Choose a category' : 'Loading categories…'}</option>
          {categories?.map((category) => (
            <option key={category.id} value={category.name}>
              {category.name}
            </option>
          ))}
          <option value={NEW_CATEGORY}>Other (add a new category)</option>
        </select>
        {choice !== NEW_CATEGORY && fields.catalogCategory && (
          <small className="error-text">{fields.catalogCategory}</small>
        )}
      </label>
      {choice === NEW_CATEGORY && (
        <Field
          label="Category name"
          required
          name="catalogCategoryNew"
          maxLength={40}
          error={fields.catalogCategory}
        />
      )}
      <Field
        label="Topics (comma separated)"
        required
        name="catalogTopics"
        error={fields.catalogTopics}
        defaultValue={exam.catalogTopics.join(', ')}
      />
      <div className="toolbar">
        <Button type="submit" loading={busy} disabled={busy || !categories}>
          Convert exam
        </Button>
        <Button
          type="button"
          variant="ghost"
          disabled={busy}
          onClick={() => {
            setOpen(false);
            setChoice('');
            setError('');
            setFields({});
          }}
        >
          Keep scheduled
        </Button>
      </div>
    </form>
  );
}
