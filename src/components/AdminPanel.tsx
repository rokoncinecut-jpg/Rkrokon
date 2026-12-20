import { useEffect, useState } from 'react';
import {
  User,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  CheckCircle2,
  Database,
  FileText,
  Lock,
  LogOut,
  Plus,
  Save,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import {
  FIREBASE_PROJECT_ID,
  PRIMARY_ADMIN_EMAIL,
  auth,
  googleProvider,
} from '../firebase';
import {
  FullSiteData,
  GalleryData,
  OrganizationData,
  ProcessCardData,
  ScriptData,
  ServiceData,
  VideoData,
  deleteCmsDoc,
  saveGalleryItem,
  saveMetrics,
  saveOrganization,
  saveProcessCard,
  saveProfile,
  saveScript,
  saveServiceItem,
  saveVideo,
  seedDefaultsToFirestore,
} from '../services/cmsService';
import { ImagePickerField } from './ImagePickerField';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  data: FullSiteData;
  onDataChange: (next: FullSiteData) => void;
}

type EditorTab =
  | 'profile'
  | 'metrics'
  | 'process'
  | 'orgs'
  | 'scripts'
  | 'videos'
  | 'gallery'
  | 'services';

export function AdminPanel({ isOpen, onClose, data, onDataChange }: AdminPanelProps) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [tab, setTab] = useState<EditorTab>('profile');

  // Auth form state
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [emailInput, setEmailInput] = useState(PRIMARY_ADMIN_EMAIL);
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [authInfo, setAuthInfo] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  // Saving state
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isVerifiedAdmin = Boolean(
    user &&
      user.emailVerified &&
      user.email?.toLowerCase() === PRIMARY_ADMIN_EMAIL.toLowerCase()
  );

  const flashSuccess = (msg: string) => {
    setErrorMsg('');
    setStatusMsg(msg);
    window.setTimeout(() => setStatusMsg(''), 3000);
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthInfo('');
    if (!emailInput.trim() || passwordInput.length < 6) {
      setAuthError('Enter a valid email and a password of at least 6 characters.');
      return;
    }
    setAuthBusy(true);
    try {
      if (authMode === 'login') {
        const cred = await signInWithEmailAndPassword(
          auth,
          emailInput.trim(),
          passwordInput
        );
        if (!cred.user.emailVerified) {
          setAuthInfo('Please verify your email address to unlock editing.');
        }
      } else {
        const cred = await createUserWithEmailAndPassword(
          auth,
          emailInput.trim(),
          passwordInput
        );
        await sendEmailVerification(cred.user);
        setAuthInfo('Verification email sent! Verify it, then sign in again.');
      }
      setPasswordInput('');
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.includes('operation-not-allowed')) {
        setAuthError(
          `Email/Password sign-in is not enabled yet in Firebase Console. Open Authentication → Sign-in method → enable Email/Password for project "${FIREBASE_PROJECT_ID}", or use Google Sign-In below.`
        );
      } else if (msg.includes('invalid-credential') || msg.includes('wrong-password')) {
        setAuthError('Incorrect email or password.');
      } else if (msg.includes('email-already-in-use')) {
        setAuthError('Account already exists. Switch to Sign In.');
      } else {
        setAuthError(msg);
      }
    } finally {
      setAuthBusy(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setAuthError('');
    setAuthInfo('');
    setAuthBusy(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Google sign-in failed.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleResetPassword = async () => {
    if (!emailInput.trim()) {
      setAuthError('Enter your email first to receive a reset link.');
      return;
    }
    setAuthError('');
    setAuthBusy(true);
    try {
      await sendPasswordResetEmail(auth, emailInput.trim());
      setAuthInfo('Password reset link sent to your inbox.');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Could not send reset email.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSaveAction = async (fn: () => Promise<void>, label: string) => {
    setSaving(true);
    setErrorMsg('');
    try {
      await fn();
      flashSuccess(`${label} saved to database.`);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : `Failed to save ${label}.`
      );
    } finally {
      setSaving(false);
    }
  };

  const TABS: Array<{ id: EditorTab; label: string }> = [
    { id: 'profile', label: 'Hero & Profile' },
    { id: 'metrics', label: 'Hero Stats' },
    { id: 'process', label: '01–04 Cards' },
    { id: 'orgs', label: 'Organizations' },
    { id: 'scripts', label: 'Scripts' },
    { id: 'videos', label: 'Videos' },
    { id: 'gallery', label: 'Cinematography' },
    { id: 'services', label: 'Services' },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Admin Edit Panel"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-50 flex justify-end bg-[#0B192C]/65 backdrop-blur-xs"
    >
      <div className="panel-slide-in flex h-full w-full max-w-2xl flex-col bg-white shadow-2xl">
        {/* Top Drawer Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-[#E5E7EB] bg-[#064A36] px-5 py-4 text-white">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0D7A5F]">
              <Lock className="h-4 w-4 text-white" />
            </div>
            <div className="leading-tight min-w-0">
              <h2 className="text-base font-bold truncate">Rokon CineCut Edit Panel</h2>
              <p className="text-[11px] text-[#A7F3D0] truncate">
                {isVerifiedAdmin
                  ? `Signed in as ${user?.email}`
                  : 'Protected administrator workspace'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {isVerifiedAdmin && (
              <a
                href="/rokon-cinecut-guide.pdf"
                download="Rokon-CineCut-Owner-Guide.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#6EE7B7]/40 bg-[#0D7A5F]/60 px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0D7A5F] transition-colors"
              >
                <FileText className="h-3.5 w-3.5 text-[#A7F3D0]" />
                Guide PDF
              </a>
            )}
            {user && (
              <button
                type="button"
                onClick={() => signOut(auth)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/10 cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close edit panel"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/25 text-white hover:bg-white/10 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Auth Gate */}
        {!authReady ? (
          <div className="flex flex-1 items-center justify-center text-sm text-[#4B5563]">
            Checking authentication...
          </div>
        ) : !isVerifiedAdmin ? (
          <div className="flex-1 overflow-y-auto p-6 sm:p-8 flex flex-col justify-center">
            <div className="mx-auto w-full max-w-md space-y-6">
              <div className="text-center space-y-2">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ECFDF5] text-[#0D7A5F]">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-extrabold text-[#0B192C]">
                  Admin Authentication
                </h3>
                <p className="text-sm text-[#4B5563]">
                  Sign in with your authorized Gmail account ({PRIMARY_ADMIN_EMAIL}) to edit
                  text, cards, backgrounds, and portfolio images.
                </p>
              </div>

              {user && !isVerifiedAdmin && (
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900 space-y-2">
                  <p className="font-bold">
                    {!user.emailVerified
                      ? 'Your email address is not verified yet.'
                      : `Access denied for ${user.email}. Only ${PRIMARY_ADMIN_EMAIL} can edit this portfolio.`}
                  </p>
                  {!user.emailVerified && (
                    <button
                      type="button"
                      onClick={async () => {
                        setAuthError('');
                        try {
                          await sendEmailVerification(user);
                          setAuthInfo('Verification link resent to your email.');
                        } catch (err) {
                          setAuthError(
                            err instanceof Error ? err.message : 'Could not resend verification email.'
                          );
                        }
                      }}
                      className="underline font-semibold cursor-pointer"
                    >
                      Resend verification email
                    </button>
                  )}
                </div>
              )}

              <button
                type="button"
                disabled={authBusy}
                onClick={handleGoogleSignIn}
                className="flex w-full items-center justify-center gap-2.5 rounded-lg border border-[#D1D5DB] bg-white px-4 py-3 text-sm font-bold text-[#0B192C] shadow-xs hover:border-[#0D7A5F] hover:bg-[#F7FAF9] disabled:opacity-50 transition-colors cursor-pointer"
              >
                Continue with Google ({PRIMARY_ADMIN_EMAIL})
              </button>

              <div className="flex items-center gap-3 text-xs text-[#9CA3AF]">
                <span className="h-px flex-1 bg-[#E5E7EB]" />
                or Gmail &amp; Password
                <span className="h-px flex-1 bg-[#E5E7EB]" />
              </div>

              <form onSubmit={handleEmailAuth} className="space-y-4">
                <div>
                  <label htmlFor="admin-email" className="block text-xs font-bold text-[#0B192C] mb-1">
                    Gmail Address
                  </label>
                  <input
                    id="admin-email"
                    type="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="rokoncinecut@gmail.com"
                    className="w-full rounded-lg border border-[#D1D5DB] px-3.5 py-2.5 text-sm focus:border-[#0D7A5F] focus:outline-none"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label htmlFor="admin-pass" className="text-xs font-bold text-[#0B192C]">
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={handleResetPassword}
                      className="text-[11px] font-semibold text-[#0D7A5F] hover:underline cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <input
                    id="admin-pass"
                    type="password"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="Enter password (min 6 chars)"
                    className="w-full rounded-lg border border-[#D1D5DB] px-3.5 py-2.5 text-sm focus:border-[#0D7A5F] focus:outline-none"
                  />
                </div>

                {authError && (
                  <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700 leading-relaxed">
                    {authError}
                  </p>
                )}
                {authInfo && (
                  <p className="rounded-lg border border-[#B8E4D4] bg-[#ECFDF5] px-3 py-2 text-xs text-[#065F46]">
                    {authInfo}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={authBusy}
                  className="w-full rounded-lg bg-[#0D7A5F] px-4 py-3 text-sm font-bold text-white hover:bg-[#0B664F] disabled:opacity-50 transition-colors cursor-pointer"
                >
                  {authBusy
                    ? 'Please wait...'
                    : authMode === 'login'
                      ? 'Sign In to Edit Panel'
                      : 'Create Admin Account'}
                </button>
              </form>

              <p className="text-center text-xs text-[#4B5563]">
                {authMode === 'login' ? (
                  <>
                    First time using password login?{' '}
                    <button
                      type="button"
                      onClick={() => setAuthMode('signup')}
                      className="font-bold text-[#0D7A5F] hover:underline cursor-pointer"
                    >
                      Create account
                    </button>
                  </>
                ) : (
                  <>
                    Already have a password?{' '}
                    <button
                      type="button"
                      onClick={() => setAuthMode('login')}
                      className="font-bold text-[#0D7A5F] hover:underline cursor-pointer"
                    >
                      Sign in
                    </button>
                  </>
                )}
              </p>
            </div>
          </div>
        ) : (
          /* Authenticated CMS Workspace */
          <>
            {/* Horizontal editor tabs */}
            <div className="no-scrollbar flex items-center gap-1 overflow-x-auto border-b border-[#E5E7EB] bg-[#F7FAF9] px-4 py-2 shrink-0">
              {TABS.map((t) => {
                const active = tab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#0D7A5F] text-white'
                        : 'text-[#374151] hover:bg-[#E6F4EF]'
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>

            {/* Feedback bar */}
            {(statusMsg || errorMsg) && (
              <div
                className={`px-5 py-2.5 text-xs font-semibold flex items-center gap-2 shrink-0 ${
                  errorMsg
                    ? 'bg-red-50 text-red-700 border-b border-red-200'
                    : 'bg-[#ECFDF5] text-[#065F46] border-b border-[#B8E4D4]'
                }`}
              >
                {!errorMsg && <CheckCircle2 className="h-4 w-4 shrink-0" />}
                <span>{errorMsg || statusMsg}</span>
              </div>
            )}

            {/* Editor body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              {/* Quick Seed Defaults Button */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#D1FAE5] bg-[#F7FCFA] p-3.5">
                <div className="text-xs text-[#374151]">
                  <p className="font-bold text-[#064A36]">Live Database Sync</p>
                  <p>Every save updates the live website immediately in Firestore.</p>
                </div>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() =>
                    handleSaveAction(() => seedDefaultsToFirestore(data), 'All current content')
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#0D7A5F] bg-white px-3 py-1.5 text-xs font-bold text-[#0D7A5F] hover:bg-[#0D7A5F] hover:text-white disabled:opacity-50 cursor-pointer"
                >
                  <Database className="h-3.5 w-3.5" />
                  Sync All to DB
                </button>
              </div>

              {/* PROFILE & HERO */}
              {tab === 'profile' && (
                <div className="space-y-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <TextField
                      label="Brand Name"
                      value={data.profile.name}
                      onChange={(v) =>
                        onDataChange({ ...data, profile: { ...data.profile, name: v } })
                      }
                    />
                    <TextField
                      label="Brand Subtitle"
                      value={data.profile.subtitle}
                      onChange={(v) =>
                        onDataChange({ ...data, profile: { ...data.profile, subtitle: v } })
                      }
                    />
                    <TextField
                      label="Hero Line 1"
                      value={data.profile.heroLine1}
                      onChange={(v) =>
                        onDataChange({ ...data, profile: { ...data.profile, heroLine1: v } })
                      }
                    />
                    <TextField
                      label="Hero Line 2"
                      value={data.profile.heroLine2}
                      onChange={(v) =>
                        onDataChange({ ...data, profile: { ...data.profile, heroLine2: v } })
                      }
                    />
                  </div>
                  <TextField
                    label="Hero Highlight Phrase (Green)"
                    value={data.profile.heroHighlight}
                    onChange={(v) =>
                      onDataChange({ ...data, profile: { ...data.profile, heroHighlight: v } })
                    }
                  />
                  <TextField
                    label="Status Badge Text"
                    value={data.profile.statusBadge}
                    onChange={(v) =>
                      onDataChange({ ...data, profile: { ...data.profile, statusBadge: v } })
                    }
                  />
                  <TextField
                    label="Roles Line"
                    value={data.profile.heroRoleLine}
                    onChange={(v) =>
                      onDataChange({ ...data, profile: { ...data.profile, heroRoleLine: v } })
                    }
                  />
                  <TextAreaField
                    label="Hero Description"
                    value={data.profile.heroDescription}
                    onChange={(v) =>
                      onDataChange({
                        ...data,
                        profile: { ...data.profile, heroDescription: v },
                      })
                    }
                  />
                  <ImagePickerField
                    label="Hero & Header Portrait Photo"
                    value={data.profile.avatarUrl}
                    folder="profile"
                    onChange={(v) =>
                      onDataChange({ ...data, profile: { ...data.profile, avatarUrl: v } })
                    }
                  />
                  <div className="grid gap-3 sm:grid-cols-2 pt-2 border-t border-[#E5E7EB]">
                    <TextField
                      label="Email Address"
                      value={data.profile.email}
                      onChange={(v) =>
                        onDataChange({ ...data, profile: { ...data.profile, email: v } })
                      }
                    />
                    <TextField
                      label="Phone Display"
                      value={data.profile.phoneDisplay}
                      onChange={(v) =>
                        onDataChange({
                          ...data,
                          profile: { ...data.profile, phoneDisplay: v },
                        })
                      }
                    />
                    <TextField
                      label="WhatsApp Number (digits only)"
                      value={data.profile.whatsappNumber}
                      onChange={(v) =>
                        onDataChange({
                          ...data,
                          profile: { ...data.profile, whatsappNumber: v.replace(/[^\d]/g, '') },
                        })
                      }
                    />
                    <TextField
                      label="Location"
                      value={data.profile.location}
                      onChange={(v) =>
                        onDataChange({ ...data, profile: { ...data.profile, location: v } })
                      }
                    />
                    <TextField
                      label="YouTube URL"
                      value={data.profile.socialYoutube}
                      onChange={(v) =>
                        onDataChange({
                          ...data,
                          profile: { ...data.profile, socialYoutube: v },
                        })
                      }
                    />
                    <TextField
                      label="LinkedIn URL"
                      value={data.profile.socialLinkedin}
                      onChange={(v) =>
                        onDataChange({
                          ...data,
                          profile: { ...data.profile, socialLinkedin: v },
                        })
                      }
                    />
                    <TextField
                      label="Facebook URL"
                      value={data.profile.socialFacebook}
                      onChange={(v) =>
                        onDataChange({
                          ...data,
                          profile: { ...data.profile, socialFacebook: v },
                        })
                      }
                    />
                    <TextField
                      label="Pinterest URL"
                      value={data.profile.socialPinterest}
                      onChange={(v) =>
                        onDataChange({
                          ...data,
                          profile: { ...data.profile, socialPinterest: v },
                        })
                      }
                    />
                  </div>
                  <SaveButton
                    saving={saving}
                    label="Save Profile & Hero"
                    onClick={() => handleSaveAction(() => saveProfile(data.profile), 'Profile')}
                  />
                </div>
              )}

              {/* HERO METRICS */}
              {tab === 'metrics' && (
                <div className="space-y-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <TextField
                      label="Card 1 Number"
                      value={data.metrics.viewsValue}
                      onChange={(v) =>
                        onDataChange({ ...data, metrics: { ...data.metrics, viewsValue: v } })
                      }
                    />
                    <TextField
                      label="Card 1 Label"
                      value={data.metrics.viewsLabel}
                      onChange={(v) =>
                        onDataChange({ ...data, metrics: { ...data.metrics, viewsLabel: v } })
                      }
                    />
                    <TextField
                      label="Card 2 Number"
                      value={data.metrics.commercialsValue}
                      onChange={(v) =>
                        onDataChange({
                          ...data,
                          metrics: { ...data.metrics, commercialsValue: v },
                        })
                      }
                    />
                    <TextField
                      label="Card 2 Label"
                      value={data.metrics.commercialsLabel}
                      onChange={(v) =>
                        onDataChange({
                          ...data,
                          metrics: { ...data.metrics, commercialsLabel: v },
                        })
                      }
                    />
                    <TextField
                      label="Card 3 Number"
                      value={data.metrics.mediaValue}
                      onChange={(v) =>
                        onDataChange({ ...data, metrics: { ...data.metrics, mediaValue: v } })
                      }
                    />
                    <TextField
                      label="Card 3 Label"
                      value={data.metrics.mediaLabel}
                      onChange={(v) =>
                        onDataChange({ ...data, metrics: { ...data.metrics, mediaLabel: v } })
                      }
                    />
                    <TextField
                      label="Card 4 Number"
                      value={data.metrics.docsValue}
                      onChange={(v) =>
                        onDataChange({ ...data, metrics: { ...data.metrics, docsValue: v } })
                      }
                    />
                    <TextField
                      label="Card 4 Label"
                      value={data.metrics.docsLabel}
                      onChange={(v) =>
                        onDataChange({ ...data, metrics: { ...data.metrics, docsLabel: v } })
                      }
                    />
                  </div>
                  <SaveButton
                    saving={saving}
                    label="Save Hero Stats"
                    onClick={() => handleSaveAction(() => saveMetrics(data.metrics), 'Hero Stats')}
                  />
                </div>
              )}

              {/* 01-04 PROCESS CARDS */}
              {tab === 'process' && (
                <div className="space-y-5">
                  {data.processCards.map((card, idx) => (
                    <div
                      key={card.id}
                      className="rounded-xl border border-[#E5E7EB] bg-[#FAFBFB] p-4 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-extrabold text-[#064A36]">
                          Card {card.number} — {card.title}
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            handleSaveAction(async () => {
                              await deleteCmsDoc('processCards', card.id);
                              onDataChange({
                                ...data,
                                processCards: data.processCards.filter((c) => c.id !== card.id),
                              });
                            }, `${card.title} deleted —`)
                          }
                          className="text-xs font-semibold text-red-600 hover:underline inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Delete
                        </button>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-3">
                        <TextField
                          label="Number (e.g. 01)"
                          value={card.number}
                          onChange={(v) => updateProcess(data, onDataChange, idx, { number: v })}
                        />
                        <TextField
                          label="Title"
                          value={card.title}
                          onChange={(v) => updateProcess(data, onDataChange, idx, { title: v })}
                        />
                        <TextField
                          label="Badge"
                          value={card.badge}
                          onChange={(v) => updateProcess(data, onDataChange, idx, { badge: v })}
                        />
                      </div>

                      <TextAreaField
                        label="Quote"
                        value={card.quote}
                        onChange={(v) => updateProcess(data, onDataChange, idx, { quote: v })}
                      />

                      <TextAreaField
                        label="Bullet Points (one per line)"
                        value={card.bullets.join('\n')}
                        onChange={(v) =>
                          updateProcess(data, onDataChange, idx, {
                            bullets: v.split('\n').filter(Boolean),
                          })
                        }
                      />

                      <ImagePickerField
                        label="Background Photo (inside top header strip)"
                        value={card.bgImage}
                        folder="process"
                        onChange={(v) => updateProcess(data, onDataChange, idx, { bgImage: v })}
                      />

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#374151]">
                          <input
                            type="checkbox"
                            checked={card.featured}
                            onChange={(e) =>
                              updateProcess(data, onDataChange, idx, {
                                featured: e.target.checked,
                              })
                            }
                            className="accent-[#0D7A5F]"
                          />
                          Highlight with green border
                        </label>
                        <SaveButton
                          saving={saving}
                          label="Save Card"
                          compact
                          onClick={() => handleSaveAction(() => saveProcessCard(card), card.title)}
                        />
                      </div>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      const next: ProcessCardData = {
                        id: `process-${Date.now()}`,
                        number: String(data.processCards.length + 1).padStart(2, '0'),
                        title: 'New Role',
                        quote: 'Add your quote here.',
                        bullets: ['Deliverable one', 'Deliverable two'],
                        badge: 'Custom',
                        targetId: 'commercial',
                        icon: 'camera',
                        bgImage: '',
                        featured: false,
                        order: data.processCards.length,
                      };
                      onDataChange({ ...data, processCards: [...data.processCards, next] });
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-[#0D7A5F] px-4 py-2 text-xs font-bold text-[#0D7A5F] hover:bg-[#ECFDF5] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Process Card
                  </button>
                </div>
              )}

              {/* ORGANIZATIONS */}
              {tab === 'orgs' && (
                <div className="space-y-4">
                  {data.organizations.map((org, idx) => (
                    <div key={org.id} className="rounded-xl border border-[#E5E7EB] bg-[#FAFBFB] p-4 space-y-3">
                      <div className="grid gap-3 sm:grid-cols-3">
                        <TextField
                          label="Organization Name"
                          value={org.name}
                          onChange={(v) => {
                            const next = [...data.organizations];
                            next[idx] = { ...org, name: v };
                            onDataChange({ ...data, organizations: next });
                          }}
                        />
                        <TextField
                          label="Sublabel"
                          value={org.sublabel}
                          onChange={(v) => {
                            const next = [...data.organizations];
                            next[idx] = { ...org, sublabel: v };
                            onDataChange({ ...data, organizations: next });
                          }}
                        />
                        <TextField
                          label="Monogram"
                          value={org.monogram}
                          onChange={(v) => {
                            const next = [...data.organizations];
                            next[idx] = { ...org, monogram: v.slice(0, 6) };
                            onDataChange({ ...data, organizations: next });
                          }}
                        />
                      </div>
                      <ImagePickerField
                        label="Logo Image (optional)"
                        value={org.logoUrl}
                        folder="logos"
                        onChange={(v) => {
                          const next = [...data.organizations];
                          next[idx] = { ...org, logoUrl: v };
                          onDataChange({ ...data, organizations: next });
                        }}
                      />
                      <div className="flex justify-between items-center">
                        <button
                          type="button"
                          onClick={() =>
                            handleSaveAction(async () => {
                              await deleteCmsDoc('organizations', org.id);
                              onDataChange({
                                ...data,
                                organizations: data.organizations.filter((o) => o.id !== org.id),
                              });
                            }, `${org.name} removed —`)
                          }
                          className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                        >
                          Remove
                        </button>
                        <SaveButton
                          saving={saving}
                          label="Save"
                          compact
                          onClick={() => handleSaveAction(() => saveOrganization(org), org.name)}
                        />
                      </div>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      const next: OrganizationData = {
                        id: `org-${Date.now()}`,
                        name: 'New Partner',
                        sublabel: 'Client Project',
                        monogram: 'NP',
                        logoUrl: '',
                        order: data.organizations.length,
                      };
                      onDataChange({ ...data, organizations: [...data.organizations, next] });
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-[#0D7A5F] px-4 py-2 text-xs font-bold text-[#0D7A5F] hover:bg-[#ECFDF5] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Organization
                  </button>
                </div>
              )}

              {/* SCRIPTS */}
              {tab === 'scripts' && (
                <div className="space-y-4">
                  {data.scripts.map((scr, idx) => (
                    <div key={scr.id} className="rounded-xl border border-[#E5E7EB] bg-[#FAFBFB] p-4 space-y-3">
                      <div className="grid gap-3 sm:grid-cols-2">
                        <TextField
                          label="Tag (e.g. কমার্শিয়াল)"
                          value={scr.tag}
                          onChange={(v) => {
                            const next = [...data.scripts];
                            next[idx] = { ...scr, tag: v };
                            onDataChange({ ...data, scripts: next });
                          }}
                        />
                        <TextField
                          label="Script Title"
                          value={scr.title}
                          onChange={(v) => {
                            const next = [...data.scripts];
                            next[idx] = { ...scr, title: v };
                            onDataChange({ ...data, scripts: next });
                          }}
                        />
                      </div>
                      <TextAreaField
                        label="Short Excerpt"
                        value={scr.excerpt}
                        onChange={(v) => {
                          const next = [...data.scripts];
                          next[idx] = { ...scr, excerpt: v };
                          onDataChange({ ...data, scripts: next });
                        }}
                      />
                      <div className="flex justify-between items-center">
                        <button
                          type="button"
                          onClick={() =>
                            handleSaveAction(async () => {
                              await deleteCmsDoc('scripts', scr.id);
                              onDataChange({
                                ...data,
                                scripts: data.scripts.filter((s) => s.id !== scr.id),
                              });
                            }, 'Script removed —')
                          }
                          className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                        >
                          Remove
                        </button>
                        <SaveButton
                          saving={saving}
                          label="Save Script"
                          compact
                          onClick={() => handleSaveAction(() => saveScript(scr), scr.title)}
                        />
                      </div>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      const next: ScriptData = {
                        id: `script-${Date.now()}`,
                        tag: 'কমার্শিয়াল',
                        title: 'নতুন স্ক্রিপ্ট শিরোনাম',
                        duration: '00:45',
                        client: 'Client Brand',
                        excerpt: 'এখানে স্ক্রিপ্টের সংক্ষিপ্ত বিবরণ লিখুন।',
                        scenes: [
                          {
                            label: 'দৃশ্য ০১ — হুক',
                            visual: 'ভিজ্যুয়াল বর্ণনা',
                            voiceover: 'ভয়েসওভার সংলাপ',
                          },
                        ],
                        featured: false,
                        order: data.scripts.length,
                      };
                      onDataChange({ ...data, scripts: [...data.scripts, next] });
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-[#0D7A5F] px-4 py-2 text-xs font-bold text-[#0D7A5F] hover:bg-[#ECFDF5] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Script
                  </button>
                </div>
              )}

              {/* VIDEOS */}
              {tab === 'videos' && (
                <div className="space-y-4">
                  {data.videos.map((vid, idx) => (
                    <div key={vid.id} className="rounded-xl border border-[#E5E7EB] bg-[#FAFBFB] p-4 space-y-3">
                      <div className="grid gap-3 sm:grid-cols-3">
                        <TextField
                          label="Title"
                          value={vid.title}
                          onChange={(v) => updateVideo(data, onDataChange, idx, { title: v })}
                        />
                        <TextField
                          label="Subtitle"
                          value={vid.subtitle}
                          onChange={(v) => updateVideo(data, onDataChange, idx, { subtitle: v })}
                        />
                        <div>
                          <label className="block text-xs font-bold text-[#0B192C] mb-1">
                            Section
                          </label>
                          <select
                            value={vid.section}
                            onChange={(e) =>
                              updateVideo(data, onDataChange, idx, {
                                section: e.target.value as VideoData['section'],
                                ratio: e.target.value === 'commercial' ? '9:16' : '16:9',
                              })
                            }
                            className="w-full rounded-lg border border-[#D1D5DB] bg-white px-3 py-2 text-xs"
                          >
                            <option value="commercial">Commercial (9:16)</option>
                            <option value="explainer">Explainer / SaaS (16:9)</option>
                            <option value="documentary">Documentary (16:9)</option>
                          </select>
                        </div>
                      </div>
                      <TextField
                        label="My Role Line"
                        value={vid.role}
                        onChange={(v) => updateVideo(data, onDataChange, idx, { role: v })}
                      />
                      <ImagePickerField
                        label="Thumbnail Image"
                        value={vid.image ?? ''}
                        folder="videos"
                        onChange={(v) => updateVideo(data, onDataChange, idx, { image: v })}
                      />
                      <TextField
                        label="Video URL (YouTube / Drive / MP4 optional)"
                        value={vid.videoUrl}
                        onChange={(v) => updateVideo(data, onDataChange, idx, { videoUrl: v })}
                      />
                      <div className="flex justify-between items-center">
                        <button
                          type="button"
                          onClick={() =>
                            handleSaveAction(async () => {
                              await deleteCmsDoc('portfolioVideos', vid.id);
                              onDataChange({
                                ...data,
                                videos: data.videos.filter((x) => x.id !== vid.id),
                              });
                            }, 'Video removed —')
                          }
                          className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                        >
                          Remove
                        </button>
                        <SaveButton
                          saving={saving}
                          label="Save Video"
                          compact
                          onClick={() => handleSaveAction(() => saveVideo(vid), vid.title)}
                        />
                      </div>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      const next: VideoData = {
                        id: `vid-${Date.now()}`,
                        section: 'commercial',
                        title: 'New Video Project',
                        subtitle: 'Product commercial',
                        role: 'Script · Cinematography · Editing',
                        category: 'Commercial',
                        ratio: '9:16',
                        duration: '00:45',
                        durationSec: 45,
                        image: '',
                        imageAlt: 'Video thumbnail',
                        videoUrl: '',
                        badgeText: 'COMMERCIAL',
                        description: 'Add project description here.',
                        order: data.videos.length,
                      };
                      onDataChange({ ...data, videos: [...data.videos, next] });
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-[#0D7A5F] px-4 py-2 text-xs font-bold text-[#0D7A5F] hover:bg-[#ECFDF5] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Video Card
                  </button>
                </div>
              )}

              {/* GALLERY */}
              {tab === 'gallery' && (
                <div className="space-y-4">
                  {data.gallery.map((item, idx) => (
                    <div key={item.id} className="rounded-xl border border-[#E5E7EB] bg-[#FAFBFB] p-4 space-y-3">
                      <div className="grid gap-3 sm:grid-cols-3">
                        <TextField
                          label="Title"
                          value={item.title}
                          onChange={(v) => {
                            const next = [...data.gallery];
                            next[idx] = { ...item, title: v };
                            onDataChange({ ...data, gallery: next });
                          }}
                        />
                        <TextField
                          label="Location"
                          value={item.location}
                          onChange={(v) => {
                            const next = [...data.gallery];
                            next[idx] = { ...item, location: v };
                            onDataChange({ ...data, gallery: next });
                          }}
                        />
                        <div>
                          <label className="block text-xs font-bold text-[#0B192C] mb-1">
                            Type
                          </label>
                          <select
                            value={item.type}
                            onChange={(e) => {
                              const next = [...data.gallery];
                              next[idx] = {
                                ...item,
                                type: e.target.value as GalleryData['type'],
                              };
                              onDataChange({ ...data, gallery: next });
                            }}
                            className="w-full rounded-lg border border-[#D1D5DB] bg-white px-3 py-2 text-xs"
                          >
                            <option value="photo">Photo</option>
                            <option value="video">Video</option>
                          </select>
                        </div>
                      </div>
                      <ImagePickerField
                        label="Gallery Image"
                        value={item.image}
                        folder="gallery"
                        onChange={(v) => {
                          const next = [...data.gallery];
                          next[idx] = { ...item, image: v };
                          onDataChange({ ...data, gallery: next });
                        }}
                      />
                      <div className="flex justify-between items-center">
                        <button
                          type="button"
                          onClick={() =>
                            handleSaveAction(async () => {
                              await deleteCmsDoc('galleryItems', item.id);
                              onDataChange({
                                ...data,
                                gallery: data.gallery.filter((g) => g.id !== item.id),
                              });
                            }, 'Gallery item removed —')
                          }
                          className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                        >
                          Remove
                        </button>
                        <SaveButton
                          saving={saving}
                          label="Save Item"
                          compact
                          onClick={() => handleSaveAction(() => saveGalleryItem(item), item.title)}
                        />
                      </div>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      const next: GalleryData = {
                        id: `cine-${Date.now()}`,
                        title: 'New Cinematography Frame',
                        type: 'photo',
                        location: 'Dhaka',
                        image: '',
                        imageAlt: 'Cinematography photo',
                        note: 'Shot on location.',
                        order: data.gallery.length,
                      };
                      onDataChange({ ...data, gallery: [...data.gallery, next] });
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-[#0D7A5F] px-4 py-2 text-xs font-bold text-[#0D7A5F] hover:bg-[#ECFDF5] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Gallery Item
                  </button>
                </div>
              )}

              {/* SERVICES */}
              {tab === 'services' && (
                <div className="space-y-4">
                  {data.services.map((svc, idx) => (
                    <div key={svc.id} className="rounded-xl border border-[#E5E7EB] bg-[#FAFBFB] p-4 space-y-3">
                      <div className="grid gap-3 sm:grid-cols-2">
                        <TextField
                          label="Service Title"
                          value={svc.title}
                          onChange={(v) => {
                            const next = [...data.services];
                            next[idx] = { ...svc, title: v };
                            onDataChange({ ...data, services: next });
                          }}
                        />
                        <TextField
                          label="Description"
                          value={svc.desc}
                          onChange={(v) => {
                            const next = [...data.services];
                            next[idx] = { ...svc, desc: v };
                            onDataChange({ ...data, services: next });
                          }}
                        />
                      </div>
                      <div className="flex justify-between items-center">
                        <button
                          type="button"
                          onClick={() =>
                            handleSaveAction(async () => {
                              await deleteCmsDoc('services', svc.id);
                              onDataChange({
                                ...data,
                                services: data.services.filter((s) => s.id !== svc.id),
                              });
                            }, 'Service removed —')
                          }
                          className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                        >
                          Remove
                        </button>
                        <SaveButton
                          saving={saving}
                          label="Save Service"
                          compact
                          onClick={() => handleSaveAction(() => saveServiceItem(svc), svc.title)}
                        />
                      </div>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      const next: ServiceData = {
                        id: `service-${Date.now()}`,
                        title: 'New Service',
                        desc: 'Short service description.',
                        icon: 'clapper',
                        featured: false,
                        order: data.services.length,
                      };
                      onDataChange({ ...data, services: [...data.services, next] });
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-[#0D7A5F] px-4 py-2 text-xs font-bold text-[#0D7A5F] hover:bg-[#ECFDF5] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Service
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function updateProcess(
  data: FullSiteData,
  onDataChange: (next: FullSiteData) => void,
  idx: number,
  patch: Partial<ProcessCardData>
) {
  const next = [...data.processCards];
  next[idx] = { ...next[idx], ...patch };
  onDataChange({ ...data, processCards: next });
}

function updateVideo(
  data: FullSiteData,
  onDataChange: (next: FullSiteData) => void,
  idx: number,
  patch: Partial<VideoData>
) {
  const next = [...data.videos];
  next[idx] = { ...next[idx], ...patch };
  onDataChange({ ...data, videos: next });
}

function TextField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="block text-xs font-bold text-[#0B192C] mb-1">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-[#D1D5DB] bg-white px-3 py-2 text-xs text-[#0B192C] focus:border-[#0D7A5F] focus:outline-none"
      />
    </div>
  );
}

function TextAreaField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="block text-xs font-bold text-[#0B192C] mb-1">{label}</label>
      <textarea
        rows={2}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-[#D1D5DB] bg-white px-3 py-2 text-xs text-[#0B192C] focus:border-[#0D7A5F] focus:outline-none resize-y"
      />
    </div>
  );
}

function SaveButton({
  saving,
  label,
  onClick,
  compact = false,
}: {
  saving: boolean;
  label: string;
  onClick: () => void;
  compact?: boolean;
}) {
  return (
    <button
      type="button"
      disabled={saving}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0D7A5F] font-bold text-white hover:bg-[#0B664F] disabled:opacity-50 transition-colors cursor-pointer ${
        compact ? 'px-3.5 py-1.5 text-xs' : 'w-full px-5 py-2.5 text-sm'
      }`}
    >
      <Save className="h-3.5 w-3.5" />
      {saving ? 'Saving...' : label}
    </button>
  );
}
