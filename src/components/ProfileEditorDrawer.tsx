import { useEffect, useState } from 'react';
import { X, Plus, Trash2, RotateCcw } from 'lucide-react';
import {
  CapabilityCategory,
  CapabilityItem,
  EducationItem,
  ExperienceItem,
  ProfileData,
  ProjectItem
} from '../data/profileData';

interface ProfileEditorDrawerProps {
  isOpen: boolean;
  profile: ProfileData;
  onClose: () => void;
  onSave: (updated: ProfileData) => void;
  onReset: () => void;
}

type EditorTab = 'identity' | 'about' | 'capabilities' | 'experience';

const TABS: { id: EditorTab; label: string }[] = [
  { id: 'identity', label: 'Identity' },
  { id: 'about', label: 'About' },
  { id: 'capabilities', label: 'Job Profile' },
  { id: 'experience', label: 'Experience' }
];

const CATEGORIES: CapabilityCategory[] = [
  'Embedded & IoT',
  'Electronics',
  'Software & Web',
  'Tools'
];

export function ProfileEditorDrawer({
  isOpen,
  profile,
  onClose,
  onSave,
  onReset
}: ProfileEditorDrawerProps) {
  const [draft, setDraft] = useState<ProfileData>(profile);
  const [activeTab, setActiveTab] = useState<EditorTab>('identity');

  useEffect(() => {
    if (isOpen) {
      setDraft(profile);
    }
  }, [isOpen, profile]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const updateField = <K extends keyof ProfileData>(key: K, value: ProfileData[K]) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  const updateCapability = (id: string, patch: Partial<CapabilityItem>) => {
    setDraft((prev) => ({
      ...prev,
      capabilities: prev.capabilities.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      )
    }));
  };

  const addCapability = () => {
    const newItem: CapabilityItem = {
      id: `cap-${Date.now()}`,
      title: 'New Technical Area',
      category: 'Embedded & IoT',
      description: 'Describe the skills and hands-on focus you bring in this area.',
      tools: 'Skill One · Skill Two'
    };
    setDraft((prev) => ({ ...prev, capabilities: [...prev.capabilities, newItem] }));
  };

  const removeCapability = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      capabilities: prev.capabilities.filter((item) => item.id !== id)
    }));
  };

  const updateProject = (id: string, patch: Partial<ProjectItem>) => {
    setDraft((prev) => ({
      ...prev,
      projects: prev.projects.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      )
    }));
  };

  const addProject = () => {
    const newItem: ProjectItem = {
      id: `proj-${Date.now()}`,
      title: 'New Project',
      domain: 'Embedded Systems & IoT',
      summary: 'Brief overview of what you built and the technologies used.'
    };
    setDraft((prev) => ({ ...prev, projects: [...prev.projects, newItem] }));
  };

  const removeProject = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      projects: prev.projects.filter((item) => item.id !== id)
    }));
  };

  const updateExperience = (id: string, patch: Partial<ExperienceItem>) => {
    setDraft((prev) => ({
      ...prev,
      experience: prev.experience.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      )
    }));
  };

  const addExperience = () => {
    const newItem: ExperienceItem = {
      id: `exp-${Date.now()}`,
      period: '2026 — Present',
      role: 'Role Title',
      company: 'Organization Name',
      location: 'City, State',
      summary: 'Key responsibilities, hardware/software stack, and outcomes.'
    };
    setDraft((prev) => ({ ...prev, experience: [newItem, ...prev.experience] }));
  };

  const removeExperience = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      experience: prev.experience.filter((item) => item.id !== id)
    }));
  };

  const updateEducation = (id: string, patch: Partial<EducationItem>) => {
    setDraft((prev) => ({
      ...prev,
      education: prev.education.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      )
    }));
  };

  const addEducation = () => {
    const newItem: EducationItem = {
      id: `edu-${Date.now()}`,
      period: 'Year',
      degree: 'Degree or Qualification',
      institution: 'Institution Name',
      detail: 'CGPA or Percentage'
    };
    setDraft((prev) => ({ ...prev, education: [...prev.education, newItem] }));
  };

  const removeEducation = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      education: prev.education.filter((item) => item.id !== id)
    }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedParagraphs = draft.aboutParagraphs
      .map((p) => p.trim())
      .filter((p) => p.length > 0);
    const cleanedCerts = draft.certifications
      .map((c) => c.trim())
      .filter((c) => c.length > 0);
    onSave({
      ...draft,
      name: draft.name.trim() || profile.name,
      jobTitle: draft.jobTitle.trim() || profile.jobTitle,
      aboutParagraphs:
        cleanedParagraphs.length > 0 ? cleanedParagraphs : profile.aboutParagraphs,
      certifications: cleanedCerts.length > 0 ? cleanedCerts : profile.certifications
    });
    onClose();
  };

  const inputClass =
    'w-full rounded-lg border border-[#D7DBE3] bg-white px-3.5 py-2.5 text-sm text-[#111318] transition-colors placeholder:text-[#868E9D] focus:border-[#1D4ED8] focus:outline-none';
  const labelClass = 'mb-1.5 block text-xs font-medium text-[#4E5462]';

  return (
    <div
      className="no-print fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="editor-drawer-title"
    >
      <div
        className="fixed inset-0 bg-[#111318]/40 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <form
        onSubmit={handleSave}
        className="relative z-10 flex h-full w-full max-w-xl flex-col bg-[#FAFAFA] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#E4E6EB] bg-white px-6 py-4">
          <div>
            <h2
              id="editor-drawer-title"
              className="font-display text-lg font-semibold tracking-tight text-[#111318]"
            >
              Edit Profile
            </h2>
            <p className="mt-0.5 text-xs text-[#5C6372]">
              Changes save in your browser and update the page immediately.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-[#4E5462] transition-colors hover:bg-[#F1F3F6] hover:text-[#111318] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="border-b border-[#E4E6EB] bg-white px-6 py-2.5">
          <div className="flex items-center gap-1 rounded-lg bg-[#F1F3F6] p-1">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-white text-[#111318] shadow-xs'
                    : 'text-[#5C6372] hover:text-[#111318]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {activeTab === 'identity' && (
            <div className="space-y-5">
              <div>
                <label htmlFor="ed-name" className={labelClass}>
                  Full Name
                </label>
                <input
                  id="ed-name"
                  type="text"
                  value={draft.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="ed-job-title" className={labelClass}>
                  Job Profile / Title
                </label>
                <input
                  id="ed-job-title"
                  type="text"
                  value={draft.jobTitle}
                  onChange={(e) => updateField('jobTitle', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="ed-tagline" className={labelClass}>
                  Hero Tagline
                </label>
                <textarea
                  id="ed-tagline"
                  rows={2}
                  value={draft.tagline}
                  onChange={(e) => updateField('tagline', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="ed-summary" className={labelClass}>
                  Professional Summary
                </label>
                <textarea
                  id="ed-summary"
                  rows={3}
                  value={draft.summary}
                  onChange={(e) => updateField('summary', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="ed-location" className={labelClass}>
                    Location
                  </label>
                  <input
                    id="ed-location"
                    type="text"
                    value={draft.location}
                    onChange={(e) => updateField('location', e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="ed-standing" className={labelClass}>
                    Academic Standing
                  </label>
                  <input
                    id="ed-standing"
                    type="text"
                    value={draft.academicStanding}
                    onChange={(e) => updateField('academicStanding', e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="ed-focus" className={labelClass}>
                    Primary Focus
                  </label>
                  <input
                    id="ed-focus"
                    type="text"
                    value={draft.currentFocus}
                    onChange={(e) => updateField('currentFocus', e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="ed-availability" className={labelClass}>
                    Seeking
                  </label>
                  <input
                    id="ed-availability"
                    type="text"
                    value={draft.availability}
                    onChange={(e) => updateField('availability', e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="border-t border-[#E4E6EB] pt-5 space-y-4">
                <p className="text-xs font-medium text-[#111318]">Contact Details</p>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="ed-email" className={labelClass}>
                      Email Address
                    </label>
                    <input
                      id="ed-email"
                      type="email"
                      value={draft.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="ed-phone" className={labelClass}>
                      Phone Number
                    </label>
                    <input
                      id="ed-phone"
                      type="tel"
                      value={draft.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="ed-linkedin" className={labelClass}>
                      LinkedIn URL
                    </label>
                    <input
                      id="ed-linkedin"
                      type="url"
                      value={draft.linkedinUrl}
                      onChange={(e) => updateField('linkedinUrl', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="ed-github" className={labelClass}>
                      GitHub URL
                    </label>
                    <input
                      id="ed-github"
                      type="url"
                      value={draft.githubUrl}
                      onChange={(e) => updateField('githubUrl', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="ed-languages" className={labelClass}>
                    Languages
                  </label>
                  <input
                    id="ed-languages"
                    type="text"
                    value={draft.languages}
                    onChange={(e) => updateField('languages', e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'about' && (
            <div className="space-y-5">
              <div>
                <label htmlFor="ed-about-heading" className={labelClass}>
                  About Section Heading
                </label>
                <input
                  id="ed-about-heading"
                  type="text"
                  value={draft.aboutHeading}
                  onChange={(e) => updateField('aboutHeading', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="ed-about-quote" className={labelClass}>
                  Guiding Statement
                </label>
                <textarea
                  id="ed-about-quote"
                  rows={3}
                  value={draft.aboutQuote}
                  onChange={(e) => updateField('aboutQuote', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#4E5462]">Biography Paragraphs</span>
                  <button
                    type="button"
                    onClick={() =>
                      updateField('aboutParagraphs', [...draft.aboutParagraphs, ''])
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1D4ED8] hover:underline cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Paragraph
                  </button>
                </div>

                {draft.aboutParagraphs.map((paragraph, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label htmlFor={`ed-para-${idx}`} className="text-xs text-[#5C6372]">
                        Paragraph {idx + 1}
                      </label>
                      {draft.aboutParagraphs.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            updateField(
                              'aboutParagraphs',
                              draft.aboutParagraphs.filter((_, i) => i !== idx)
                            )
                          }
                          className="text-xs text-[#5C6372] hover:text-red-700 cursor-pointer"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                    <textarea
                      id={`ed-para-${idx}`}
                      rows={4}
                      value={paragraph}
                      onChange={(e) => {
                        const next = [...draft.aboutParagraphs];
                        next[idx] = e.target.value;
                        updateField('aboutParagraphs', next);
                      }}
                      className={inputClass}
                    />
                  </div>
                ))}
              </div>

              <div className="border-t border-[#E4E6EB] pt-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#4E5462]">Certifications</span>
                  <button
                    type="button"
                    onClick={() =>
                      updateField('certifications', [...draft.certifications, ''])
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1D4ED8] hover:underline cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Certification
                  </button>
                </div>
                {draft.certifications.map((cert, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={cert}
                      onChange={(e) => {
                        const next = [...draft.certifications];
                        next[idx] = e.target.value;
                        updateField('certifications', next);
                      }}
                      className={inputClass}
                    />
                    {draft.certifications.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          updateField(
                            'certifications',
                            draft.certifications.filter((_, i) => i !== idx)
                          )
                        }
                        aria-label="Remove certification"
                        className="p-2 text-[#5C6372] hover:text-red-700 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'capabilities' && (
            <div className="space-y-8">
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-[#111318]">Technical Skills & Focus</p>
                  <button
                    type="button"
                    onClick={addCapability}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#111318] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Area
                  </button>
                </div>

                <div className="divide-y divide-[#E4E6EB]">
                  {draft.capabilities.map((cap, index) => (
                    <div key={cap.id} className={index === 0 ? 'pb-6 space-y-3' : 'py-6 space-y-3'}>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-[#5C6372] tabular-nums">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        {draft.capabilities.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeCapability(cap.id)}
                            aria-label={`Remove ${cap.title}`}
                            className="inline-flex items-center gap-1 text-xs text-[#5C6372] hover:text-red-700 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Remove
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <div className="sm:col-span-2">
                          <label className={labelClass}>Title</label>
                          <input
                            type="text"
                            value={cap.title}
                            onChange={(e) => updateCapability(cap.id, { title: e.target.value })}
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>Category</label>
                          <select
                            value={cap.category}
                            onChange={(e) =>
                              updateCapability(cap.id, {
                                category: e.target.value as CapabilityCategory
                              })
                            }
                            className={inputClass}
                          >
                            {CATEGORIES.map((cat) => (
                              <option key={cat} value={cat}>
                                {cat}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className={labelClass}>Description</label>
                        <textarea
                          rows={2}
                          value={cap.description}
                          onChange={(e) =>
                            updateCapability(cap.id, { description: e.target.value })
                          }
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label className={labelClass}>Tools & Skills (separated by ·)</label>
                        <input
                          type="text"
                          value={cap.tools}
                          onChange={(e) => updateCapability(cap.id, { tools: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#E4E6EB] pt-6 space-y-5">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-[#111318]">Selected Projects</p>
                  <button
                    type="button"
                    onClick={addProject}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1D4ED8] hover:underline cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Project
                  </button>
                </div>

                <div className="divide-y divide-[#E4E6EB]">
                  {draft.projects.map((proj, index) => (
                    <div key={proj.id} className={index === 0 ? 'pb-5 space-y-3' : 'py-5 space-y-3'}>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-[#5C6372] tabular-nums">
                          Project {index + 1}
                        </span>
                        {draft.projects.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeProject(proj.id)}
                            className="inline-flex items-center gap-1 text-xs text-[#5C6372] hover:text-red-700 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Remove
                          </button>
                        )}
                      </div>
                      <div>
                        <label className={labelClass}>Title</label>
                        <input
                          type="text"
                          value={proj.title}
                          onChange={(e) => updateProject(proj.id, { title: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass}>Domain</label>
                        <input
                          type="text"
                          value={proj.domain}
                          onChange={(e) => updateProject(proj.id, { domain: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass}>Summary</label>
                        <textarea
                          rows={2}
                          value={proj.summary}
                          onChange={(e) => updateProject(proj.id, { summary: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'experience' && (
            <div className="space-y-8">
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-[#111318]">Internships & Experience</p>
                  <button
                    type="button"
                    onClick={addExperience}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#111318] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Role
                  </button>
                </div>

                <div className="divide-y divide-[#E4E6EB]">
                  {draft.experience.map((exp, index) => (
                    <div key={exp.id} className={index === 0 ? 'pb-6 space-y-3' : 'py-6 space-y-3'}>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-[#5C6372] tabular-nums">
                          Role {index + 1}
                        </span>
                        {draft.experience.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeExperience(exp.id)}
                            className="inline-flex items-center gap-1 text-xs text-[#5C6372] hover:text-red-700 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Remove
                          </button>
                        )}
                      </div>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <label className={labelClass}>Role Title</label>
                          <input
                            type="text"
                            value={exp.role}
                            onChange={(e) => updateExperience(exp.id, { role: e.target.value })}
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>Period</label>
                          <input
                            type="text"
                            value={exp.period}
                            onChange={(e) => updateExperience(exp.id, { period: e.target.value })}
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>Company</label>
                          <input
                            type="text"
                            value={exp.company}
                            onChange={(e) => updateExperience(exp.id, { company: e.target.value })}
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>Location</label>
                          <input
                            type="text"
                            value={exp.location}
                            onChange={(e) => updateExperience(exp.id, { location: e.target.value })}
                            className={inputClass}
                          />
                        </div>
                      </div>
                      <div>
                        <label className={labelClass}>Summary</label>
                        <textarea
                          rows={3}
                          value={exp.summary}
                          onChange={(e) => updateExperience(exp.id, { summary: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#E4E6EB] pt-6 space-y-5">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-[#111318]">Education</p>
                  <button
                    type="button"
                    onClick={addEducation}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1D4ED8] hover:underline cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Entry
                  </button>
                </div>

                <div className="divide-y divide-[#E4E6EB]">
                  {draft.education.map((edu, index) => (
                    <div key={edu.id} className={index === 0 ? 'pb-5 space-y-3' : 'py-5 space-y-3'}>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-[#5C6372] tabular-nums">
                          Entry {index + 1}
                        </span>
                        {draft.education.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeEducation(edu.id)}
                            className="inline-flex items-center gap-1 text-xs text-[#5C6372] hover:text-red-700 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Remove
                          </button>
                        )}
                      </div>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <label className={labelClass}>Degree / Qualification</label>
                          <input
                            type="text"
                            value={edu.degree}
                            onChange={(e) => updateEducation(edu.id, { degree: e.target.value })}
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>Period</label>
                          <input
                            type="text"
                            value={edu.period}
                            onChange={(e) => updateEducation(edu.id, { period: e.target.value })}
                            className={inputClass}
                          />
                        </div>
                      </div>
                      <div>
                        <label className={labelClass}>Institution</label>
                        <input
                          type="text"
                          value={edu.institution}
                          onChange={(e) =>
                            updateEducation(edu.id, { institution: e.target.value })
                          }
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass}>Score / Details</label>
                        <input
                          type="text"
                          value={edu.detail}
                          onChange={(e) => updateEducation(edu.id, { detail: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-[#E4E6EB] bg-white px-6 py-4">
          <button
            type="button"
            onClick={() => {
              onReset();
              onClose();
            }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C6372] transition-colors hover:text-[#111318] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Defaults
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[#D7DBE3] bg-white px-4 py-2 text-sm font-medium text-[#111318] transition-colors hover:bg-[#F1F3F6] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[#1D4ED8] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1E40AF] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Save Changes
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
