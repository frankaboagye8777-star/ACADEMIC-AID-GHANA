import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { collection, getDocs, limit, query } from 'firebase/firestore';
import { db } from '../lib/firebase';
import {
  ALL_DEFAULT_SUBJECTS,
  DEFAULT_SERVICES,
  type ServiceDefinition,
} from '../lib/constants';
import type { TuitionSubject } from '../types';

interface CatalogContextValue {
  services: ServiceDefinition[];
  subjects: TuitionSubject[];
  subjectsFromDb: boolean;
  loading: boolean;
  refreshCatalog: () => Promise<void>;
}

const fallbackSubjects: TuitionSubject[] = ALL_DEFAULT_SUBJECTS.map((s) => ({
  ...s,
  updatedAt: null,
}));

const CatalogContext = createContext<CatalogContextValue | null>(null);

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [services, setServices] = useState<ServiceDefinition[]>(DEFAULT_SERVICES);
  const [subjects, setSubjects] = useState<TuitionSubject[]>(fallbackSubjects);
  const [subjectsFromDb, setSubjectsFromDb] = useState(false);
  const [loading, setLoading] = useState(false);

  const refreshCatalog = useCallback(async () => {
    setLoading(true);
    try {
      const [servicesSnap, subjectsSnap] = await Promise.all([
        getDocs(query(collection(db, 'services'), limit(20))),
        getDocs(query(collection(db, 'subjects'), limit(100))),
      ]);

      if (!servicesSnap.empty) {
        const overrides = new Map<string, { title?: string; shortDescription?: string }>();
        servicesSnap.forEach((docSnap) => {
          const data = docSnap.data();
          overrides.set(docSnap.id, {
            title: typeof data.title === 'string' ? data.title : undefined,
            shortDescription:
              typeof data.shortDescription === 'string' ? data.shortDescription : undefined,
          });
        });
        setServices(
          DEFAULT_SERVICES.map((base) => {
            const ov = overrides.get(base.id);
            return ov
              ? {
                  ...base,
                  title: ov.title || base.title,
                  shortDescription: ov.shortDescription || base.shortDescription,
                }
              : base;
          }),
        );
      } else {
        setServices(DEFAULT_SERVICES);
      }

      if (!subjectsSnap.empty) {
        const loaded: TuitionSubject[] = subjectsSnap.docs.map((docSnap) => {
          const data = docSnap.data();
          return {
            id: docSnap.id,
            name: String(data.name || ''),
            category: data.category === 'Core' ? 'Core' : 'Elective & Other',
            levels: String(data.levels || ''),
            active: Boolean(data.active),
            updatedAt: data.updatedAt ?? null,
          };
        });
        setSubjects(loaded.sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name)));
        setSubjectsFromDb(true);
      } else {
        setSubjects(fallbackSubjects);
        setSubjectsFromDb(false);
      }
    } catch {
      // Keep default catalog if Firestore rules or offline block read gracefully
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshCatalog();
  }, [refreshCatalog]);

  return (
    <CatalogContext.Provider value={{ services, subjects, subjectsFromDb, loading, refreshCatalog }}>
      {children}
    </CatalogContext.Provider>
  );
}

export function useCatalog(): CatalogContextValue {
  const ctx = useContext(CatalogContext);
  if (!ctx) throw new Error('useCatalog must be used inside CatalogProvider');
  return ctx;
}
