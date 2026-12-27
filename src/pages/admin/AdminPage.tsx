import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  Download,
  FileText,
  LayoutDashboard,
  Loader2,
  LogOut,
  Mail,
  MessageCircle,
  RefreshCw,
  Search,
  Settings2,
  ShieldAlert,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { db, getFriendlyErrorMessage, handleFirestoreError, OperationType } from '../../lib/firebase';
import { APPLICATION_STATUSES, buildCandidateWhatsAppUrl } from '../../lib/constants';
import { exportRowsToCsv, formatTimestamp, LIMITS } from '../../lib/validation';
import type {
  ApplicationStatus,
  CandidateApplication,
  ContactMessage,
  ServiceAppointment,
} from '../../types';
import { BrandLogo } from '../../components/BrandLogo';
import { PageMeta } from '../../components/PageMeta';
import { RecordStatusBadge } from '../../components/admin/RecordStatusBadge';
import { ServicesManager, SubjectsManager } from '../../components/admin/AdminCatalogManager';

type TabKey = 'overview' | 'applications' | 'appointments' | 'messages' | 'subjects' | 'services';

export function AdminPage() {
  const { user, authReady, isAdmin, checkingAdmin, signIn, signOut } = useAuth();
  const [activeTab, setActiveTab] = useState<TabKey>('overview');

  const [applications, setApplications] = useState<CandidateApplication[]>([]);
  const [appointments, setAppointments] = useState<ServiceAppointment[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [dataError, setDataError] = useState('');
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState('');

  // Search & filters
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [typeFilter, setTypeFilter] = useState<string>('ALL');
  const [apptTypeFilter, setApptTypeFilter] = useState<string>('ALL');

  // Detail modal
  const [selectedApp, setSelectedApp] = useState<CandidateApplication | null>(null);
  const [selectedAppt, setSelectedAppt] = useState<ServiceAppointment | null>(null);
  const [selectedMsg, setSelectedMsg] = useState<ContactMessage | null>(null);
  const [draftStatus, setDraftStatus] = useState<ApplicationStatus>('New');
  const [draftNotes, setDraftNotes] = useState('');
  const [savingRecord, setSavingRecord] = useState(false);
  const [modalError, setModalError] = useState('');
  const [confirmDelete, setConfirmDelete] = useState<{ coll: string; id: string } | null>(null);

  const closeDetailModal = useCallback(() => {
    setSelectedApp(null);
    setSelectedAppt(null);
    setSelectedMsg(null);
    setConfirmDelete(null);
    setModalError('');
  }, []);

  useEffect(() => {
    if (!selectedApp && !selectedAppt && !selectedMsg) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDetailModal();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [selectedApp, selectedAppt, selectedMsg, closeDetailModal]);

  const loadAllData = useCallback(async () => {
    if (!isAdmin) return;
    setLoadingData(true);
    setDataError('');
    try {
      const [appsSnap, apptsSnap, msgsSnap] = await Promise.all([
        getDocs(query(collection(db, 'applications'), orderBy('createdAt', 'desc'), limit(200))),
        getDocs(query(collection(db, 'appointments'), orderBy('createdAt', 'desc'), limit(200))),
        getDocs(query(collection(db, 'messages'), orderBy('createdAt', 'desc'), limit(200))),
      ]);

      setApplications(
        appsSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<CandidateApplication, 'id'>) })),
      );
      setAppointments(
        apptsSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ServiceAppointment, 'id'>) })),
      );
      setMessages(
        msgsSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ContactMessage, 'id'>) })),
      );
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.LIST, 'admin_dashboard');
      } catch {
        setDataError(getFriendlyErrorMessage(err));
      }
    } finally {
      setLoadingData(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (authReady && isAdmin) {
      void loadAllData();
    }
  }, [authReady, isAdmin, loadAllData]);

  const handleSignIn = async () => {
    setSigningIn(true);
    setAuthError('');
    try {
      await signIn();
    } catch (err) {
      setAuthError(
        err instanceof Error && err.message.includes('popup-closed')
          ? 'Sign-in window was closed before completing login.'
          : 'Unable to sign in right now. Please try again.',
      );
    } finally {
      setSigningIn(false);
    }
  };

  // Summary metrics
  const stats = useMemo(() => {
    const wassceCount = applications.filter(
      (a) => a.applicationType === 'wassce' || a.examCategory === 'WASSCE Private',
    ).length;
    const beceCount = applications.filter(
      (a) => a.applicationType === 'bece' || a.examCategory === 'BECE Private',
    ).length;
    const tuitionCount = applications.filter(
      (a) =>
        a.applicationType === 'tuition' ||
        a.servicesRequired?.some((s) => s.toLowerCase().includes('tuition')),
    ).length;
    const biometricCount = appointments.filter(
      (a) => a.appointmentType === 'Biometric Assistance',
    ).length;
    const guidanceCount = appointments.filter(
      (a) => a.appointmentType === 'Educational Guidance',
    ).length;

    return {
      totalApplications: applications.length,
      wassceCount,
      beceCount,
      tuitionCount,
      biometricCount,
      guidanceCount,
      messagesCount: messages.length,
    };
  }, [applications, appointments, messages]);

  const categoryChartData = useMemo(
    () => [
      { name: 'WASSCE', count: stats.wassceCount, fill: '#0B3B2E' },
      { name: 'BECE', count: stats.beceCount, fill: '#146B54' },
      { name: 'Tuition', count: stats.tuitionCount, fill: '#F59E0B' },
      { name: 'Biometric', count: stats.biometricCount, fill: '#0EA5E9' },
      { name: 'Guidance', count: stats.guidanceCount, fill: '#64748B' },
    ],
    [stats],
  );

  const statusChartData = useMemo(() => {
    const allStatuses = [...applications, ...appointments, ...messages];
    return APPLICATION_STATUSES.map((st) => ({
      name: st,
      count: allStatuses.filter((r) => r.status === st).length,
    }));
  }, [applications, appointments, messages]);

  // Filtered lists
  const filteredApps = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return applications.filter((a) => {
      if (statusFilter !== 'ALL' && a.status !== statusFilter) return false;
      if (typeFilter !== 'ALL' && a.applicationType !== typeFilter) return false;
      if (!q) return true;
      return (
        a.fullName.toLowerCase().includes(q) ||
        a.referenceNumber.toLowerCase().includes(q) ||
        a.phone.toLowerCase().includes(q) ||
        a.location.toLowerCase().includes(q) ||
        a.examCategory.toLowerCase().includes(q)
      );
    });
  }, [applications, searchQuery, statusFilter, typeFilter]);

  const filteredAppts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return appointments.filter((a) => {
      if (statusFilter !== 'ALL' && a.status !== statusFilter) return false;
      if (apptTypeFilter !== 'ALL' && a.appointmentType !== apptTypeFilter) return false;
      if (!q) return true;
      return (
        a.fullName.toLowerCase().includes(q) ||
        a.referenceNumber.toLowerCase().includes(q) ||
        a.phone.toLowerCase().includes(q) ||
        a.topic.toLowerCase().includes(q)
      );
    });
  }, [appointments, searchQuery, statusFilter, apptTypeFilter]);

  const filteredMsgs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return messages.filter((m) => {
      if (statusFilter !== 'ALL' && m.status !== statusFilter) return false;
      if (!q) return true;
      return (
        m.fullName.toLowerCase().includes(q) ||
        m.referenceNumber.toLowerCase().includes(q) ||
        m.phone.toLowerCase().includes(q) ||
        m.serviceOfInterest.toLowerCase().includes(q)
      );
    });
  }, [messages, searchQuery, statusFilter]);

  const handleSaveStatusUpdate = async () => {
    setSavingRecord(true);
    setModalError('');
    try {
      const notes = draftNotes.trim().slice(0, LIMITS.notesMax);
      if (selectedApp) {
        await updateDoc(doc(db, 'applications', selectedApp.id), {
          status: draftStatus,
          adminNotes: notes,
          updatedAt: serverTimestamp(),
        });
        setApplications((prev) =>
          prev.map((item) =>
            item.id === selectedApp.id ? { ...item, status: draftStatus, adminNotes: notes } : item,
          ),
        );
        closeDetailModal();
      } else if (selectedAppt) {
        await updateDoc(doc(db, 'appointments', selectedAppt.id), {
          status: draftStatus,
          adminNotes: notes,
          updatedAt: serverTimestamp(),
        });
        setAppointments((prev) =>
          prev.map((item) =>
            item.id === selectedAppt.id ? { ...item, status: draftStatus, adminNotes: notes } : item,
          ),
        );
        closeDetailModal();
      } else if (selectedMsg) {
        await updateDoc(doc(db, 'messages', selectedMsg.id), {
          status: draftStatus,
          adminNotes: notes,
          updatedAt: serverTimestamp(),
        });
        setMessages((prev) =>
          prev.map((item) =>
            item.id === selectedMsg.id ? { ...item, status: draftStatus, adminNotes: notes } : item,
          ),
        );
        closeDetailModal();
      }
    } catch (err) {
      setModalError(getFriendlyErrorMessage(err));
    } finally {
      setSavingRecord(false);
    }
  };

  const handleDeleteRecord = async () => {
    if (!confirmDelete) return;
    setSavingRecord(true);
    setModalError('');
    try {
      await deleteDoc(doc(db, confirmDelete.coll, confirmDelete.id));
      if (confirmDelete.coll === 'applications') {
        setApplications((prev) => prev.filter((x) => x.id !== confirmDelete.id));
      } else if (confirmDelete.coll === 'appointments') {
        setAppointments((prev) => prev.filter((x) => x.id !== confirmDelete.id));
      } else if (confirmDelete.coll === 'messages') {
        setMessages((prev) => prev.filter((x) => x.id !== confirmDelete.id));
      }
      closeDetailModal();
    } catch (err) {
      setModalError(getFriendlyErrorMessage(err));
    } finally {
      setSavingRecord(false);
    }
  };

  const exportApplicationsCsv = () => {
    exportRowsToCsv(
      `academic-aid-ghana-applications-${new Date().toISOString().slice(0, 10)}.csv`,
      [
        'Reference',
        'Type',
        'Full Name',
        'Guardian',
        'Phone',
        'WhatsApp',
        'Email',
        'Location',
        'Exam Category',
        'Services',
        'Subjects',
        'Tuition Mode',
        'Schedule/Date',
        'Status',
        'Submitted',
        'Notes',
      ],
      filteredApps.map((a) => [
        a.referenceNumber,
        a.applicationType,
        a.fullName,
        a.guardianName,
        a.phone,
        a.whatsapp,
        a.email,
        a.location,
        a.examCategory,
        a.servicesRequired?.join('; '),
        a.subjects?.join('; '),
        a.tuitionMode,
        a.preferredSchedule || a.preferredDate,
        a.status,
        formatTimestamp(a.createdAt),
        a.adminNotes,
      ]),
    );
  };

  const exportAppointmentsCsv = () => {
    exportRowsToCsv(
      `academic-aid-ghana-appointments-${new Date().toISOString().slice(0, 10)}.csv`,
      ['Reference', 'Type', 'Name', 'Phone', 'Email', 'Location', 'Topic', 'Date', 'Time', 'Mode', 'Status', 'Submitted'],
      filteredAppts.map((a) => [
        a.referenceNumber,
        a.appointmentType,
        a.fullName,
        a.phone,
        a.email,
        a.location,
        a.topic,
        a.preferredDate,
        a.preferredTime,
        a.mode,
        a.status,
        formatTimestamp(a.createdAt),
      ]),
    );
  };

  const exportMessagesCsv = () => {
    exportRowsToCsv(
      `academic-aid-ghana-messages-${new Date().toISOString().slice(0, 10)}.csv`,
      ['Reference', 'Name', 'Phone', 'Email', 'Service', 'Message', 'Status', 'Received', 'Notes'],
      filteredMsgs.map((m) => [
        m.referenceNumber,
        m.fullName,
        m.phone,
        m.email,
        m.serviceOfInterest,
        m.message,
        m.status,
        formatTimestamp(m.createdAt),
        m.adminNotes,
      ]),
    );
  };

  // --- Auth Gates ---
  if (!authReady || checkingAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F4F7F6]">
        <div className="flex items-center gap-3 text-sm font-medium text-[#0B3B2E]">
          <Loader2 className="w-5 h-5 animate-spin text-[#146B54]" />
          Verifying session...
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <>
        <PageMeta
          title="Administrator Portal – Academic Aid Ghana"
          description="Authorized administrator sign-in for Academic Aid Ghana."
        />
        <div className="min-h-screen bg-[#0B3B2E] flex items-center justify-center px-4 py-12">
          <div className="max-w-md w-full bg-white rounded-xl border border-slate-200 p-8 space-y-6">
            <div className="text-center space-y-3">
              <div className="flex justify-center">
                <BrandLogo />
              </div>
              <h1 className="font-display text-2xl font-bold text-[#0B3B2E] pt-2">
                Administrator Portal
              </h1>
              <p className="text-sm text-slate-600 leading-relaxed">
                Sign in with an authorized Google account to manage candidate applications, appointments, enquiries, and tuition subjects.
              </p>
            </div>

            {authError && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
                {authError}
              </div>
            )}

            <button
              type="button"
              onClick={handleSignIn}
              disabled={signingIn}
              className="w-full flex items-center justify-center gap-2 py-3 text-sm font-semibold text-[#0B3B2E] bg-[#F59E0B] rounded-lg hover:bg-[#D97706] disabled:opacity-60 transition-smooth cursor-pointer"
            >
              {signingIn && <Loader2 className="w-4 h-4 animate-spin" />}
              {signingIn ? 'Signing In...' : 'Sign In With Google'}
            </button>

            <div className="pt-4 border-t border-slate-100 text-center">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-[#0B3B2E]"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Return to Public Website
              </Link>
            </div>
          </div>
        </div>
      </>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-[#F4F7F6] flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full bg-white rounded-xl border border-slate-200 p-8 text-center space-y-5">
          <div className="w-12 h-12 mx-auto rounded-full bg-red-50 text-red-700 flex items-center justify-center">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h1 className="font-display text-2xl font-bold text-[#0B3B2E]">
            Administrator Access Required
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Your signed-in account (<strong>{user.email}</strong>) is not authorized to access candidate records. Only verified administrators may open this portal.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => void signOut()}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0B3B2E] rounded-lg hover:bg-[#146B54] cursor-pointer"
            >
              Sign Out
            </button>
            <Link
              to="/"
              className="px-5 py-2.5 text-sm font-medium text-[#0B3B2E] border border-slate-300 rounded-lg hover:bg-slate-50"
            >
              Public Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const navItems: { key: TabKey; label: string; icon: typeof LayoutDashboard }[] = [
    { key: 'overview', label: 'Overview', icon: LayoutDashboard },
    { key: 'applications', label: 'Applications', icon: Users },
    { key: 'appointments', label: 'Appointments', icon: Calendar },
    { key: 'messages', label: 'Messages', icon: Mail },
    { key: 'subjects', label: 'Tuition Subjects', icon: BookOpen },
    { key: 'services', label: 'Services', icon: Settings2 },
  ];

  const openAppModal = (app: CandidateApplication) => {
    setSelectedApp(app);
    setSelectedAppt(null);
    setSelectedMsg(null);
    setDraftStatus(app.status);
    setDraftNotes(app.adminNotes || '');
    setConfirmDelete(null);
    setModalError('');
  };

  const openApptModal = (appt: ServiceAppointment) => {
    setSelectedAppt(appt);
    setSelectedApp(null);
    setSelectedMsg(null);
    setDraftStatus(appt.status);
    setDraftNotes(appt.adminNotes || '');
    setConfirmDelete(null);
    setModalError('');
  };

  const openMsgModal = (msg: ContactMessage) => {
    setSelectedMsg(msg);
    setSelectedApp(null);
    setSelectedAppt(null);
    setDraftStatus(msg.status);
    setDraftNotes(msg.adminNotes || '');
    setConfirmDelete(null);
    setModalError('');
  };

  return (
    <>
      <PageMeta
        title="Admin Dashboard – Academic Aid Ghana"
        description="Secure candidate management dashboard for Academic Aid Ghana."
      />

      <div className="min-h-screen bg-[#F4F7F6] flex flex-col lg:flex-row">
        {/* Sidebar */}
        <aside className="lg:w-64 bg-[#0B3B2E] text-white shrink-0 flex flex-col">
          <div className="h-16 px-5 border-b border-white/15 flex items-center justify-between">
            <Link to="/">
              <BrandLogo variant="dark" compact />
            </Link>
          </div>

          <nav className="p-3 flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible flex-1">
            {navItems.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setActiveTab(key);
                  setSearchQuery('');
                  setStatusFilter('ALL');
                  setTypeFilter('ALL');
                  setApptTypeFilter('ALL');
                }}
                className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-smooth cursor-pointer ${
                  activeTab === key
                    ? 'bg-[#F59E0B] text-[#0B3B2E] font-semibold'
                    : 'text-slate-200 hover:bg-white/10'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                {label}
              </button>
            ))}
          </nav>

          <div className="hidden lg:block p-4 border-t border-white/15 space-y-3 text-xs">
            <p className="text-slate-300 truncate" title={user.email || ''}>
              {user.email}
            </p>
            <div className="flex items-center justify-between">
              <Link to="/" className="text-slate-300 hover:text-white">
                View Site
              </Link>
              <button
                type="button"
                onClick={() => void signOut()}
                className="inline-flex items-center gap-1 text-[#F59E0B] hover:underline cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* Top Header */}
          <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm text-slate-500 min-w-0">
              <span className="hidden sm:inline">Admin Portal</span>
              <span className="hidden sm:inline">/</span>
              <span className="font-semibold text-[#0B3B2E] capitalize truncate">
                {activeTab}
              </span>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => void loadAllData()}
                disabled={loadingData}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#0B3B2E] border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
                Refresh
              </button>
              <button
                type="button"
                onClick={() => void signOut()}
                className="lg:hidden inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-[#0B3B2E] border border-slate-300 rounded-lg cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Out
              </button>
            </div>
          </header>

          <main className="p-4 sm:p-6 lg:p-8 flex-1 space-y-6">
            {dataError && (
              <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800">
                {dataError}
              </div>
            )}

            {/* OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0B3B2E]">
                    Dashboard Overview
                  </h1>
                  <p className="text-sm text-slate-600 mt-1">
                    Live summary of candidate records, enquiries, and scheduled appointments stored in Firestore.
                  </p>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
                  {[
                    { label: 'Total Applications', value: stats.totalApplications },
                    { label: 'WASSCE Enquiries', value: stats.wassceCount },
                    { label: 'BECE Enquiries', value: stats.beceCount },
                    { label: 'Tuition Applications', value: stats.tuitionCount },
                    { label: 'Biometric Requests', value: stats.biometricCount },
                    { label: 'Guidance Requests', value: stats.guidanceCount },
                  ].map((kpi) => (
                    <div key={kpi.label} className="bg-white border border-slate-200 rounded-xl p-5">
                      <p className="text-xs font-medium text-slate-500">{kpi.label}</p>
                      <p className="mt-2 font-mono-tabular text-3xl font-medium text-[#0B3B2E]">
                        {kpi.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-white border border-slate-200 rounded-xl p-6">
                    <h2 className="text-base font-semibold text-[#0B3B2E] mb-4">
                      Requests by Service Category
                    </h2>
                    <div className="h-64 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={categoryChartData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                          <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#475569' }} />
                          <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#475569' }} />
                          <Tooltip />
                          <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                            {categoryChartData.map((entry) => (
                              <Cell key={entry.name} fill={entry.fill} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-xl p-6">
                    <h2 className="text-base font-semibold text-[#0B3B2E] mb-4">
                      All Records by Workflow Status
                    </h2>
                    <div className="h-64 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={statusChartData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                          <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#475569' }} />
                          <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#475569' }} />
                          <Tooltip />
                          <Bar dataKey="count" fill="#146B54" radius={[6, 6, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>

                {/* Recent Applications Preview */}
                <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                  <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                    <h2 className="text-base font-semibold text-[#0B3B2E]">Recent Applications</h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('applications')}
                      className="text-xs font-semibold text-[#146B54] hover:underline cursor-pointer"
                    >
                      View All
                    </button>
                  </div>
                  {applications.length === 0 ? (
                    <div className="p-8 text-center text-sm text-slate-500">
                      No applications submitted yet. New candidate submissions will appear here automatically.
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse min-w-[640px]">
                        <thead>
                          <tr className="border-b border-slate-100 bg-[#F4F7F6] text-xs font-semibold text-slate-600">
                            <th className="py-2.5 px-4">Reference</th>
                            <th className="py-2.5 px-4">Candidate</th>
                            <th className="py-2.5 px-4">Category</th>
                            <th className="py-2.5 px-4">Status</th>
                            <th className="py-2.5 px-4">Date</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-sm">
                          {applications.slice(0, 5).map((app) => (
                            <tr
                              key={app.id}
                              onClick={() => openAppModal(app)}
                              className="hover:bg-slate-50 cursor-pointer"
                            >
                              <td className="py-3 px-4 font-mono-tabular text-xs text-[#146B54]">
                                {app.referenceNumber}
                              </td>
                              <td className="py-3 px-4 font-medium text-[#0B3B2E]">
                                {app.fullName}
                              </td>
                              <td className="py-3 px-4 text-slate-600">{app.examCategory}</td>
                              <td className="py-3 px-4">
                                <RecordStatusBadge status={app.status} />
                              </td>
                              <td className="py-3 px-4 text-xs text-slate-500 tabular-nums">
                                {formatTimestamp(app.createdAt)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* APPLICATIONS TAB */}
            {activeTab === 'applications' && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h1 className="font-display text-2xl font-bold text-[#0B3B2E]">
                    Candidate Applications ({filteredApps.length})
                  </h1>
                  <button
                    type="button"
                    onClick={exportApplicationsCsv}
                    disabled={filteredApps.length === 0}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0B3B2E] rounded-lg hover:bg-[#146B54] disabled:opacity-50 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Export CSV
                  </button>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search name, ref, phone, location..."
                      className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>
                  <select
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value)}
                    className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                  >
                    <option value="ALL">All Form Types</option>
                    <option value="wassce">WASSCE</option>
                    <option value="bece">BECE</option>
                    <option value="tuition">Tuition</option>
                    <option value="general">General Application</option>
                  </select>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                  >
                    <option value="ALL">All Statuses</option>
                    {APPLICATION_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
                  {filteredApps.length === 0 ? (
                    <div className="p-10 text-center text-sm text-slate-500">
                      <FileText className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                      No matching candidate applications found.
                    </div>
                  ) : (
                    <table className="w-full text-left border-collapse min-w-[780px]">
                      <thead>
                        <tr className="border-b border-slate-200 bg-[#F4F7F6] text-xs font-semibold text-slate-600">
                          <th className="py-3 px-4">Reference</th>
                          <th className="py-3 px-4">Candidate</th>
                          <th className="py-3 px-4">Phone</th>
                          <th className="py-3 px-4">Location</th>
                          <th className="py-3 px-4">Category</th>
                          <th className="py-3 px-4">Status</th>
                          <th className="py-3 px-4">Submitted</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-sm">
                        {filteredApps.map((app) => (
                          <tr
                            key={app.id}
                            onClick={() => openAppModal(app)}
                            className="hover:bg-slate-50 cursor-pointer"
                          >
                            <td className="py-3 px-4 font-mono-tabular text-xs text-[#146B54]">
                              {app.referenceNumber}
                            </td>
                            <td className="py-3 px-4 font-medium text-[#0B3B2E]">{app.fullName}</td>
                            <td className="py-3 px-4 tabular-nums text-slate-700">{app.phone}</td>
                            <td className="py-3 px-4 text-slate-600">{app.location}</td>
                            <td className="py-3 px-4 text-slate-600">{app.examCategory}</td>
                            <td className="py-3 px-4">
                              <RecordStatusBadge status={app.status} />
                            </td>
                            <td className="py-3 px-4 text-xs text-slate-500 tabular-nums">
                              {formatTimestamp(app.createdAt)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            )}

            {/* APPOINTMENTS TAB */}
            {activeTab === 'appointments' && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h1 className="font-display text-2xl font-bold text-[#0B3B2E]">
                    Appointment Requests ({filteredAppts.length})
                  </h1>
                  <button
                    type="button"
                    onClick={exportAppointmentsCsv}
                    disabled={filteredAppts.length === 0}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0B3B2E] rounded-lg hover:bg-[#146B54] disabled:opacity-50 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Export CSV
                  </button>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search name, ref, topic..."
                    className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                  <select
                    value={apptTypeFilter}
                    onChange={(e) => setApptTypeFilter(e.target.value)}
                    className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                  >
                    <option value="ALL">All Appointment Types</option>
                    <option value="Biometric Assistance">Biometric Assistance</option>
                    <option value="Educational Guidance">Educational Guidance</option>
                  </select>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                  >
                    <option value="ALL">All Statuses</option>
                    {APPLICATION_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
                  {filteredAppts.length === 0 ? (
                    <div className="p-10 text-center text-sm text-slate-500">
                      No matching appointment requests found.
                    </div>
                  ) : (
                    <table className="w-full text-left border-collapse min-w-[760px]">
                      <thead>
                        <tr className="border-b border-slate-200 bg-[#F4F7F6] text-xs font-semibold text-slate-600">
                          <th className="py-3 px-4">Reference</th>
                          <th className="py-3 px-4">Applicant</th>
                          <th className="py-3 px-4">Type</th>
                          <th className="py-3 px-4">Preferred Date</th>
                          <th className="py-3 px-4">Mode</th>
                          <th className="py-3 px-4">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-sm">
                        {filteredAppts.map((appt) => (
                          <tr
                            key={appt.id}
                            onClick={() => openApptModal(appt)}
                            className="hover:bg-slate-50 cursor-pointer"
                          >
                            <td className="py-3 px-4 font-mono-tabular text-xs text-[#146B54]">
                              {appt.referenceNumber}
                            </td>
                            <td className="py-3 px-4 font-medium text-[#0B3B2E]">{appt.fullName}</td>
                            <td className="py-3 px-4 text-slate-600">{appt.appointmentType}</td>
                            <td className="py-3 px-4 tabular-nums text-slate-700">{appt.preferredDate}</td>
                            <td className="py-3 px-4 text-slate-600">{appt.mode}</td>
                            <td className="py-3 px-4">
                              <RecordStatusBadge status={appt.status} />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            )}

            {/* MESSAGES TAB */}
            {activeTab === 'messages' && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h1 className="font-display text-2xl font-bold text-[#0B3B2E]">
                    Contact Messages ({filteredMsgs.length})
                  </h1>
                  <button
                    type="button"
                    onClick={exportMessagesCsv}
                    disabled={filteredMsgs.length === 0}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0B3B2E] rounded-lg hover:bg-[#146B54] disabled:opacity-50 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Export CSV
                  </button>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search name, ref, phone, service..."
                      className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                  >
                    <option value="ALL">All Statuses</option>
                    {APPLICATION_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
                  {filteredMsgs.length === 0 ? (
                    <div className="p-10 text-center text-sm text-slate-500">
                      No contact messages received yet.
                    </div>
                  ) : (
                    <table className="w-full text-left border-collapse min-w-[680px]">
                      <thead>
                        <tr className="border-b border-slate-200 bg-[#F4F7F6] text-xs font-semibold text-slate-600">
                          <th className="py-3 px-4">Reference</th>
                          <th className="py-3 px-4">Name</th>
                          <th className="py-3 px-4">Phone</th>
                          <th className="py-3 px-4">Service</th>
                          <th className="py-3 px-4">Status</th>
                          <th className="py-3 px-4">Received</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-sm">
                        {filteredMsgs.map((msg) => (
                          <tr
                            key={msg.id}
                            onClick={() => openMsgModal(msg)}
                            className="hover:bg-slate-50 cursor-pointer"
                          >
                            <td className="py-3 px-4 font-mono-tabular text-xs text-[#146B54]">
                              {msg.referenceNumber}
                            </td>
                            <td className="py-3 px-4 font-medium text-[#0B3B2E]">{msg.fullName}</td>
                            <td className="py-3 px-4 tabular-nums text-slate-700">{msg.phone}</td>
                            <td className="py-3 px-4 text-slate-600">{msg.serviceOfInterest}</td>
                            <td className="py-3 px-4">
                              <RecordStatusBadge status={msg.status} />
                            </td>
                            <td className="py-3 px-4 text-xs text-slate-500 tabular-nums">
                              {formatTimestamp(msg.createdAt)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'subjects' && <SubjectsManager />}
            {activeTab === 'services' && <ServicesManager />}
          </main>
        </div>
      </div>

      {/* Record Detail & Status Update Modal */}
      {(selectedApp || selectedAppt || selectedMsg) && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={closeDetailModal}
        >
          <div
            className="bg-white border border-slate-200 rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4 sticky top-0 bg-white">
              <div>
                <p className="font-mono-tabular text-xs font-medium text-[#146B54]">
                  {selectedApp?.referenceNumber || selectedAppt?.referenceNumber || selectedMsg?.referenceNumber}
                </p>
                <h2 className="font-display text-xl font-bold text-[#0B3B2E]">
                  {selectedApp?.fullName || selectedAppt?.fullName || selectedMsg?.fullName}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeDetailModal}
                className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer"
                aria-label="Close detail dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6 text-sm">
              {selectedApp && (
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                  <div>
                    <dt className="text-xs text-slate-500">Telephone / WhatsApp</dt>
                    <dd className="font-medium text-[#0B3B2E] tabular-nums">
                      {selectedApp.phone}
                      {selectedApp.whatsapp ? ` · WA: ${selectedApp.whatsapp}` : ''}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Location</dt>
                    <dd className="font-medium text-[#0B3B2E]">{selectedApp.location}</dd>
                  </div>
                  {selectedApp.guardianName && (
                    <div>
                      <dt className="text-xs text-slate-500">Parent / Guardian</dt>
                      <dd className="font-medium text-[#0B3B2E]">{selectedApp.guardianName}</dd>
                    </div>
                  )}
                  {selectedApp.email && (
                    <div>
                      <dt className="text-xs text-slate-500">Email</dt>
                      <dd className="font-medium text-[#0B3B2E]">{selectedApp.email}</dd>
                    </div>
                  )}
                  <div>
                    <dt className="text-xs text-slate-500">Exam Category / Mode</dt>
                    <dd className="font-medium text-[#0B3B2E]">
                      {selectedApp.examCategory} · {selectedApp.tuitionMode}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Schedule / Consultation Date</dt>
                    <dd className="font-medium text-[#0B3B2E]">
                      {selectedApp.preferredSchedule || selectedApp.preferredDate || '—'}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-slate-500">Services Required</dt>
                    <dd className="font-medium text-[#0B3B2E] mt-0.5">
                      {selectedApp.servicesRequired?.join(', ') || '—'}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-slate-500">Subjects</dt>
                    <dd className="font-medium text-[#0B3B2E] mt-0.5">
                      {selectedApp.subjects?.join(', ') || 'None specified'}
                    </dd>
                  </div>
                  {selectedApp.message && (
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-slate-500">Message</dt>
                      <dd className="mt-1 p-3 bg-[#F4F7F6] rounded-lg text-slate-700 whitespace-pre-wrap">
                        {selectedApp.message}
                      </dd>
                    </div>
                  )}
                </dl>
              )}

              {selectedAppt && (
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                  <div>
                    <dt className="text-xs text-slate-500">Appointment Type</dt>
                    <dd className="font-medium text-[#0B3B2E]">{selectedAppt.appointmentType}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Topic</dt>
                    <dd className="font-medium text-[#0B3B2E]">{selectedAppt.topic}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Telephone</dt>
                    <dd className="font-medium text-[#0B3B2E] tabular-nums">{selectedAppt.phone}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Location</dt>
                    <dd className="font-medium text-[#0B3B2E]">{selectedAppt.location}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Preferred Date / Time</dt>
                    <dd className="font-medium text-[#0B3B2E]">
                      {selectedAppt.preferredDate} {selectedAppt.preferredTime ? `· ${selectedAppt.preferredTime}` : ''}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Mode</dt>
                    <dd className="font-medium text-[#0B3B2E]">{selectedAppt.mode}</dd>
                  </div>
                  {selectedAppt.notes && (
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-slate-500">Notes</dt>
                      <dd className="mt-1 p-3 bg-[#F4F7F6] rounded-lg text-slate-700 whitespace-pre-wrap">
                        {selectedAppt.notes}
                      </dd>
                    </div>
                  )}
                </dl>
              )}

              {selectedMsg && (
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                  <div>
                    <dt className="text-xs text-slate-500">Telephone</dt>
                    <dd className="font-medium text-[#0B3B2E] tabular-nums">{selectedMsg.phone}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Service of Interest</dt>
                    <dd className="font-medium text-[#0B3B2E]">{selectedMsg.serviceOfInterest}</dd>
                  </div>
                  {selectedMsg.email && (
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-slate-500">Email</dt>
                      <dd className="font-medium text-[#0B3B2E]">{selectedMsg.email}</dd>
                    </div>
                  )}
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-slate-500">Message</dt>
                    <dd className="mt-1 p-3 bg-[#F4F7F6] rounded-lg text-slate-700 whitespace-pre-wrap">
                      {selectedMsg.message}
                    </dd>
                  </div>
                </dl>
              )}

              {/* Workflow Controls */}
              <div className="pt-5 border-t border-slate-200 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="modal-status" className="block text-xs font-semibold text-[#0B3B2E] mb-1.5">
                      Application Status
                    </label>
                    <select
                      id="modal-status"
                      value={draftStatus}
                      onChange={(e) => setDraftStatus(e.target.value as ApplicationStatus)}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                    >
                      {APPLICATION_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-end">
                    <a
                      href={buildCandidateWhatsAppUrl(
                        selectedApp?.whatsapp ||
                          selectedApp?.phone ||
                          selectedAppt?.phone ||
                          selectedMsg?.phone ||
                          '',
                        `Hello ${
                          selectedApp?.fullName || selectedAppt?.fullName || selectedMsg?.fullName
                        }, this is Academic Aid Ghana following up on your reference ${
                          selectedApp?.referenceNumber ||
                          selectedAppt?.referenceNumber ||
                          selectedMsg?.referenceNumber
                        }.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full px-4 py-2 text-sm font-semibold text-white bg-[#16A34A] rounded-lg hover:bg-[#15803D]"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Message Candidate on WhatsApp
                    </a>
                  </div>
                </div>

                <div>
                  <label htmlFor="modal-notes" className="block text-xs font-semibold text-[#0B3B2E] mb-1.5">
                    Internal Admin Notes
                  </label>
                  <textarea
                    id="modal-notes"
                    rows={3}
                    maxLength={LIMITS.notesMax}
                    value={draftNotes}
                    onChange={(e) => setDraftNotes(e.target.value)}
                    placeholder="Record follow-up calls, confirmed dates, or guidance notes..."
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>

                {modalError && (
                  <div
                    role="alert"
                    className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800"
                  >
                    {modalError}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  {confirmDelete ? (
                    <div className="inline-flex items-center gap-2">
                      <span className="text-xs font-medium text-red-700">Delete permanently?</span>
                      <button
                        type="button"
                        onClick={handleDeleteRecord}
                        disabled={savingRecord}
                        className="px-3 py-1.5 text-xs font-semibold text-white bg-red-600 rounded hover:bg-red-700 cursor-pointer"
                      >
                        Yes, Delete
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDelete(null)}
                        className="px-3 py-1.5 text-xs text-slate-600 border border-slate-300 rounded cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        setConfirmDelete({
                          coll: selectedApp
                            ? 'applications'
                            : selectedAppt
                              ? 'appointments'
                              : 'messages',
                          id: (selectedApp || selectedAppt || selectedMsg)!.id,
                        })
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-red-700 hover:underline cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Delete Record
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleSaveStatusUpdate}
                    disabled={savingRecord}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0B3B2E] bg-[#F59E0B] rounded-lg hover:bg-[#D97706] disabled:opacity-60 cursor-pointer"
                  >
                    {savingRecord && <Loader2 className="w-4 h-4 animate-spin" />}
                    Save Update
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
