import { useEffect, useState, type FormEvent } from 'react';
import { deleteDoc, doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { Loader2, Plus, Save, Trash2 } from 'lucide-react';
import { db, getFriendlyErrorMessage, handleFirestoreError, OperationType } from '../../lib/firebase';
import { ALL_DEFAULT_SUBJECTS, DEFAULT_SERVICES } from '../../lib/constants';
import { LIMITS } from '../../lib/validation';
import { useCatalog } from '../../context/CatalogContext';
import type { TuitionSubject } from '../../types';

export function SubjectsManager() {
  const { subjects, subjectsFromDb, refreshCatalog } = useCatalog();
  const [name, setName] = useState('');
  const [category, setCategory] = useState<'Core' | 'Elective & Other'>('Elective & Other');
  const [levels, setLevels] = useState('WASSCE / Approved Syllabus');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const handleAdd = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (trimmed.length < 2) {
      setFeedback({ type: 'err', msg: 'Enter a subject name (at least 2 characters).' });
      return;
    }
    const id = trimmed
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 64) || `subject-${Date.now()}`;

    setSaving(true);
    setFeedback(null);
    try {
      await setDoc(doc(db, 'subjects', id), {
        name: trimmed.slice(0, LIMITS.subjectNameMax),
        category,
        levels: levels.trim().slice(0, LIMITS.subjectNameMax),
        active: true,
        updatedAt: serverTimestamp(),
      });
      setName('');
      await refreshCatalog();
      setFeedback({ type: 'ok', msg: `Saved "${trimmed}" to the tuition catalog.` });
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.WRITE, `subjects/${id}`);
      } catch {
        setFeedback({ type: 'err', msg: getFriendlyErrorMessage(err) });
      }
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (subject: TuitionSubject) => {
    setFeedback(null);
    try {
      await setDoc(doc(db, 'subjects', subject.id), {
        name: subject.name,
        category: subject.category,
        levels: subject.levels,
        active: !subject.active,
        updatedAt: serverTimestamp(),
      });
      await refreshCatalog();
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.WRITE, `subjects/${subject.id}`);
      } catch {
        setFeedback({ type: 'err', msg: getFriendlyErrorMessage(err) });
      }
    }
  };

  const handleDelete = async (id: string) => {
    if (!subjectsFromDb) {
      setConfirmDeleteId(null);
      setFeedback({
        type: 'err',
        msg: 'Click "Sync Starter Subjects" first to save the list into your database before removing individual starter subjects.',
      });
      return;
    }
    setFeedback(null);
    try {
      await deleteDoc(doc(db, 'subjects', id));
      setConfirmDeleteId(null);
      await refreshCatalog();
      setFeedback({ type: 'ok', msg: 'Subject removed from database.' });
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.DELETE, `subjects/${id}`);
      } catch {
        setFeedback({ type: 'err', msg: getFriendlyErrorMessage(err) });
      }
    }
  };

  const handleSeedDefaults = async () => {
    setSaving(true);
    setFeedback(null);
    try {
      await Promise.all(
        ALL_DEFAULT_SUBJECTS.map((s) =>
          setDoc(doc(db, 'subjects', s.id), {
            name: s.name,
            category: s.category,
            levels: s.levels,
            active: true,
            updatedAt: serverTimestamp(),
          }),
        ),
      );
      await refreshCatalog();
      setFeedback({ type: 'ok', msg: 'All starter subjects saved to Firestore. You can now edit, hide, or remove any subject.' });
    } catch (err) {
      setFeedback({ type: 'err', msg: getFriendlyErrorMessage(err) });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#0B3B2E]">Manage Tuition Subjects</h2>
          <p className="text-sm text-slate-600">
            Subjects saved here appear automatically on the Tuition Services page and application forms.
          </p>
        </div>
        <button
          type="button"
          onClick={handleSeedDefaults}
          disabled={saving}
          className="px-4 py-2 text-xs font-semibold text-[#0B3B2E] border border-slate-300 bg-white rounded-lg hover:bg-slate-50 transition-smooth cursor-pointer"
        >
          Sync Starter Subjects
        </button>
      </div>

      {!subjectsFromDb && (
        <div className="px-4 py-3 rounded-lg text-xs border bg-[#FEF3C7]/60 border-[#F59E0B]/40 text-[#0B3B2E]">
          Showing default starter subjects. Click <strong>Sync Starter Subjects</strong> above (or add a new subject) to store and manage the full list directly in Firestore.
        </div>
      )}

      {feedback && (
        <div
          className={`px-4 py-3 rounded-lg text-sm border ${
            feedback.type === 'ok'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-red-50 border-red-200 text-red-800'
          }`}
        >
          {feedback.msg}
        </div>
      )}

      <form
        onSubmit={handleAdd}
        className="bg-white border border-slate-200 rounded-xl p-5 grid grid-cols-1 sm:grid-cols-4 gap-4 items-end"
      >
        <div>
          <label htmlFor="subj-name" className="block text-xs font-semibold text-[#0B3B2E] mb-1">
            Subject Name
          </label>
          <input
            id="subj-name"
            type="text"
            maxLength={LIMITS.subjectNameMax}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., French"
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
          />
        </div>
        <div>
          <label htmlFor="subj-cat" className="block text-xs font-semibold text-[#0B3B2E] mb-1">
            Category
          </label>
          <select
            id="subj-cat"
            value={category}
            onChange={(e) => setCategory(e.target.value as 'Core' | 'Elective & Other')}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
          >
            <option value="Core">Core</option>
            <option value="Elective & Other">Elective &amp; Other</option>
          </select>
        </div>
        <div>
          <label htmlFor="subj-levels" className="block text-xs font-semibold text-[#0B3B2E] mb-1">
            Level Note
          </label>
          <input
            id="subj-levels"
            type="text"
            maxLength={LIMITS.subjectNameMax}
            value={levels}
            onChange={(e) => setLevels(e.target.value)}
            placeholder="WASSCE & BECE"
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
          />
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-semibold text-[#0B3B2E] bg-[#F59E0B] rounded-lg hover:bg-[#D97706] disabled:opacity-60 cursor-pointer"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
          Add Subject
        </button>
      </form>

      <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="border-b border-slate-200 bg-[#F4F7F6] text-xs font-semibold text-slate-600">
              <th className="py-3 px-4">Subject</th>
              <th className="py-3 px-4">Category</th>
              <th className="py-3 px-4">Level</th>
              <th className="py-3 px-4">Visibility</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {subjects.map((subject) => (
              <tr key={subject.id} className="hover:bg-slate-50/70">
                <td className="py-3 px-4 font-medium text-[#0B3B2E]">{subject.name}</td>
                <td className="py-3 px-4 text-slate-600">{subject.category}</td>
                <td className="py-3 px-4 text-slate-600">{subject.levels}</td>
                <td className="py-3 px-4">
                  <button
                    type="button"
                    onClick={() => handleToggleActive(subject)}
                    className={`px-2.5 py-1 text-xs font-semibold rounded cursor-pointer ${
                      subject.active
                        ? 'bg-emerald-50 text-emerald-800'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {subject.active ? 'Active' : 'Hidden'}
                  </button>
                </td>
                <td className="py-3 px-4 text-right">
                  {confirmDeleteId === subject.id ? (
                    <span className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleDelete(subject.id)}
                        className="text-xs font-semibold text-red-700 hover:underline cursor-pointer"
                      >
                        Confirm
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="text-xs text-slate-500 hover:underline cursor-pointer"
                      >
                        Cancel
                      </button>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(subject.id)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-red-700 hover:underline cursor-pointer"
                      aria-label={`Delete ${subject.name}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Remove
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ServicesManager() {
  const { services, refreshCatalog } = useCatalog();
  const [drafts, setDrafts] = useState<Record<string, { title: string; shortDescription: string }>>(() => {
    const map: Record<string, { title: string; shortDescription: string }> = {};
    services.forEach((s) => {
      map[s.id] = { title: s.title, shortDescription: s.shortDescription };
    });
    return map;
  });

  useEffect(() => {
    const map: Record<string, { title: string; shortDescription: string }> = {};
    services.forEach((s) => {
      map[s.id] = { title: s.title, shortDescription: s.shortDescription };
    });
    setDrafts(map);
  }, [services]);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);

  const handleSave = async (serviceId: string) => {
    const draft = drafts[serviceId];
    if (!draft) return;
    const title = draft.title.trim();
    const shortDescription = draft.shortDescription.trim();
    if (title.length < 2 || shortDescription.length < 10) {
      setFeedback({ type: 'err', msg: 'Title (min 2 chars) and description (min 10 chars) are required.' });
      return;
    }

    setSavingId(serviceId);
    setFeedback(null);
    try {
      await setDoc(doc(db, 'services', serviceId), {
        title: title.slice(0, LIMITS.serviceTitleMax),
        shortDescription: shortDescription.slice(0, LIMITS.serviceDescMax),
        updatedAt: serverTimestamp(),
      });
      await refreshCatalog();
      setFeedback({ type: 'ok', msg: `Updated "${title}" successfully.` });
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.WRITE, `services/${serviceId}`);
      } catch {
        setFeedback({ type: 'err', msg: getFriendlyErrorMessage(err) });
      }
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-[#0B3B2E]">Manage Service Descriptions</h2>
        <p className="text-sm text-slate-600">
          Edit the titles and summary text displayed for the five featured services on the homepage.
        </p>
      </div>

      {feedback && (
        <div
          className={`px-4 py-3 rounded-lg text-sm border ${
            feedback.type === 'ok'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-red-50 border-red-200 text-red-800'
          }`}
        >
          {feedback.msg}
        </div>
      )}

      <div className="space-y-4">
        {DEFAULT_SERVICES.map((base) => {
          const draft = drafts[base.id] || { title: base.title, shortDescription: base.shortDescription };
          return (
            <div key={base.id} className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono-tabular text-xs font-medium text-[#D97706]">
                  Service {base.number}
                </span>
                <button
                  type="button"
                  onClick={() => handleSave(base.id)}
                  disabled={savingId === base.id}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0B3B2E] rounded-lg hover:bg-[#146B54] disabled:opacity-60 cursor-pointer"
                >
                  {savingId === base.id ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Save className="w-3.5 h-3.5" />
                  )}
                  Save Changes
                </button>
              </div>
              <div className="grid grid-cols-1 gap-3">
                <input
                  type="text"
                  maxLength={LIMITS.serviceTitleMax}
                  value={draft.title}
                  onChange={(e) =>
                    setDrafts((prev) => ({
                      ...prev,
                      [base.id]: { ...draft, title: e.target.value },
                    }))
                  }
                  aria-label={`Title for service ${base.number}`}
                  className="w-full px-3 py-2 text-sm font-semibold text-[#0B3B2E] border border-slate-300 rounded-lg"
                />
                <textarea
                  rows={2}
                  maxLength={LIMITS.serviceDescMax}
                  value={draft.shortDescription}
                  onChange={(e) =>
                    setDrafts((prev) => ({
                      ...prev,
                      [base.id]: { ...draft, shortDescription: e.target.value },
                    }))
                  }
                  aria-label={`Description for service ${base.number}`}
                  className="w-full px-3 py-2 text-sm text-slate-700 border border-slate-300 rounded-lg"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
