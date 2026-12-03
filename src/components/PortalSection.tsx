import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Eye,
  EyeOff,
  Printer,
  RotateCcw,
} from 'lucide-react';
import {
  INSTITUTION_SUGGESTIONS,
  PROGRAMME_OPTIONS,
  PROGRAMME_SESSIONS,
  type VisitorRegistration,
} from '../data/openDayData';

export type PortalTab = 'register' | 'login' | 'feedback';

interface PortalSectionProps {
  activeTab: PortalTab;
  onTabChange: (tab: PortalTab) => void;
  selectedSessionIds: string[];
}

const STORAGE_KEY = 'lgu_cs_openday_2026_registrations';

function readStoredRegistrations(): VisitorRegistration[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as VisitorRegistration[]) : [];
  } catch {
    return [];
  }
}

function saveRegistration(entry: VisitorRegistration) {
  try {
    const existing = readStoredRegistrations().filter(
      (item) => item.email.toLowerCase() !== entry.email.toLowerCase()
    );
    localStorage.setItem(STORAGE_KEY, JSON.stringify([entry, ...existing]));
  } catch {
    // Ignore storage quota errors in restricted browsing contexts
  }
}

function PassBarcode({ seed }: { seed: string }) {
  const bars = Array.from({ length: 24 }, (_, idx) => {
    const code = seed.charCodeAt(idx % Math.max(1, seed.length)) || 65;
    const width = (code + idx) % 3 === 0 ? 3 : (code + idx) % 2 === 0 ? 2 : 1;
    return width;
  });

  return (
    <svg
      viewBox="0 0 120 26"
      className="w-32 h-7 text-ink"
      role="img"
      aria-label="Visitor pass verification code pattern"
    >
      {bars.reduce<{ x: number; els: React.ReactNode[] }>(
        (acc, w, idx) => {
          const rect = (
            <rect
              key={idx}
              x={acc.x}
              y={0}
              width={w}
              height={26}
              fill="currentColor"
              opacity={idx % 4 === 0 ? 0.9 : 0.75}
            />
          );
          return { x: acc.x + w + 2.5, els: [...acc.els, rect] };
        },
        { x: 0, els: [] }
      ).els}
    </svg>
  );
}

export function PortalSection({
  activeTab,
  onTabChange,
  selectedSessionIds,
}: PortalSectionProps) {
  const [fullname, setFullname] = useState('');
  const [rollno, setRollno] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [institution, setInstitution] = useState('');
  const [programme, setProgramme] = useState('bscs');
  const [attending, setAttending] = useState<'student' | 'teacher' | 'guest'>('student');
  const [sessions, setSessions] = useState<('morning' | 'afternoon')[]>(['morning']);
  const [visitdate, setVisitdate] = useState('2026-12-15');
  const [arrival, setArrival] = useState('09:00');
  const [guests, setGuests] = useState(0);
  const [access, setAccess] = useState('');
  const [regError, setRegError] = useState<string | null>(null);
  const [activePass, setActivePass] = useState<VisitorRegistration | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginStatus, setLoginStatus] = useState<{
    type: 'success' | 'error';
    message: string;
    matchedPass?: VisitorRegistration;
  } | null>(null);

  const [fbName, setFbName] = useState('');
  const [fbEmail, setFbEmail] = useState('');
  const [fbMessage, setFbMessage] = useState('');
  const [fbSubmitted, setFbSubmitted] = useState<{
    name: string;
    email: string;
    message: string;
  } | null>(null);
  const [fbError, setFbError] = useState<string | null>(null);

  useEffect(() => {
    const hasMorning = PROGRAMME_SESSIONS.some(
      (s) => s.block === 'Morning' && selectedSessionIds.includes(s.id)
    );
    const hasAfternoon = PROGRAMME_SESSIONS.some(
      (s) => s.block === 'Afternoon' && selectedSessionIds.includes(s.id)
    );
    const nextBlocks: ('morning' | 'afternoon')[] = [];
    if (hasMorning) nextBlocks.push('morning');
    if (hasAfternoon) nextBlocks.push('afternoon');
    if (nextBlocks.length > 0) {
      setSessions(nextBlocks);
    }
  }, [selectedSessionIds]);

  const toggleSession = (block: 'morning' | 'afternoon') => {
    setSessions((prev) =>
      prev.includes(block) ? prev.filter((item) => item !== block) : [...prev, block]
    );
  };

  const handleRegistrationReset = () => {
    setFullname('');
    setRollno('');
    setEmail('');
    setMobile('');
    setInstitution('');
    setProgramme('bscs');
    setAttending('student');
    setSessions(['morning']);
    setVisitdate('2026-12-15');
    setArrival('09:00');
    setGuests(0);
    setAccess('');
    setRegError(null);
  };

  const handleRegistrationSubmit = (e: FormEvent) => {
    e.preventDefault();
    setRegError(null);

    const trimmedName = fullname.trim();
    const trimmedRoll = rollno.trim();
    const trimmedEmail = email.trim();
    const trimmedMobile = mobile.trim();

    if (trimmedName.length < 3) {
      setRegError('Please enter your full name (at least 3 characters).');
      return;
    }
    if (!/^[A-Za-z0-9-]{2,20}$/.test(trimmedRoll)) {
      setRegError('Roll number must be 2 to 20 letters, digits, or hyphens (for example, 233).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setRegError('Please enter a valid email address.');
      return;
    }
    if (!/^[0-9]{11}$/.test(trimmedMobile)) {
      setRegError('Mobile number must contain exactly 11 digits (e.g. 03001234567).');
      return;
    }
    if (sessions.length === 0) {
      setRegError('Please select at least one session block (Morning or Afternoon).');
      return;
    }

    const passCode = `LGU-CS-${trimmedRoll.toUpperCase()}-2026`;
    const registration: VisitorRegistration = {
      passCode,
      fullname: trimmedName,
      rollno: trimmedRoll,
      email: trimmedEmail,
      mobile: trimmedMobile,
      institution: institution.trim() || 'Lahore Garrison University',
      programme,
      attending,
      sessions,
      selectedSessionIds,
      visitdate,
      arrival,
      guests: Number.isNaN(guests) ? 0 : guests,
      access: access.trim(),
      createdAt: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };

    saveRegistration(registration);
    setActivePass(registration);
  };

  const handleCopyPassCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoginStatus(null);

    const trimmedEmail = loginEmail.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setLoginStatus({ type: 'error', message: 'Enter a valid email address to look up your pass.' });
      return;
    }
    if (loginPassword.trim().length < 4) {
      setLoginStatus({
        type: 'error',
        message: 'Enter your visitor access password (at least 4 characters).',
      });
      return;
    }

    const stored = readStoredRegistrations();
    const matched = stored.find((item) => item.email.toLowerCase() === trimmedEmail);

    if (matched) {
      setLoginStatus({
        type: 'success',
        message: `Pass retrieved for ${matched.fullname}.`,
        matchedPass: matched,
      });
      setActivePass(matched);
    } else {
      setLoginStatus({
        type: 'error',
        message:
          'No registration found for this email. Complete New Registration first to issue your Visitor Pass.',
      });
    }
  };

  const handleFeedbackSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFbError(null);

    if (fbName.trim().length < 2) {
      setFbError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fbEmail.trim())) {
      setFbError('Please enter a valid email address.');
      return;
    }
    if (fbMessage.trim().length < 8) {
      setFbError('Please enter a message of at least 8 characters.');
      return;
    }

    setFbSubmitted({
      name: fbName.trim(),
      email: fbEmail.trim(),
      message: fbMessage.trim(),
    });
    setFbName('');
    setFbEmail('');
    setFbMessage('');
  };

  const programmeLabel = (val: string) =>
    PROGRAMME_OPTIONS.find((opt) => opt.value === val)?.label ?? val;

  const previewPass = activePass ?? {
    passCode: rollno.trim() ? `LGU-CS-${rollno.trim().toUpperCase()}-2026` : 'LGU-CS-DRAFT-2026',
    fullname: fullname.trim() || 'Prospective Visitor',
    rollno: rollno.trim() || '233',
    email: email.trim() || 'visitor@lgu.edu.pk',
    mobile: mobile.trim() || '03000000000',
    institution: institution.trim() || 'Lahore Garrison University',
    programme,
    attending,
    sessions,
    selectedSessionIds,
    visitdate,
    arrival,
    guests,
    access,
    createdAt: '15 Dec 2026',
  };

  const itineraryTitles = PROGRAMME_SESSIONS.filter((s) =>
    previewPass.selectedSessionIds.includes(s.id)
  );

  const inputClass =
    'mt-1.5 block w-full px-3.5 py-2.5 text-sm text-ink bg-canvas border border-line rounded-lg transition-colors duration-150 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/15';

  return (
    <section id="portal" className="bg-canvas">
      <div className="max-w-6xl mx-auto px-6 py-16 lg:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 no-print">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent mb-2">
              04. Visitor Desk &amp; Entry Pass
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight">
              Register &amp; Enquiries
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Visitor portal sections"
            className="inline-flex items-center gap-1 p-1 bg-panel border border-line rounded-lg self-start md:self-auto"
          >
            {(
              [
                { id: 'register', label: 'New Registration' },
                { id: 'login', label: 'Returning Visitor' },
                { id: 'feedback', label: 'Contact & Feedback' },
              ] as const
            ).map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onTabChange(tab.id)}
                  className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-accent ${
                    selected
                      ? 'bg-canvas text-ink shadow-xs border border-line'
                      : 'text-ink-muted hover:text-ink border border-transparent'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Forms Workspace */}
          <div className="lg:col-span-7 bg-panel border border-line rounded-xl p-6 sm:p-8 no-print">
            {activeTab === 'register' && (
              <>
                {activePass ? (
                  <div className="space-y-6">
                    <div className="flex items-start gap-3 p-4 rounded-lg bg-canvas border border-line">
                      <CheckCircle2
                        className="w-5 h-5 text-accent shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-semibold text-ink">
                          Official Entry Pass Issued
                        </p>
                        <p className="text-xs text-ink-muted mt-0.5">
                          Your registration is saved. Present your digital pass at CS Block
                          reception on arrival.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => window.print()}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-accent hover:bg-accent-dark rounded-lg transition-colors duration-150 cursor-pointer"
                      >
                        <Printer className="w-4 h-4" aria-hidden="true" />
                        Print pass
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopyPassCode(activePass.passCode)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-ink bg-canvas border border-line hover:border-ink rounded-lg transition-colors duration-150 cursor-pointer"
                      >
                        {copiedCode ? (
                          <>
                            <Check className="w-4 h-4 text-accent" aria-hidden="true" />
                            Copied code
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" aria-hidden="true" />
                            Copy pass code
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setActivePass(null);
                          handleRegistrationReset();
                        }}
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-ink-muted hover:text-ink transition-colors duration-150 cursor-pointer"
                      >
                        <RotateCcw className="w-4 h-4" aria-hidden="true" />
                        Register another visitor
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleRegistrationSubmit} noValidate className="space-y-8">
                    {regError && (
                      <div
                        role="alert"
                        className="flex items-start gap-2.5 p-3.5 rounded-lg border border-red-300 bg-red-50 text-red-900 text-sm"
                      >
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{regError}</span>
                      </div>
                    )}

                    <fieldset className="space-y-5">
                      <legend className="font-display text-xl font-bold text-ink pb-3 border-b border-line w-full">
                        Visitor Details
                      </legend>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="fullname"
                            className="block text-xs font-semibold uppercase tracking-wider text-ink-muted"
                          >
                            Full name *
                          </label>
                          <input
                            type="text"
                            id="fullname"
                            name="fullname"
                            required
                            minLength={3}
                            maxLength={60}
                            value={fullname}
                            onChange={(e) => setFullname(e.target.value)}
                            placeholder="e.g. Hamza Tariq"
                            className={inputClass}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="rollno"
                            className="block text-xs font-semibold uppercase tracking-wider text-ink-muted"
                          >
                            Roll number *
                          </label>
                          <input
                            type="text"
                            id="rollno"
                            name="rollno"
                            required
                            value={rollno}
                            onChange={(e) => setRollno(e.target.value)}
                            placeholder="e.g. 233"
                            className={inputClass}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="email"
                            className="block text-xs font-semibold uppercase tracking-wider text-ink-muted"
                          >
                            Email address *
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="student@lgu.edu.pk"
                            className={inputClass}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="mobile"
                            className="block text-xs font-semibold uppercase tracking-wider text-ink-muted"
                          >
                            Mobile (11 digits) *
                          </label>
                          <input
                            type="tel"
                            id="mobile"
                            name="mobile"
                            required
                            pattern="[0-9]{11}"
                            value={mobile}
                            onChange={(e) => setMobile(e.target.value)}
                            placeholder="03001234567"
                            className={inputClass}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="institution"
                            className="block text-xs font-semibold uppercase tracking-wider text-ink-muted"
                          >
                            Institution
                          </label>
                          <input
                            type="text"
                            id="institution"
                            name="institution"
                            list="institutions-list"
                            value={institution}
                            onChange={(e) => setInstitution(e.target.value)}
                            placeholder="Lahore Garrison University"
                            className={inputClass}
                          />
                          <datalist id="institutions-list">
                            {INSTITUTION_SUGGESTIONS.map((item) => (
                              <option key={item} value={item} />
                            ))}
                          </datalist>
                        </div>

                        <div>
                          <label
                            htmlFor="programme-select"
                            className="block text-xs font-semibold uppercase tracking-wider text-ink-muted"
                          >
                            Programme of interest
                          </label>
                          <select
                            id="programme-select"
                            name="programme"
                            value={programme}
                            onChange={(e) => setProgramme(e.target.value)}
                            className={inputClass}
                          >
                            {PROGRAMME_OPTIONS.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </fieldset>

                    <fieldset className="space-y-5">
                      <legend className="font-display text-xl font-bold text-ink pb-3 border-b border-line w-full">
                        Visit Preferences
                      </legend>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div role="group" aria-labelledby="attending-lbl">
                          <span
                            id="attending-lbl"
                            className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2.5"
                          >
                            Attending as *
                          </span>
                          <div className="flex flex-wrap gap-4">
                            {(['student', 'teacher', 'guest'] as const).map((role) => (
                              <label
                                key={role}
                                className="inline-flex items-center gap-2 text-sm text-ink cursor-pointer"
                              >
                                <input
                                  type="radio"
                                  name="attending"
                                  value={role}
                                  checked={attending === role}
                                  onChange={() => setAttending(role)}
                                  className="accent-accent w-4 h-4"
                                />
                                <span className="capitalize">{role}</span>
                              </label>
                            ))}
                          </div>
                        </div>

                        <div role="group" aria-labelledby="sessions-lbl">
                          <span
                            id="sessions-lbl"
                            className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2.5"
                          >
                            Sessions *
                          </span>
                          <div className="flex flex-wrap gap-4">
                            {(['morning', 'afternoon'] as const).map((block) => (
                              <label
                                key={block}
                                className="inline-flex items-center gap-2 text-sm text-ink cursor-pointer"
                              >
                                <input
                                  type="checkbox"
                                  name="sessions"
                                  value={block}
                                  checked={sessions.includes(block)}
                                  onChange={() => toggleSession(block)}
                                  className="accent-accent w-4 h-4"
                                />
                                <span className="capitalize">{block}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                        <div>
                          <label
                            htmlFor="visitdate"
                            className="block text-xs font-semibold uppercase tracking-wider text-ink-muted"
                          >
                            Visit date
                          </label>
                          <input
                            type="date"
                            id="visitdate"
                            name="visitdate"
                            min="2026-12-15"
                            max="2026-12-16"
                            value={visitdate}
                            onChange={(e) => setVisitdate(e.target.value)}
                            className={inputClass}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="arrival"
                            className="block text-xs font-semibold uppercase tracking-wider text-ink-muted"
                          >
                            Arrival (09:00 – 16:00)
                          </label>
                          <input
                            type="time"
                            id="arrival"
                            name="arrival"
                            min="09:00"
                            max="16:00"
                            value={arrival}
                            onChange={(e) => setArrival(e.target.value)}
                            className={inputClass}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="guests"
                            className="block text-xs font-semibold uppercase tracking-wider text-ink-muted"
                          >
                            Extra guests (0 – 3)
                          </label>
                          <input
                            type="number"
                            id="guests"
                            name="guests"
                            min={0}
                            max={3}
                            value={guests}
                            onChange={(e) => setGuests(Number(e.target.value))}
                            className={inputClass}
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="access"
                          className="block text-xs font-semibold uppercase tracking-wider text-ink-muted"
                        >
                          Access requirements
                        </label>
                        <textarea
                          id="access"
                          name="access"
                          rows={2}
                          value={access}
                          onChange={(e) => setAccess(e.target.value)}
                          placeholder="Optional mobility, seating, or laboratory tour notes"
                          className={inputClass}
                        />
                      </div>
                    </fieldset>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <button
                        type="submit"
                        className="px-6 py-3 text-sm font-semibold text-white bg-accent hover:bg-accent-dark rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        Issue Entry Pass
                      </button>
                      <button
                        type="button"
                        onClick={handleRegistrationReset}
                        className="px-5 py-3 text-sm font-semibold text-ink bg-canvas border border-line hover:border-ink rounded-lg transition-colors duration-150 cursor-pointer"
                      >
                        Reset
                      </button>
                    </div>
                  </form>
                )}
              </>
            )}

            {activeTab === 'login' && (
              <form onSubmit={handleLoginSubmit} noValidate className="space-y-6">
                <div className="pb-3 border-b border-line">
                  <h3 className="font-display text-xl font-bold text-ink">
                    Returning Visitor Pass Lookup
                  </h3>
                  <p className="text-sm text-ink-muted mt-1">
                    Sign in with your registered email to view your issued Open Day pass.
                  </p>
                </div>

                {loginStatus && (
                  <div
                    role="status"
                    className={`flex items-start gap-2.5 p-3.5 rounded-lg border text-sm ${
                      loginStatus.type === 'success'
                        ? 'border-accent/30 bg-canvas text-ink'
                        : 'border-red-300 bg-red-50 text-red-900'
                    }`}
                  >
                    {loginStatus.type === 'success' ? (
                      <CheckCircle2
                        className="w-4 h-4 text-accent shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    ) : (
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                    <span>{loginStatus.message}</span>
                  </div>
                )}

                <div className="space-y-4 max-w-md">
                  <div>
                    <label
                      htmlFor="login-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-ink-muted"
                    >
                      Email address
                    </label>
                    <input
                      type="email"
                      id="login-email"
                      name="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="student@lgu.edu.pk"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="login-password"
                      className="block text-xs font-semibold uppercase tracking-wider text-ink-muted"
                    >
                      Password
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        id="login-password"
                        name="password"
                        required
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        className={`${inputClass} pr-10`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-ink-muted hover:text-ink cursor-pointer"
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <Eye className="w-4 h-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-2.5 text-sm font-semibold text-white bg-accent hover:bg-accent-dark rounded-lg transition-colors duration-150 cursor-pointer"
                  >
                    Retrieve pass
                  </button>
                </div>
              </form>
            )}

            {activeTab === 'feedback' && (
              <>
                {fbSubmitted ? (
                  <div className="space-y-5">
                    <div className="flex items-start gap-3 p-4 rounded-lg bg-canvas border border-line">
                      <CheckCircle2
                        className="w-5 h-5 text-accent shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-semibold text-ink">
                          Message received by the CS Open Day desk
                        </p>
                        <p className="text-xs text-ink-muted mt-1">
                          Thank you, {fbSubmitted.name}. A reply will be sent to{' '}
                          <span className="font-medium text-ink">{fbSubmitted.email}</span>.
                        </p>
                      </div>
                    </div>

                    <div className="p-4 rounded-lg border border-line bg-canvas text-sm text-ink-muted">
                      <p className="text-xs uppercase tracking-widest text-ink-muted mb-1">
                        Submitted enquiry
                      </p>
                      <p className="text-ink">{fbSubmitted.message}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setFbSubmitted(null)}
                      className="px-5 py-2.5 text-sm font-semibold text-ink bg-canvas border border-line hover:border-ink rounded-lg transition-colors duration-150 cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleFeedbackSubmit} noValidate className="space-y-5">
                    <div className="pb-3 border-b border-line">
                      <h3 className="font-display text-xl font-bold text-ink">
                        Contact &amp; Feedback
                      </h3>
                      <p className="text-sm text-ink-muted mt-1">
                        Send questions about campus tours, admission counselling, or accessibility.
                      </p>
                    </div>

                    {fbError && (
                      <div
                        role="alert"
                        className="flex items-start gap-2.5 p-3.5 rounded-lg border border-red-300 bg-red-50 text-red-900 text-sm"
                      >
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{fbError}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="fb-name"
                          className="block text-xs font-semibold uppercase tracking-wider text-ink-muted"
                        >
                          Name *
                        </label>
                        <input
                          type="text"
                          id="fb-name"
                          name="name"
                          required
                          value={fbName}
                          onChange={(e) => setFbName(e.target.value)}
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="fb-email"
                          className="block text-xs font-semibold uppercase tracking-wider text-ink-muted"
                        >
                          Email *
                        </label>
                        <input
                          type="email"
                          id="fb-email"
                          name="email"
                          required
                          value={fbEmail}
                          onChange={(e) => setFbEmail(e.target.value)}
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="fb-message"
                        className="block text-xs font-semibold uppercase tracking-wider text-ink-muted"
                      >
                        Message *
                      </label>
                      <textarea
                        id="fb-message"
                        name="message"
                        rows={4}
                        required
                        value={fbMessage}
                        onChange={(e) => setFbMessage(e.target.value)}
                        className={inputClass}
                      />
                    </div>

                    <button
                      type="submit"
                      className="px-6 py-2.5 text-sm font-semibold text-white bg-accent hover:bg-accent-dark rounded-lg transition-colors duration-150 cursor-pointer"
                    >
                      Send feedback
                    </button>
                  </form>
                )}
              </>
            )}
          </div>

          {/* Live Digital Entry Pass Preview */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="border border-line rounded-xl overflow-hidden bg-canvas">
              <div className="bg-accent text-white p-6">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-blue-100">
                    {activePass ? 'Issued Entry Pass' : 'Live Pass Preview'}
                  </p>
                  <span className="font-mono text-xs text-blue-100 tabular-nums">
                    {previewPass.visitdate}
                  </span>
                </div>
                <p className="font-display text-2xl font-bold text-white leading-tight">
                  {previewPass.fullname}
                </p>
                <p className="text-xs text-blue-100 mt-1">
                  {previewPass.institution} · <span className="capitalize">{previewPass.attending}</span>
                </p>
              </div>

              <div className="p-6 space-y-5">
                <dl className="grid grid-cols-2 gap-4 text-sm pb-5 border-b border-line">
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-widest text-ink-muted">
                      Roll Number
                    </dt>
                    <dd className="font-mono font-bold text-ink mt-0.5 tabular-nums">
                      {previewPass.rollno}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-widest text-ink-muted">
                      Arrival Time
                    </dt>
                    <dd className="font-mono font-bold text-ink mt-0.5 tabular-nums">
                      {previewPass.arrival} PKT
                    </dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="text-[11px] font-semibold uppercase tracking-widest text-ink-muted">
                      Programme Interest
                    </dt>
                    <dd className="font-semibold text-ink mt-0.5">
                      {programmeLabel(previewPass.programme)}
                    </dd>
                  </div>
                </dl>

                <div className="pb-5 border-b border-line">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-ink-muted mb-2">
                    Reserved Sessions &amp; Guests
                  </p>
                  <p className="text-xs font-medium text-ink capitalize mb-2">
                    Blocks: {previewPass.sessions.length > 0 ? previewPass.sessions.join(' & ') : 'None selected'} ·{' '}
                    {previewPass.guests} extra guest{previewPass.guests === 1 ? '' : 's'}
                  </p>
                  {itineraryTitles.length > 0 && (
                    <ul className="space-y-1 text-xs text-ink-muted">
                      {itineraryTitles.map((item) => (
                        <li key={item.id} className="flex items-baseline gap-2">
                          <span className="font-mono font-semibold text-accent tabular-nums">
                            {item.time}
                          </span>
                          <span className="truncate">{item.title}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-ink-muted">
                      Pass Reference
                    </p>
                    <p className="font-mono text-xs font-bold text-accent mt-0.5 tabular-nums">
                      {previewPass.passCode}
                    </p>
                  </div>
                  <PassBarcode seed={previewPass.passCode} />
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
