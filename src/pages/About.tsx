import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Code2,
  GraduationCap,
  MapPin,
  Palette,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import SEOHead from '@/components/SEOHead';
import { useSkills } from '@/hooks/useSkills';
import { usePersonalInfo } from '@/hooks/usePersonalInfo';
import { useExperiences, useEducation } from '@/hooks/useExperience';

const About = () => {
  const pageRef = useRef<HTMLDivElement>(null);
  const { skills: fetchedSkills, loading: skillsLoading, error: skillsError } = useSkills();
  const { personalInfo } = usePersonalInfo();
  const { experiences: fetchedExperiences, loading: experiencesLoading, error: experiencesError } = useExperiences();
  const { education: fetchedEducation, loading: educationLoading, error: educationError } = useEducation();

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const elements = page.querySelectorAll<HTMLElement>('.reveal');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [fetchedExperiences, fetchedEducation, fetchedSkills, personalInfo]);

  const experiences = [
    ...fetchedExperiences.map((experience) => ({
      year: experience.period.split('-')[0]?.trim() || experience.period,
      title: experience.title,
      company: experience.company,
      description: experience.description,
      type: 'work' as const,
    })),
    ...fetchedEducation.map((education) => ({
      year: education.period.split('-')[0]?.trim() || education.period,
      title: education.degree,
      company: education.school,
      description: education.achievements?.[0] || `Studied at ${education.school}`,
      type: 'education' as const,
    })),
  ].sort((a, b) => (Number.parseInt(b.year, 10) || 0) - (Number.parseInt(a.year, 10) || 0));

  const skillsByCategory = fetchedSkills.reduce((categories, skill) => {
    if (!categories[skill.category]) categories[skill.category] = [];
    categories[skill.category].push({
      name: skill.name,
      level: Math.min(100, Math.max(0, Number.parseInt(skill.level || '0', 10) || 0)),
    });
    return categories;
  }, {} as Record<string, { name: string; level: number }[]>);

  const skills = Object.entries(skillsByCategory).map(([category, items]) => ({
    category,
    icon: category.toLowerCase().includes('design')
      ? <Palette className="h-5 w-5" />
      : <Code2 className="h-5 w-5" />,
    items,
  }));
  const fullName = personalInfo?.full_name || 'Portfolio';
  const initials = fullName.split(' ').map((name) => name[0]).join('').toUpperCase();
  const capabilityCount = skills.reduce((total, category) => total + category.items.length, 0);

  return (
    <>
      <SEOHead
        title={`About - ${fullName}`}
        description={`Learn about ${personalInfo?.full_name || 'me'}, ${personalInfo?.description || 'a passionate developer building amazing web applications.'}`}
        keywords="about, full stack developer, experience, skills, background"
        url={`${window.location.origin}/about`}
      />
      <main ref={pageRef} className="min-h-screen overflow-hidden">
        <section className="relative isolate overflow-hidden border-b border-border/60">
          <div className="hero-pattern pointer-events-none absolute inset-0 opacity-[0.08]" aria-hidden="true" />
          <div className="pointer-events-none absolute -left-48 top-20 h-[30rem] w-[30rem] rounded-full bg-primary/20 blur-[120px]" aria-hidden="true" />
          <div className="pointer-events-none absolute -right-40 top-0 h-[34rem] w-[34rem] rounded-full bg-secondary/10 blur-[130px]" aria-hidden="true" />

          <div className="relative mx-auto grid min-h-[calc(100svh-5rem)] max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-12 lg:py-24">
            <div className="relative z-10 space-y-8">
              <div className="reveal inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                <Sparkles className="h-4 w-4" />
                A little about me
              </div>

              <div className="reveal space-y-5" style={{ transitionDelay: '100ms' }}>
                <h1 className="max-w-3xl text-5xl font-bold leading-[0.98] tracking-[-0.06em] sm:text-6xl md:text-7xl xl:text-8xl">
                  Making the
                  <br />
                  <span className="gradient-text">digital feel</span>
                  <br />
                  a little more human.
                </h1>
                <p className="max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
                  {personalInfo?.description ||
                    'I’m a developer, curious by nature and driven by the small details that turn useful products into memorable experiences.'}
                </p>
              </div>

              <div className="reveal flex flex-wrap items-center gap-3" style={{ transitionDelay: '200ms' }}>
                {personalInfo?.location && (
                  <Badge variant="secondary" className="glass gap-2 rounded-full px-4 py-2 text-sm">
                    <MapPin className="h-4 w-4 text-primary" />
                    {personalInfo.location}
                  </Badge>
                )}
                <Badge variant="secondary" className="glass gap-2 rounded-full px-4 py-2 text-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-50" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
                  </span>
                  Available for hire
                </Badge>
                {personalInfo?.stats?.[1] && (
                  <Badge variant="secondary" className="glass gap-2 rounded-full px-4 py-2 text-sm">
                    <Award className="h-4 w-4 text-primary" />
                    {personalInfo.stats[1].value} {personalInfo.stats[1].label}
                  </Badge>
                )}
              </div>

              <div className="reveal flex flex-wrap items-center gap-4 pt-2" style={{ transitionDelay: '300ms' }}>
                {personalInfo?.resume_url && (
                  <Button size="lg" className="group rounded-full bg-gradient-primary px-6 shadow-glow transition-all duration-300 hover:-translate-y-1" asChild>
                    <a href={personalInfo.resume_url} download>
                      Download résumé
                      <ArrowUpRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </Button>
                )}
                <a
                  href="#journey"
                  className="group inline-flex items-center gap-2 rounded-full px-3 py-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  Explore my journey
                  <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1" />
                </a>
              </div>
            </div>

            <div className="reveal relative mx-auto w-full max-w-[30rem] lg:justify-self-end" style={{ transitionDelay: '180ms' }}>
              <div className="float absolute -right-5 top-8 z-20 hidden rounded-2xl border border-border/70 bg-background/80 p-4 shadow-elegant backdrop-blur-xl sm:block">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Code2 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Crafting with purpose</p>
                    <p className="text-xs text-muted-foreground">Design · Code · Details</p>
                  </div>
                </div>
              </div>

              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-primary p-[1px] shadow-[0_30px_100px_-35px_hsl(var(--primary)/0.55)]">
                <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-primary/30 via-transparent to-secondary/20" aria-hidden="true" />
                {personalInfo?.profile_image_url ? (
                  <img
                    src={personalInfo.profile_image_url}
                    alt={fullName}
                    className="h-full w-full rounded-[calc(2rem-1px)] bg-muted object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center rounded-[calc(2rem-1px)] bg-surface text-8xl font-bold tracking-tighter text-primary sm:text-9xl">
                    {initials || 'A'}
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/95 via-background/40 to-transparent p-7 pt-24 sm:p-9 sm:pt-28">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary-foreground/75">The person behind the pixels</p>
                  <p className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">{fullName}</p>
                  {personalInfo?.location && (
                    <p className="mt-2 flex items-center gap-2 text-sm text-white/70">
                      <MapPin className="h-4 w-4" />
                      {personalInfo.location}
                    </p>
                  )}
                </div>
              </div>

              {(personalInfo?.stats?.[0] || personalInfo?.stats?.[3]) && (
                <div className="relative z-10 -mt-5 grid grid-cols-2 gap-3 px-4 sm:px-8">
                  {[personalInfo?.stats?.[0], personalInfo?.stats?.[3]].filter(Boolean).map((stat, index) => (
                    <div
                      key={`${stat?.label}-${stat?.value}`}
                      className={`reveal rounded-2xl border border-border/70 bg-background/90 p-4 shadow-elegant backdrop-blur-xl ${index === 1 ? 'sm:translate-y-4' : ''}`}
                      style={{ transitionDelay: `${index * 100}ms` }}
                    >
                      <p className="text-2xl font-bold tracking-tight gradient-text sm:text-3xl">{stat?.value}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{stat?.label}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <a href="#journey" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground lg:flex">
              Scroll to explore
              <ArrowDown className="h-4 w-4 animate-bounce-gentle" />
            </a>
          </div>
        </section>

        <section id="journey" className="relative border-b border-border/60 bg-surface/30 py-24 sm:py-32">
          <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" aria-hidden="true" />
          <div className="relative mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
            <div className="mb-14 flex flex-col gap-8 sm:mb-20 sm:flex-row sm:items-end sm:justify-between">
              <div className="reveal max-w-2xl">
                <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-primary">
                  <span className="h-px w-8 bg-primary" />
                  The path so far
                </p>
                <h2 className="text-4xl font-bold tracking-[-0.045em] sm:text-6xl">
                  Every chapter
                  <br />
                  <span className="gradient-text">shaped the next.</span>
                </h2>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
                  A few of the roles, places, and learning moments that brought me here.
                </p>
              </div>
              {!experiencesLoading && !experiencesError && experiences.length > 0 && (
                <div className="reveal flex items-center gap-4 border-l border-primary/30 pl-5">
                  <span className="text-5xl font-bold tabular-nums tracking-tight gradient-text">
                    {String(experiences.length).padStart(2, '0')}
                  </span>
                  <span className="text-xs font-medium uppercase leading-relaxed tracking-[0.18em] text-muted-foreground">
                    chapters
                    <br />
                    and counting
                  </span>
                </div>
              )}
            </div>

            {experiencesLoading || educationLoading ? (
              <div className="flex items-center gap-3 py-12 text-muted-foreground">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                Gathering the story...
              </div>
            ) : experiencesError || educationError ? (
              <Card className="border-destructive/30 bg-card/70">
                <CardContent className="p-8 text-center text-destructive">
                  Journey details could not be loaded. Please try again later.
                </CardContent>
              </Card>
            ) : experiences.length > 0 ? (
              <ol className="relative space-y-5 before:absolute before:bottom-8 before:left-[1.15rem] before:top-8 before:w-px before:bg-gradient-to-b before:from-primary/60 before:via-secondary/30 before:to-transparent sm:space-y-7 sm:before:left-[7.1rem]">
                {experiences.map((experience, index) => (
                  <li
                    key={`${experience.type}-${experience.title}-${index}`}
                    className="reveal relative grid grid-cols-[2.4rem_minmax(0,1fr)] gap-4 sm:grid-cols-[5.5rem_2rem_minmax(0,1fr)] sm:gap-6"
                    style={{ transitionDelay: `${Math.min(index, 5) * 90}ms` }}
                  >
                    <div className="hidden pt-7 text-right sm:block">
                      <p className="text-lg font-bold tabular-nums text-foreground lg:text-2xl">{experience.year}</p>
                      <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                        {experience.type === 'work' ? 'Work' : 'Study'}
                      </p>
                    </div>
                    <div className="relative flex justify-center">
                      <span className={`relative mt-7 flex h-9 w-9 items-center justify-center rounded-full border border-background ring-1 ring-border/70 ${
                        experience.type === 'work' ? 'bg-primary/15 text-primary' : 'bg-secondary/15 text-secondary'
                      }`}>
                        {experience.type === 'work' ? <Briefcase className="h-4 w-4" /> : <GraduationCap className="h-4 w-4" />}
                      </span>
                    </div>
                    <Card className="group overflow-hidden rounded-3xl border-border/70 bg-card/70 transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 hover:shadow-elegant">
                      <CardContent className="p-5 sm:p-7 lg:p-8">
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div className="min-w-0">
                            <div className="mb-3 flex flex-wrap items-center gap-2">
                              <Badge variant="outline" className="rounded-full border-primary/25 text-[10px] uppercase tracking-[0.14em] text-primary">
                                {experience.type === 'work' ? 'Professional experience' : 'Education'}
                              </Badge>
                              <span className="text-xs text-muted-foreground sm:hidden">{experience.year}</span>
                            </div>
                            <h3 className="text-xl font-semibold leading-snug tracking-tight sm:text-2xl">{experience.title}</h3>
                            <p className="mt-2 flex items-center gap-2 font-medium text-primary">
                              <span className="h-px w-5 bg-primary/60" aria-hidden="true" />
                              {experience.company}
                            </p>
                          </div>
                          <span className="hidden font-mono text-xs tracking-widest text-muted-foreground/60 sm:block">
                            {String(index + 1).padStart(2, '0')}
                            <span className="text-primary/70"> / </span>
                            {String(experiences.length).padStart(2, '0')}
                          </span>
                        </div>
                        <p className="mt-5 border-t border-border/60 pt-4 leading-relaxed text-muted-foreground">
                          {experience.description}
                        </p>
                      </CardContent>
                    </Card>
                  </li>
                ))}
              </ol>
            ) : (
              <Card className="rounded-3xl border-dashed border-border bg-card/40">
                <CardContent className="p-10 text-center">
                  <p className="mb-2 font-medium">The next chapter is yours to write.</p>
                  <p className="text-sm text-muted-foreground">Add work experience and education in the Admin Panel to show your journey here.</p>
                </CardContent>
              </Card>
            )}
          </div>
        </section>

        <section id="skills" className="relative overflow-hidden py-24 sm:py-32">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage: 'linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
              maskImage: 'linear-gradient(to bottom, black, transparent 85%)',
            }}
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="reveal mb-12 flex flex-col gap-8 border-b border-border/60 pb-10 md:mb-16 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-primary">
                  <span className="h-px w-8 bg-primary" />
                  The toolkit
                </p>
                <h2 className="text-4xl font-bold tracking-[-0.045em] sm:text-6xl">
                  Curiosity, meet
                  <br />
                  <span className="gradient-text">capability.</span>
                </h2>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
                  A practical mix of skills for taking thoughtful ideas all the way to polished products.
                </p>
              </div>
              {!skillsLoading && !skillsError && skills.length > 0 && (
                <div className="flex items-center gap-6 md:mb-1">
                  <div className="border-r border-border pr-6 text-right">
                    <p className="text-3xl font-bold tabular-nums">{String(capabilityCount).padStart(2, '0')}</p>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Capabilities</p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold tabular-nums gradient-text">{String(skills.length).padStart(2, '0')}</p>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Disciplines</p>
                  </div>
                </div>
              )}
            </div>

            {skillsLoading ? (
              <div className="flex items-center gap-3 py-12 text-muted-foreground">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                Loading capabilities...
              </div>
            ) : skillsError ? (
              <Card className="border-destructive/30 bg-card/70">
                <CardContent className="p-10 text-center text-destructive">
                  Skills could not be loaded. Please try again later.
                </CardContent>
              </Card>
            ) : skills.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2">
                {skills.map((category, categoryIndex) => {
                  const averageLevel = Math.round(category.items.reduce((total, item) => total + item.level, 0) / category.items.length);

                  return (
                    <article
                      key={category.category}
                      className="reveal group relative overflow-hidden rounded-3xl border border-border/70 bg-card/60 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 hover:bg-card hover:shadow-elegant sm:p-8"
                      style={{ transitionDelay: `${Math.min(categoryIndex, 5) * 90}ms` }}
                    >
                      <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />
                      <div className="relative mb-8 flex items-start justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary transition-all duration-500 group-hover:rotate-[-6deg] group-hover:bg-primary group-hover:text-primary-foreground">
                            {category.icon}
                          </div>
                          <div>
                            <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                              Discipline {String(categoryIndex + 1).padStart(2, '0')}
                            </p>
                            <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{category.category}</h3>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold tabular-nums text-foreground">{averageLevel}%</p>
                          <p className="text-[9px] uppercase tracking-[0.16em] text-muted-foreground">Average</p>
                        </div>
                      </div>

                      <div className="relative space-y-5">
                        {category.items.map((skill, skillIndex) => (
                          <div key={skill.name}>
                            <div className="mb-2 flex items-end justify-between gap-4">
                              <span className="font-medium text-foreground/90">{skill.name}</span>
                              <span className="font-mono text-xs tabular-nums text-muted-foreground">{String(skill.level).padStart(2, '0')}</span>
                            </div>
                            <div className="h-1.5 overflow-hidden rounded-full bg-muted/50">
                              <div
                                className="h-full w-0 rounded-full bg-gradient-to-r from-primary via-primary-glow to-secondary transition-[width] duration-1000 ease-out group-[.revealed]:w-[var(--skill-level)]"
                                style={{
                                  '--skill-level': `${skill.level}%`,
                                  transitionDelay: `${categoryIndex * 100 + skillIndex * 70}ms`,
                                } as CSSProperties}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <Card className="rounded-3xl border-dashed border-border bg-card/40">
                <CardContent className="p-10 text-center">
                  <p className="mb-2 font-medium">Good work starts with a good toolkit.</p>
                  <p className="text-sm text-muted-foreground">Add skills in the Admin Panel to showcase your expertise here.</p>
                </CardContent>
              </Card>
            )}

            <div className="reveal mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl border border-primary/20 bg-gradient-to-r from-primary/10 via-card/70 to-secondary/10 p-7 sm:flex-row sm:items-center sm:p-10">
              <div className="max-w-xl">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Have a good one in mind?</p>
                <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">Let’s make something meaningful.</h3>
              </div>
              <Button variant="outline" className="group shrink-0 rounded-full border-primary/30 bg-background/40 px-5 hover:border-primary/60 hover:bg-primary/10" asChild>
                <a href="/contact">
                  Get in touch
                  <ArrowDownRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:translate-y-1" />
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default About;
