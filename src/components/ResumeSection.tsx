import { useEffect, useMemo, useState } from 'react';
import {
  Briefcase,
  GraduationCap,
  Pause,
  Play,
  Sparkles,
} from 'lucide-react';
import {
  Button,
  ButtonGroup,
  ButtonGroupItem,
  Card,
  Divider,
  IconButton,
  Progress,
} from 'material/react';
import { EDUCATION, EXPERIENCE, SKILLS } from '../data/portfolio';
import { STUDIO_ICONS } from '../utils/icons';

type TrackFilter = 'all' | 'experience' | 'education';

interface TimelineStop {
  id: string;
  kind: 'experience' | 'education';
  yearTag: string;
  period: string;
  title: string;
  subtitle: string;
  score?: string;
  highlights: string[];
  sortYear: number;
}

const ALL_STOPS: TimelineStop[] = [
  {
    id: EDUCATION[2].id,
    kind: 'education',
    yearTag: '2013',
    period: EDUCATION[2].period,
    title: EDUCATION[2].institution,
    subtitle: EDUCATION[2].degree,
    score: EDUCATION[2].score,
    highlights: ['Secondary Foundation', 'WBCHSE Board'],
    sortYear: 2013,
  },
  {
    id: EDUCATION[1].id,
    kind: 'education',
    yearTag: '2018',
    period: EDUCATION[1].period,
    title: EDUCATION[1].institution,
    subtitle: EDUCATION[1].degree,
    score: EDUCATION[1].score,
    highlights: ['Higher Secondary', 'WBCHSE Board'],
    sortYear: 2018,
  },
  {
    id: EDUCATION[0].id,
    kind: 'education',
    yearTag: '2020',
    period: EDUCATION[0].period,
    title: EDUCATION[0].institution,
    subtitle: EDUCATION[0].degree,
    score: EDUCATION[0].score,
    highlights: ['B.Tech CSBS', 'Systems & Business'],
    sortYear: 2020,
  },
  {
    id: EXPERIENCE[3].id,
    kind: 'experience',
    yearTag: '2020',
    period: EXPERIENCE[3].period,
    title: EXPERIENCE[3].role,
    subtitle: EXPERIENCE[3].summary,
    highlights: ['Brand Visuals', 'Campaign Graphics'],
    sortYear: 2020.5,
  },
  {
    id: EXPERIENCE[2].id,
    kind: 'experience',
    yearTag: '2022',
    period: EXPERIENCE[2].period,
    title: EXPERIENCE[2].role,
    subtitle: EXPERIENCE[2].summary,
    highlights: ['Product Branding', 'Posters & Social'],
    sortYear: 2022,
  },
  {
    id: EXPERIENCE[1].id,
    kind: 'experience',
    yearTag: '2024',
    period: EXPERIENCE[1].period,
    title: EXPERIENCE[1].role,
    subtitle: EXPERIENCE[1].summary,
    highlights: ['Digital Video', 'Agency Campaigns'],
    sortYear: 2024,
  },
  {
    id: EXPERIENCE[0].id,
    kind: 'experience',
    yearTag: 'Now',
    period: EXPERIENCE[0].period,
    title: EXPERIENCE[0].role,
    subtitle: EXPERIENCE[0].summary,
    highlights: ['Short-Form Reels', 'Motion & Grading'],
    sortYear: 2025,
  },
];

export function ResumeSection() {
  const [trackFilter, setTrackFilter] = useState<TrackFilter>('all');
  const [activeIndex, setActiveIndex] = useState<number>(ALL_STOPS.length - 1);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [selectedSkillId, setSelectedSkillId] = useState<string>(SKILLS[0].id);

  const stops = useMemo(() => {
    if (trackFilter === 'experience') {
      return ALL_STOPS.filter((stop) => stop.kind === 'experience');
    }
    if (trackFilter === 'education') {
      return ALL_STOPS.filter((stop) => stop.kind === 'education');
    }
    return ALL_STOPS;
  }, [trackFilter]);

  const safeIndex = Math.min(activeIndex, Math.max(0, stops.length - 1));
  const activeStop = stops[safeIndex] ?? stops[0];

  const progressPercent = useMemo(() => {
    if (stops.length <= 1) return 100;
    return Math.round((safeIndex / (stops.length - 1)) * 100);
  }, [safeIndex, stops.length]);

  const activeSkill = useMemo(
    () => SKILLS.find((skill) => skill.id === selectedSkillId) ?? SKILLS[0],
    [selectedSkillId]
  );

  // Auto-play live journey step-by-step like an Android 17 Live Progress Update
  useEffect(() => {
    if (!isPlaying || stops.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => {
        if (prev >= stops.length - 1) {
          setIsPlaying(false);
          return stops.length - 1;
        }
        return prev + 1;
      });
    }, 2400);
    return () => window.clearInterval(timer);
  }, [isPlaying, stops.length]);

  const handleFilterChange = (event: CustomEvent<{ value: string | string[] | null }>) => {
    const val = event.detail?.value;
    if (val === 'all' || val === 'experience' || val === 'education') {
      setTrackFilter(val);
      setIsPlaying(false);
      const nextStops =
        val === 'experience'
          ? ALL_STOPS.filter((s) => s.kind === 'experience')
          : val === 'education'
          ? ALL_STOPS.filter((s) => s.kind === 'education')
          : ALL_STOPS;
      setActiveIndex(Math.max(0, nextStops.length - 1));
    }
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (safeIndex >= stops.length - 1) {
      setActiveIndex(0);
    }
    setIsPlaying(true);
  };

  const handleStep = (delta: number) => {
    setIsPlaying(false);
    setActiveIndex((prev) => Math.max(0, Math.min(stops.length - 1, prev + delta)));
  };

  const handleSelectStop = (index: number) => {
    setIsPlaying(false);
    setActiveIndex(index);
  };

  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="scroll-mt-24 pt-16 sm:pt-20"
    >
      {/* Section Header + Track Selector */}
      <div className="mb-7 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="studio-mono text-xs tracking-wider text-[var(--mtrl-sys-color-primary)]">
            CURRICULUM VITAE
          </p>
          <h2
            id="resume-heading"
            className="studio-display mt-1 text-2xl font-semibold tracking-tight text-[var(--mtrl-sys-color-on-surface)] sm:text-4xl"
          >
            Career Live Tracker
          </h2>
        </div>

        <div className="overflow-x-auto pb-0.5 lg:pb-0">
          <ButtonGroup
            variant="connected"
            selection="single"
            required
            size="s"
            value={trackFilter}
            ariaLabel="Filter curriculum vitae timeline"
            onChange={handleFilterChange}
          >
            <ButtonGroupItem value="all" label={`Full Journey (${ALL_STOPS.length})`} />
            <ButtonGroupItem
              value="experience"
              label={`Experience (${EXPERIENCE.length})`}
              icon={STUDIO_ICONS.briefcase}
            />
            <ButtonGroupItem
              value="education"
              label={`Education (${EDUCATION.length})`}
              icon={STUDIO_ICONS.graduationCap}
            />
          </ButtonGroup>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        {/* ====================================================================
            LEFT COLUMN: ANDROID 17 LIVE PROGRESS TRACKER CARD
           ==================================================================== */}
        <div className="lg:col-span-8">
          <Card variant="filled" fullWidth noRipple className="studio-tonal-card">
            <div className="space-y-6 p-5 sm:p-7">
              {/* Live Update Header Strip */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex min-w-0 items-center gap-3.5">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
                      activeStop.kind === 'experience'
                        ? 'bg-[var(--mtrl-sys-color-primary-container)] text-[var(--mtrl-sys-color-on-primary-container)]'
                        : 'bg-[var(--mtrl-sys-color-tertiary-container)] text-[var(--mtrl-sys-color-on-tertiary-container)]'
                    }`}
                  >
                    {activeStop.kind === 'experience' ? (
                      <Briefcase className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[var(--mtrl-sys-color-on-surface-variant)]">
                      <span
                        className={`studio-mono font-semibold ${
                          activeStop.kind === 'experience'
                            ? 'text-[var(--mtrl-sys-color-primary)]'
                            : 'text-[var(--mtrl-sys-color-tertiary)]'
                        }`}
                      >
                        {activeStop.period}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {activeStop.kind === 'experience' ? 'Experience' : 'Education'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="studio-mono">
                        Stop {safeIndex + 1}/{stops.length}
                      </span>
                    </div>
                    <h3 className="studio-display mt-0.5 truncate text-lg font-semibold text-[var(--mtrl-sys-color-on-surface)] sm:text-xl">
                      {activeStop.title}
                    </h3>
                  </div>
                </div>

                {/* Live Playback & Step Controls */}
                <div className="flex items-center gap-1.5">
                  <Button
                    variant="tonal"
                    shape="round"
                    size="s"
                    onClick={handleTogglePlay}
                    ariaLabel={isPlaying ? 'Pause journey playback' : 'Play career journey'}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      {isPlaying ? (
                        <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      ) : (
                        <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      )}
                      <span>{isPlaying ? 'Pause' : 'Play Journey'}</span>
                    </span>
                  </Button>
                  <IconButton
                    variant="outlined"
                    size="s"
                    icon={STUDIO_ICONS.chevronLeft}
                    ariaLabel="Previous milestone"
                    disabled={safeIndex === 0}
                    onClick={() => handleStep(-1)}
                  />
                  <IconButton
                    variant="outlined"
                    size="s"
                    icon={STUDIO_ICONS.chevronRight}
                    ariaLabel="Next milestone"
                    disabled={safeIndex === stops.length - 1}
                    onClick={() => handleStep(1)}
                  />
                </div>
              </div>

              {/* Android 17 Live Progress Track with Riding Tracker Puck & Stop Nodes */}
              <div className="rounded-[22px] border border-[var(--studio-rim-border)] bg-[var(--mtrl-sys-color-surface-container-low)]/70 px-5 pb-4 pt-7 sm:px-7">
                <div className="relative py-2">
                  {/* Real Material 3 Expressive Wavy Linear Progress Track */}
                  <Progress
                    variant="linear"
                    shape="wavy"
                    thickness="thick"
                    value={progressPercent}
                    max={100}
                    ariaLabel={`Career progress ${progressPercent}% — currently viewing ${activeStop.title}`}
                  />

                  {/* Riding Live Tracker Puck (Android 17 Live Updates signature motif) */}
                  <div
                    className="pointer-events-none absolute top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 transition-[left] duration-500 ease-[cubic-bezier(0.2,0.9,0.3,1.1)]"
                    style={{
                      left: `clamp(16px, ${progressPercent}%, calc(100% - 16px))`,
                    }}
                    aria-hidden="true"
                  >
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-full ${
                        activeStop.kind === 'experience'
                          ? 'studio-live-puck'
                          : 'studio-live-puck-edu'
                      }`}
                    >
                      {safeIndex === stops.length - 1 && trackFilter !== 'education' ? (
                        <Sparkles className="h-4 w-4" />
                      ) : activeStop.kind === 'experience' ? (
                        <Briefcase className="h-4 w-4" />
                      ) : (
                        <GraduationCap className="h-4 w-4" />
                      )}
                    </div>
                  </div>
                </div>

                {/* Clickable Milestone Stop Nodes */}
                <div
                  className="mt-4 grid gap-1"
                  style={{ gridTemplateColumns: `repeat(${stops.length}, minmax(0, 1fr))` }}
                  role="tablist"
                  aria-label="Timeline milestone stops"
                >
                  {stops.map((stop, idx) => {
                    const isCompleted = idx < safeIndex;
                    const isCurrent = idx === safeIndex;
                    return (
                      <button
                        key={stop.id}
                        type="button"
                        role="tab"
                        aria-selected={isCurrent}
                        onClick={() => handleSelectStop(idx)}
                        className="group flex flex-col items-center gap-1.5 rounded-xl py-1.5 text-center transition-colors hover:bg-[var(--mtrl-sys-color-surface-container-high)]/60"
                      >
                        <span
                          className={`h-2.5 w-2.5 rounded-full transition-all duration-200 ${
                            isCurrent
                              ? stop.kind === 'experience'
                                ? 'scale-125 bg-[var(--mtrl-sys-color-primary)] ring-4 ring-[var(--mtrl-sys-color-primary)]/25'
                                : 'scale-125 bg-[var(--mtrl-sys-color-tertiary)] ring-4 ring-[var(--mtrl-sys-color-tertiary)]/25'
                              : isCompleted
                              ? 'bg-[var(--mtrl-sys-color-primary)]/75'
                              : 'border border-[var(--mtrl-sys-color-outline)] bg-transparent'
                          }`}
                        />
                        <span
                          className={`studio-mono text-[11px] transition-colors ${
                            isCurrent
                              ? 'font-semibold text-[var(--mtrl-sys-color-on-surface)]'
                              : 'text-[var(--mtrl-sys-color-on-surface-variant)] group-hover:text-[var(--mtrl-sys-color-on-surface)]'
                          }`}
                        >
                          {stop.yearTag}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Milestone Detail Readout */}
              <div className="rounded-[20px] border border-[var(--studio-rim-border)] bg-[var(--mtrl-sys-color-surface-container)]/65 p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1.5">
                    <h4 className="studio-display text-lg font-semibold text-[var(--mtrl-sys-color-on-surface)] sm:text-xl">
                      {activeStop.title}
                    </h4>
                    <p className="max-w-2xl text-[14.5px] leading-relaxed text-[var(--mtrl-sys-color-on-surface-variant)]">
                      {activeStop.subtitle}
                    </p>
                  </div>

                  {activeStop.score && (
                    <div className="shrink-0 text-right">
                      <span className="studio-mono block text-xl font-semibold text-[var(--mtrl-sys-color-tertiary)]">
                        {activeStop.score}
                      </span>
                      <span className="text-[11px] text-[var(--mtrl-sys-color-on-surface-variant)]">
                        Academic Score
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--mtrl-sys-color-outline-variant)]/35 pt-3.5 text-xs text-[var(--mtrl-sys-color-on-surface-variant)]">
                  <span>{activeStop.highlights.join(' · ')}</span>
                  <span className="studio-mono text-[var(--mtrl-sys-color-primary)]">
                    {progressPercent}% of timeline
                  </span>
                </div>
              </div>

              <Divider variant="full-width" />

              {/* Complete Scannable Milestone Route List */}
              <div className="space-y-2">
                <div className="mb-2 flex items-center justify-between px-1">
                  <span className="studio-mono text-[11px] tracking-wider text-[var(--mtrl-sys-color-on-surface-variant)]">
                    ALL MILESTONES
                  </span>
                  <span className="text-xs text-[var(--mtrl-sys-color-on-surface-variant)]">
                    Select any stop to focus
                  </span>
                </div>

                <div className="space-y-2">
                  {[...stops].reverse().map((stop) => {
                    const chronologicalIndex = stops.findIndex((s) => s.id === stop.id);
                    const isCurrent = chronologicalIndex === safeIndex;
                    const isCompleted = chronologicalIndex < safeIndex;
                    return (
                      <button
                        key={stop.id}
                        type="button"
                        onClick={() => handleSelectStop(chronologicalIndex)}
                        className={`flex w-full items-start justify-between gap-4 rounded-2xl border p-3.5 text-left transition-all duration-200 sm:items-center sm:px-4 ${
                          isCurrent
                            ? 'border-[var(--studio-rim-border-hover)] bg-[var(--mtrl-sys-color-surface-container-high)]/80 shadow-sm'
                            : 'border-transparent bg-transparent hover:border-[var(--studio-rim-border)] hover:bg-[var(--mtrl-sys-color-surface-container)]/50'
                        }`}
                      >
                        <div className="flex min-w-0 items-start gap-3 sm:items-center">
                          <span
                            className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full sm:mt-0 ${
                              isCurrent
                                ? stop.kind === 'experience'
                                  ? 'bg-[var(--mtrl-sys-color-primary)] ring-4 ring-[var(--mtrl-sys-color-primary)]/25'
                                  : 'bg-[var(--mtrl-sys-color-tertiary)] ring-4 ring-[var(--mtrl-sys-color-tertiary)]/25'
                                : isCompleted
                                ? 'bg-[var(--mtrl-sys-color-primary)]/60'
                                : 'border border-[var(--mtrl-sys-color-outline)]'
                            }`}
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <p className="studio-display truncate text-[15px] font-semibold text-[var(--mtrl-sys-color-on-surface)]">
                              {stop.title}
                            </p>
                            <p className="truncate text-xs text-[var(--mtrl-sys-color-on-surface-variant)]">
                              {stop.subtitle}
                            </p>
                          </div>
                        </div>

                        <div className="shrink-0 text-right">
                          <span className="studio-mono block text-xs font-medium text-[var(--mtrl-sys-color-on-surface)]">
                            {stop.period}
                          </span>
                          <span className="studio-mono text-[11px] text-[var(--mtrl-sys-color-on-surface-variant)]">
                            {stop.score ?? (stop.kind === 'experience' ? 'Experience' : 'Education')}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* ====================================================================
            RIGHT COLUMN: LIVE CIRCULAR & WAVY PROFICIENCY METERS
           ==================================================================== */}
        <div className="lg:col-span-4">
          <Card variant="filled" fullWidth noRipple className="studio-tonal-card-high">
            <div className="space-y-6 p-6 sm:p-7">
              {/* Live Circular Wavy Gauge Header */}
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="studio-mono text-xs tracking-wider text-[var(--mtrl-sys-color-tertiary)]">
                    CORE PROFICIENCY
                  </p>
                  <h3 className="studio-display mt-1 text-2xl font-semibold text-[var(--mtrl-sys-color-on-surface)]">
                    My Skills
                  </h3>
                  <p className="mt-1 text-xs text-[var(--mtrl-sys-color-on-surface-variant)]">
                    Focused: {activeSkill.name}
                  </p>
                </div>

                {/* Real M3 Expressive Circular Wavy Progress Ring */}
                <div className="relative flex h-[76px] w-[76px] shrink-0 items-center justify-center">
                  <Progress
                    variant="circular"
                    shape="wavy"
                    thickness="thick"
                    size={76}
                    value={activeSkill.level}
                    max={100}
                    ariaLabel={`${activeSkill.name} mastery ${activeSkill.level} percent`}
                  />
                  <span className="studio-mono pointer-events-none absolute text-sm font-semibold text-[var(--mtrl-sys-color-on-surface)]">
                    {activeSkill.level}%
                  </span>
                </div>
              </div>

              <Divider variant="full-width" />

              {/* Interactive Wavy Linear Skill Bars */}
              <div className="space-y-3">
                {SKILLS.map((skill) => {
                  const isSelected = skill.id === activeSkill.id;
                  return (
                    <button
                      key={skill.id}
                      type="button"
                      onClick={() => setSelectedSkillId(skill.id)}
                      onMouseEnter={() => setSelectedSkillId(skill.id)}
                      className={`w-full space-y-2.5 rounded-2xl border p-3.5 text-left transition-all duration-200 ${
                        isSelected
                          ? 'border-[var(--studio-rim-border-hover)] bg-[var(--mtrl-sys-color-surface-container-low)]/75'
                          : 'border-transparent hover:border-[var(--studio-rim-border)] hover:bg-[var(--mtrl-sys-color-surface-container-low)]/40'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="studio-display text-[15px] font-semibold text-[var(--mtrl-sys-color-on-surface)]">
                          {skill.name}
                        </span>
                        <span className="studio-mono text-sm font-medium text-[var(--mtrl-sys-color-primary)]">
                          {skill.level}%
                        </span>
                      </div>

                      <Progress
                        variant="linear"
                        shape="wavy"
                        thickness="thick"
                        value={skill.level}
                        max={100}
                        ariaLabel={`${skill.name} proficiency ${skill.level} percent`}
                      />

                      <p className="text-xs leading-relaxed text-[var(--mtrl-sys-color-on-surface-variant)]">
                        {skill.note}
                      </p>
                    </button>
                  );
                })}
              </div>

              <Divider variant="full-width" />

              {/* Quiet Key Credentials Footer */}
              <div className="space-y-2 text-xs text-[var(--mtrl-sys-color-on-surface-variant)]">
                <div className="flex items-center justify-between gap-2">
                  <span>B.Tech (CSBS) · AOT</span>
                  <span className="studio-mono font-medium text-[var(--mtrl-sys-color-tertiary)]">
                    8.4 CGPA
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span>Higher Secondary · WBCHSE</span>
                  <span className="studio-mono font-medium text-[var(--mtrl-sys-color-on-surface)]">
                    84.6%
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span>Active Practice</span>
                  <span className="studio-mono font-medium text-[var(--mtrl-sys-color-primary)]">
                    2020 — Present
                  </span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
