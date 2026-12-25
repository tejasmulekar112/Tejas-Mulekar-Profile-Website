import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, FileText, Mail, Phone, Printer } from 'lucide-react';
import { downloadValidatedPdf } from './utils/resumeDownload';
import {
  CapabilityCategory,
  clearSavedProfile,
  DEFAULT_PROFILE,
  loadProfile,
  ProfileData,
  saveProfile
} from './data/profileData';
import { Header } from './components/Header';
import { ProfileEditorDrawer } from './components/ProfileEditorDrawer';
import { ResilientImage } from './components/ResilientImage';

type FilterOption = 'All' | CapabilityCategory;

const FILTER_OPTIONS: FilterOption[] = [
  'All',
  'Embedded & IoT',
  'Electronics',
  'Software & Web',
  'Tools'
];

export default function App() {
  const [profile, setProfile] = useState<ProfileData>(() => loadProfile());
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<FilterOption>('All');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [resumeState, setResumeState] = useState<'idle' | 'downloading' | 'error'>('idle');
  const [resumeError, setResumeError] = useState('');

  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [messageText, setMessageText] = useState('');
  const [formStatus, setFormStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    document.title = `${profile.name} — ${profile.jobTitle}`;
  }, [profile.name, profile.jobTitle]);

  const handleSaveProfile = (updated: ProfileData) => {
    setProfile(updated);
    saveProfile(updated);
  };

  const handleResetProfile = () => {
    clearSavedProfile();
    setProfile(DEFAULT_PROFILE);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleDownloadResume = async () => {
    if (resumeState === 'downloading') return;
    setResumeState('downloading');
    setResumeError('');

    const safeName = profile.name
      .trim()
      .replace(/[^a-zA-Z0-9]+/g, '_')
      .replace(/^_|_$/g, '');
    const result = await downloadValidatedPdf(
      profile.resumeUrl,
      `${safeName || 'Resume'}_Resume.pdf`
    );

    if (result.ok) {
      setResumeState('idle');
    } else {
      setResumeState('error');
      setResumeError(result.reason);
    }
  };

  const handleComposeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = senderName.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedMessage = messageText.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormStatus('error');
      setFormError('Please fill in your name, email address, and a brief message.');
      return;
    }

    const formattedDraft = `To: ${profile.email}\nFrom: ${trimmedName} <${trimmedEmail}>\n\n${trimmedMessage}`;
    try {
      await navigator.clipboard.writeText(formattedDraft);
    } catch {
      // Clipboard API may be unavailable; mailto link remains directly accessible below.
    }

    setFormError('');
    setFormStatus('copied');
  };

  const mailtoHref = (() => {
    const subject = encodeURIComponent(
      `Inquiry from ${senderName.trim() || 'Website Visitor'}`
    );
    const body = encodeURIComponent(
      `${messageText.trim()}\n\n— ${senderName.trim()}${senderEmail.trim() ? ` (${senderEmail.trim()})` : ''}`
    );
    return `mailto:${profile.email}?subject=${subject}&body=${body}`;
  })();

  const visibleCapabilities =
    selectedFilter === 'All'
      ? profile.capabilities
      : profile.capabilities.filter((item) => item.category === selectedFilter);

  const summaryItems = [
    { label: 'Target Role', value: profile.jobTitle },
    { label: 'Education', value: profile.academicStanding },
    { label: 'Location', value: profile.location },
    { label: 'Availability', value: profile.availability }
  ];

  return (
    <div id="top" className="min-h-screen bg-[#FAFAFA] text-[#111318]">
      <Header name={profile.name} onEditClick={() => setIsEditorOpen(true)} />

      <main>
        {/* Hero Split */}
        <section className="mx-auto max-w-[1200px] px-5 pt-10 pb-14 sm:px-8 sm:pt-14 sm:pb-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-7 py-2">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-sm text-[#4E5462]">
                  <span>{profile.jobTitle}</span>
                  <span aria-hidden="true">·</span>
                  <span>{profile.location}</span>
                </div>

                <h1
                  className="mt-5 font-display font-semibold tracking-tight text-[#111318]"
                  style={{
                    fontSize: 'clamp(2.5rem, 5vw, 4.25rem)',
                    lineHeight: 1.04,
                    textWrap: 'balance'
                  }}
                >
                  {profile.name}
                </h1>

                <p className="mt-6 max-w-2xl font-display text-xl font-medium leading-snug tracking-tight text-[#1E222B] sm:text-2xl">
                  {profile.tagline}
                </p>

                <p className="mt-5 max-w-[62ch] text-base leading-relaxed text-[#4E5462]">
                  {profile.summary}
                </p>
              </div>

              <div className="mt-10 space-y-3">
                <div className="flex flex-wrap items-center gap-6">
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center rounded-lg bg-[#1D4ED8] px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1E40AF] whitespace-nowrap shrink-0"
                  >
                    Get in Touch
                  </a>
                  <button
                    type="button"
                    onClick={handleDownloadResume}
                    disabled={resumeState === 'downloading'}
                    className="no-print inline-flex items-center gap-1.5 text-sm font-medium text-[#111318] underline decoration-[#C5CAD4] underline-offset-4 transition-colors duration-150 hover:decoration-[#111318] disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    {resumeState === 'downloading' ? 'Preparing PDF…' : 'Download Resume'}
                  </button>
                  <a
                    href="#about"
                    className="text-sm font-medium text-[#4E5462] transition-colors duration-150 hover:text-[#111318] whitespace-nowrap shrink-0"
                  >
                    Read About Me
                  </a>
                </div>

                {resumeState === 'error' && (
                  <div
                    role="alert"
                    className="no-print flex flex-wrap items-center gap-3 text-xs text-red-700"
                  >
                    <span>{resumeError}</span>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-1 font-medium text-[#111318] underline underline-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                      Print / Save as PDF
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-square w-full overflow-hidden rounded-2xl bg-[#EEF0F4] lg:h-full lg:min-h-[460px] lg:max-h-[520px]">
                <ResilientImage
                  src={profile.portraitUrl}
                  alt={`Portrait of ${profile.name}, ${profile.jobTitle}`}
                  fallbackVariant="portrait"
                  fallbackLabel={profile.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Full-width Summary Strip */}
          <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[#E4E6EB] pt-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-8">
            {summaryItems.map((item) => (
              <div key={item.label} className="space-y-1">
                <p className="text-xs font-medium text-[#5C6372]">{item.label}</p>
                <p className="font-display text-base font-semibold tracking-tight text-[#111318] tabular-nums">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* About Section */}
        <section
          id="about"
          className="border-t border-[#E4E6EB] bg-white scroll-mt-16"
        >
          <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-24">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4 space-y-6">
                <p className="text-sm font-medium text-[#5C6372]">01. About</p>
                <h2
                  className="font-display text-3xl font-semibold tracking-tight text-[#111318] sm:text-4xl"
                  style={{ lineHeight: 1.12, textWrap: 'balance' }}
                >
                  {profile.aboutHeading}
                </h2>
                <blockquote className="pt-2 text-base leading-relaxed text-[#4E5462] italic">
                  “{profile.aboutQuote}”
                </blockquote>

                <div className="border-t border-[#E4E6EB] pt-5 space-y-3 text-sm">
                  <div>
                    <p className="text-xs font-medium text-[#5C6372]">Languages</p>
                    <p className="mt-1 text-[#111318]">{profile.languages}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#5C6372]">Certifications</p>
                    <p className="mt-1 leading-relaxed text-[#323741]">
                      {profile.certifications.join(' · ')}
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-8 lg:pl-6 space-y-10">
                <div className="max-w-[65ch] space-y-5 text-base leading-[1.7] text-[#323741]">
                  {profile.aboutParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <figure className="overflow-hidden rounded-2xl bg-[#EEF0F4]">
                  <div className="aspect-[16/9] w-full overflow-hidden">
                    <ResilientImage
                      src={profile.workspaceUrl}
                      alt="Minimalist desk workspace with natural window light"
                      fallbackVariant="workspace"
                      fallbackLabel="Work Environment"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="flex flex-wrap items-center justify-between gap-2 bg-[#F5F6F8] px-5 py-3 text-xs text-[#5C6372]">
                    <span>Focus: {profile.currentFocus}</span>
                    <span>Based in {profile.location}</span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* Job Profile, Skills & Projects */}
        <section
          id="profile"
          className="border-t border-[#E4E6EB] bg-[#FAFAFA] scroll-mt-16"
        >
          <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-24">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl space-y-3">
                <p className="text-sm font-medium text-[#5C6372]">02. Job Profile</p>
                <h2
                  className="font-display text-3xl font-semibold tracking-tight text-[#111318] sm:text-4xl"
                  style={{ lineHeight: 1.12, textWrap: 'balance' }}
                >
                  Technical skills and selected projects
                </h2>
              </div>

              <div
                role="group"
                aria-label="Filter technical skill areas"
                className="no-print inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-lg bg-[#ECEEF2] p-1"
              >
                {FILTER_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSelectedFilter(option)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedFilter === option
                        ? 'bg-white text-[#111318] shadow-xs'
                        : 'text-[#5C6372] hover:text-[#111318]'
                    }`}
                  >
                    {option === 'All' ? 'All Skills' : option}
                  </button>
                ))}
              </div>
            </div>

            {visibleCapabilities.length === 0 ? (
              <div className="mt-12 border-t border-[#E4E6EB] py-12 text-center text-sm text-[#5C6372]">
                No technical skill areas match this filter yet.
              </div>
            ) : (
              <div className="mt-12 divide-y divide-[#E4E6EB] border-t border-b border-[#E4E6EB]">
                {visibleCapabilities.map((item, idx) => (
                  <article
                    key={item.id}
                    className="grid grid-cols-1 gap-4 py-8 lg:grid-cols-12 lg:items-start lg:gap-8"
                  >
                    <div className="flex items-baseline gap-3 lg:col-span-4">
                      <span className="font-mono text-xs text-[#5C6372] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h3 className="font-display text-xl font-semibold tracking-tight text-[#111318]">
                        {item.title}
                      </h3>
                    </div>

                    <div className="lg:col-span-8 space-y-3">
                      <p className="max-w-[65ch] text-base leading-relaxed text-[#4E5462]">
                        {item.description}
                      </p>
                      <p className="text-xs font-medium leading-relaxed text-[#5C6372]">
                        <span>{item.tools}</span>
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Projects */}
            <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-4">
                <h3 className="font-display text-2xl font-semibold tracking-tight text-[#111318]">
                  Key Projects
                </h3>
                <p className="mt-2 max-w-[34ch] text-sm leading-relaxed text-[#5C6372]">
                  Hands-on prototypes combining microcontrollers, sensors, signal processing, and live web telemetry.
                </p>
              </div>
              <div className="lg:col-span-8 divide-y divide-[#E4E6EB] border-t border-b border-[#E4E6EB]">
                {profile.projects.map((project, idx) => (
                  <article key={project.id} className="py-6 space-y-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-lg font-semibold tracking-tight text-[#111318]">
                        {project.title}
                      </h4>
                      <span className="text-xs font-medium text-[#5C6372]">
                        {project.domain}
                      </span>
                    </div>
                    <p className="max-w-[65ch] text-sm leading-relaxed text-[#4E5462]">
                      {project.summary}
                    </p>
                    <p className="sr-only">Project {idx + 1}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Experience & Education */}
        <section
          id="experience"
          className="border-t border-[#E4E6EB] bg-white scroll-mt-16"
        >
          <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-24">
            <div className="space-y-3">
              <p className="text-sm font-medium text-[#5C6372]">03. Experience</p>
              <h2
                className="font-display text-3xl font-semibold tracking-tight text-[#111318] sm:text-4xl"
                style={{ lineHeight: 1.12, textWrap: 'balance' }}
              >
                Internships and academic background
              </h2>
            </div>

            <div className="mt-12 divide-y divide-[#E4E6EB] border-t border-b border-[#E4E6EB]">
              {profile.experience.map((exp) => (
                <article
                  key={exp.id}
                  className="grid grid-cols-1 gap-3 py-8 lg:grid-cols-12 lg:gap-8"
                >
                  <div className="lg:col-span-3">
                    <p className="font-mono text-sm text-[#5C6372] tabular-nums">
                      {exp.period}
                    </p>
                  </div>

                  <div className="lg:col-span-9 space-y-2">
                    <h3 className="font-display text-xl font-semibold tracking-tight text-[#111318]">
                      {exp.role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 text-sm text-[#4E5462]">
                      <span>{exp.company}</span>
                      <span aria-hidden="true">·</span>
                      <span>{exp.location}</span>
                    </div>
                    <p className="max-w-[65ch] pt-1 text-base leading-relaxed text-[#4E5462]">
                      {exp.summary}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Education */}
            <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-3">
                <h3 className="font-display text-lg font-semibold tracking-tight text-[#111318]">
                  Education
                </h3>
              </div>
              <div className="lg:col-span-9 grid grid-cols-1 gap-8 sm:grid-cols-2">
                {profile.education.map((edu) => (
                  <div key={edu.id} className="space-y-1.5">
                    <p className="font-mono text-xs text-[#5C6372] tabular-nums">
                      {edu.period}
                    </p>
                    <p className="font-display text-base font-semibold tracking-tight text-[#111318]">
                      {edu.degree}
                    </p>
                    <p className="text-sm font-medium text-[#323741]">{edu.institution}</p>
                    <p className="text-sm leading-relaxed text-[#5C6372] tabular-nums">
                      {edu.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="border-t border-[#E4E6EB] bg-[#FAFAFA] scroll-mt-16"
        >
          <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-24">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5 space-y-6">
                <p className="text-sm font-medium text-[#5C6372]">04. Contact</p>
                <h2
                  className="font-display text-3xl font-semibold tracking-tight text-[#111318] sm:text-4xl"
                  style={{ lineHeight: 1.12, textWrap: 'balance' }}
                >
                  Let’s start a conversation
                </h2>
                <p className="max-w-[44ch] text-base leading-relaxed text-[#4E5462]">
                  Seeking entry-level roles and internships in Embedded Systems, IoT, or Electronics Engineering. Reach out directly by email or phone.
                </p>

                <div className="space-y-4 pt-2">
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-[#5C6372]">Direct Email</p>
                    <a
                      href={`mailto:${profile.email}`}
                      className="font-display text-lg font-semibold tracking-tight text-[#111318] underline decoration-[#C5CAD4] underline-offset-4 transition-colors hover:text-[#1D4ED8] hover:decoration-[#1D4ED8] break-all"
                    >
                      {profile.email}
                    </a>
                  </div>

                  {profile.phone && (
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-[#5C6372]">Phone</p>
                      <a
                        href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                        className="inline-flex items-center gap-2 font-mono text-sm font-medium text-[#111318] tabular-nums transition-colors hover:text-[#1D4ED8]"
                      >
                        <Phone className="h-4 w-4 text-[#5C6372]" aria-hidden="true" />
                        {profile.phone}
                      </a>
                    </div>
                  )}

                  <div className="no-print flex flex-wrap items-center gap-4 pt-1">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-2 rounded-lg border border-[#D7DBE3] bg-white px-4 py-2 text-sm font-medium text-[#111318] transition-colors duration-150 hover:bg-[#F1F3F6] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                          Email Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 text-[#5C6372]" aria-hidden="true" />
                          Copy Email
                        </>
                      )}
                    </button>

                    <a
                      href={`mailto:${profile.email}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1D4ED8] hover:underline whitespace-nowrap shrink-0"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Open Mail App
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center gap-6 border-t border-[#E4E6EB] pt-5 text-sm font-medium text-[#4E5462]">
                    {profile.linkedinUrl && (
                      <a
                        href={profile.linkedinUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 transition-colors hover:text-[#111318]"
                      >
                        LinkedIn
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                    {profile.githubUrl && (
                      <a
                        href={profile.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 transition-colors hover:text-[#111318]"
                      >
                        GitHub
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                    {profile.resumeUrl && (
                      <button
                        type="button"
                        onClick={handleDownloadResume}
                        disabled={resumeState === 'downloading'}
                        className="no-print inline-flex items-center gap-1 transition-colors hover:text-[#111318] disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {resumeState === 'downloading' ? 'Preparing PDF…' : 'Resume PDF'}
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="no-print lg:col-span-7 lg:pl-8">
                <form
                  onSubmit={handleComposeSubmit}
                  className="rounded-2xl border border-[#E4E6EB] bg-white p-6 sm:p-8 space-y-5"
                  noValidate
                >
                  <div>
                    <h3 className="font-display text-lg font-semibold tracking-tight text-[#111318]">
                      Write a note
                    </h3>
                    <p className="mt-1 text-sm text-[#5C6372]">
                      Prepare a message below to copy or open in your email client.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-medium text-[#4E5462]"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={senderName}
                        onChange={(e) => {
                          setSenderName(e.target.value);
                          if (formStatus !== 'idle') setFormStatus('idle');
                        }}
                        placeholder="Alex Rivera"
                        className="w-full rounded-lg border border-[#D7DBE3] bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#111318] transition-colors placeholder:text-[#868E9D] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-medium text-[#4E5462]"
                      >
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={senderEmail}
                        onChange={(e) => {
                          setSenderEmail(e.target.value);
                          if (formStatus !== 'idle') setFormStatus('idle');
                        }}
                        placeholder="alex@example.com"
                        className="w-full rounded-lg border border-[#D7DBE3] bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#111318] transition-colors placeholder:text-[#868E9D] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-medium text-[#4E5462]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={messageText}
                      onChange={(e) => {
                        setMessageText(e.target.value);
                        if (formStatus !== 'idle') setFormStatus('idle');
                      }}
                      placeholder="Share details about the internship, role, or project..."
                      className="w-full rounded-lg border border-[#D7DBE3] bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#111318] transition-colors placeholder:text-[#868E9D] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {formStatus === 'error' && (
                    <p role="alert" className="text-sm text-red-700">
                      {formError}
                    </p>
                  )}

                  {formStatus === 'copied' && (
                    <div
                      role="status"
                      className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[#EEF2FF] px-4 py-3 text-sm text-[#1E3A8A]"
                    >
                      <span>Draft ready and copied to your clipboard.</span>
                      <a
                        href={mailtoHref}
                        className="font-medium underline underline-offset-2 whitespace-nowrap shrink-0"
                      >
                        Send via Email App
                      </a>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <button
                      type="submit"
                      className="rounded-lg bg-[#111318] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Prepare Message
                    </button>
                    <a
                      href={mailtoHref}
                      className="text-sm font-medium text-[#4E5462] transition-colors hover:text-[#111318] whitespace-nowrap shrink-0"
                    >
                      Or open mail client
                    </a>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E4E6EB] bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-5 py-8 text-sm text-[#5C6372] sm:flex-row sm:items-center sm:px-8">
          <p>
            © {new Date().getFullYear()} {profile.name}
            <span aria-hidden="true" className="mx-2 text-[#B8BEC9]">
              ·
            </span>
            <span>{profile.jobTitle}</span>
          </p>
          <div className="no-print flex items-center gap-6">
            <button
              type="button"
              onClick={() => setIsEditorOpen(true)}
              className="font-medium text-[#4E5462] transition-colors hover:text-[#111318] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Edit Profile
            </button>
            <a
              href="#top"
              className="font-medium text-[#4E5462] transition-colors hover:text-[#111318] whitespace-nowrap shrink-0"
            >
              Back to Top
            </a>
          </div>
        </div>
      </footer>

      <ProfileEditorDrawer
        isOpen={isEditorOpen}
        profile={profile}
        onClose={() => setIsEditorOpen(false)}
        onSave={handleSaveProfile}
        onReset={handleResetProfile}
      />
    </div>
  );
}
