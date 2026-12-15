import { useEffect, useRef } from 'react';
import { MapPin, Award, Users, Code, Palette } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import SEOHead from '@/components/SEOHead';
import { useSkills } from '@/hooks/useSkills';
import { usePersonalInfo } from '@/hooks/usePersonalInfo';
import { useExperiences, useEducation } from '@/hooks/useExperience';

const About = () => {
  const skillsRef = useRef<HTMLDivElement>(null);
  const { skills: fetchedSkills, loading: skillsLoading, error: skillsError } = useSkills();
  const { personalInfo } = usePersonalInfo();
  const { experiences: fetchedExperiences, loading: experiencesLoading, error: experiencesError } = useExperiences();
  const { education: fetchedEducation, loading: educationLoading, error: educationError } = useEducation();

  useEffect(() => {
    let observer: IntersectionObserver | undefined;
    const frame = requestAnimationFrame(() => {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('revealed');
            }
          });
        },
        { threshold: 0.01, rootMargin: '100px' }
      );

      const elements = document.querySelectorAll('.reveal');
      elements.forEach((el) => observer.observe(el));
    });

    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [fetchedExperiences, fetchedEducation, fetchedSkills, personalInfo]);

  // Combine work experiences and education from backend
  const experiences = [
    ...fetchedExperiences.map(exp => ({
      year: exp.period.split('-')[0]?.trim() || exp.period,
      title: exp.title,
      company: exp.company,
      description: exp.description,
      type: 'work' as const
    })),
    ...fetchedEducation.map(edu => ({
      year: edu.period.split('-')[0]?.trim() || edu.period,
      title: edu.degree,
      company: edu.school,
      description: edu.achievements?.[0] || `Studied at ${edu.school}`,
      type: 'education' as const
    }))
  ].sort((a, b) => {
    const yearA = parseInt(a.year) || 0;
    const yearB = parseInt(b.year) || 0;
    return yearB - yearA;
  });

  // Group skills by category from database
  const skillsByCategory = fetchedSkills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push({ 
      name: skill.name, 
      level: Math.min(100, Math.max(0, Number.parseInt(skill.level || '0', 10) || 0))
    });
    return acc;
  }, {} as Record<string, { name: string; level: number }[]>);

  const skills = Object.entries(skillsByCategory).map(([category, items]) => ({
    category,
    icon: category.toLowerCase().includes('design') 
      ? <Palette className="w-5 h-5" />
      : <Code className="w-5 h-5" />,
    items
  }));

  return (
    <>
      <SEOHead 
        title={`About - ${personalInfo?.full_name || 'Portfolio'}`}
        description={`Learn about ${personalInfo?.full_name || 'me'}, ${personalInfo?.description || 'a passionate developer building amazing web applications.'}`}
        keywords="about, full stack developer, experience, skills, background"
        url={`${window.location.origin}/about`}
      />
       <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 reveal">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                  About <span className="gradient-text">Me</span>
                </h1>
                <p className="text-xl text-muted-foreground">
                  Passionate developer with a mission to create digital experiences that matter
                </p>
              </div>

              <div className="prose prose-lg text-muted-foreground">
                <p>
                  {personalInfo?.description || "I'm a full-stack developer with over 5 years of experience building scalable web applications. My journey began with a fascination for how technology can solve real-world problems and create meaningful user experiences."}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                {personalInfo?.location && (
                  <Badge variant="secondary" className="glass">
                    <MapPin className="w-4 h-4 mr-2" />
                    {personalInfo.location}
                  </Badge>
                )}
                <Badge variant="secondary" className="glass">
                  <Users className="w-4 h-4 mr-2" />
                  Available for hire
                </Badge>
                {personalInfo?.stats?.[1] && (
                  <Badge variant="secondary" className="glass">
                    <Award className="w-4 h-4 mr-2" />
                    {personalInfo.stats[1].value} {personalInfo.stats[1].label}
                  </Badge>
                )}
              </div>

              {personalInfo?.resume_url && (
                <Button className="bg-gradient-primary hover:shadow-glow transition-all duration-300" asChild>
                  <a href={personalInfo.resume_url} download>
                    Download Resume
                  </a>
                </Button>
              )}
            </div>

             <div className="reveal min-w-0">
               <div className="mx-auto w-full max-w-md">
                 <div className="aspect-square w-full overflow-hidden rounded-xl bg-gradient-primary p-1 pulse-glow">
                   {personalInfo?.profile_image_url ? (
                     <img 
                       src={personalInfo.profile_image_url} 
                       alt={personalInfo.full_name}
                        className="h-full w-full rounded-lg bg-muted object-contain"
                     />
                   ) : (
                      <div className="flex h-full w-full items-center justify-center rounded-lg bg-muted text-6xl font-bold text-primary">
                       {personalInfo?.full_name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'AC'}
                     </div>
                   )}
                 </div>
                  {(personalInfo?.stats?.[0] || personalInfo?.stats?.[3]) && (
                    <div className="mt-3 grid grid-cols-2 gap-3">
                      {[personalInfo?.stats?.[0], personalInfo?.stats?.[3]].filter(Boolean).map((stat) => (
                        <div key={`${stat?.label}-${stat?.value}`} className="glass min-w-0 rounded-lg p-3">
                          <div className="text-xl font-bold gradient-text">{stat?.value}</div>
                          <div className="break-words text-xs text-muted-foreground">{stat?.label}</div>
                        </div>
                      ))}
                    </div>
                  )}
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="relative overflow-hidden border-y border-border/50 bg-surface/40 py-24">
        <div className="pointer-events-none absolute -right-40 top-12 h-80 w-80 rounded-full bg-primary/10 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
            <div className="reveal">
              <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-primary">
                <span className="h-px w-8 bg-primary" />
                Career / Education
              </p>
              <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
                My <span className="gradient-text">Journey</span>
              </h2>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
                The roles, places, and turning points that have shaped the work I do today.
              </p>
            </div>
            {!experiencesLoading && !experiencesError && experiences.length > 0 && (
              <div className="reveal flex items-center gap-3 border-l border-primary/30 pl-4 md:mb-1">
                <span className="text-4xl font-bold tabular-nums gradient-text">
                  {String(experiences.length).padStart(2, '0')}
                </span>
                <span className="text-xs font-medium uppercase leading-relaxed tracking-[0.18em] text-muted-foreground">
                  Chapters<br />so far
                </span>
              </div>
            )}
          </div>

          <div>
            {experiencesLoading || educationLoading ? (
              <div className="py-12 text-center text-muted-foreground">Loading journey...</div>
            ) : experiencesError || educationError ? (
              <Card className="border-destructive/30 bg-card">
                <CardContent className="p-8 text-center text-destructive">
                  Journey details could not be loaded. Please try again later.
                </CardContent>
              </Card>
            ) : experiences.length > 0 ? (
              <ol className="space-y-1">
                {experiences.map((exp, index) => (
                  <li
                    key={`${exp.type}-${exp.title}-${index}`}
                    className="reveal grid grid-cols-[3.25rem_1.25rem_minmax(0,1fr)] gap-x-3 py-3 sm:grid-cols-[5.5rem_2rem_minmax(0,1fr)] sm:gap-x-5 lg:grid-cols-[8rem_2rem_minmax(0,1fr)] lg:gap-x-6"
                    style={{ animationDelay: `${index * 0.12}s` }}
                  >
                    <div className="pt-5 text-right">
                      <p className="text-sm font-bold tabular-nums text-foreground sm:text-xl lg:text-3xl">
                        {exp.year}
                      </p>
                      <p className="mt-1 hidden text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground sm:block">
                        {exp.type === 'work' ? 'Work' : 'Study'}
                      </p>
                    </div>

                    <div className="relative flex justify-center">
                      <span
                        className={`absolute bottom-0 top-0 w-px bg-gradient-to-b from-primary/50 to-secondary/30 ${
                          index === 0 ? 'top-1/2' : ''
                        } ${index === experiences.length - 1 ? 'bottom-1/2' : ''}`}
                        aria-hidden="true"
                      />
                      <span
                        className={`relative mt-6 h-3 w-3 rounded-full ring-4 ring-background ${
                          exp.type === 'work' ? 'bg-primary' : 'bg-secondary'
                        }`}
                        aria-hidden="true"
                      />
                    </div>

                    <Card className="group min-w-0 overflow-hidden rounded-2xl border border-primary/15 border-l-2 border-l-primary/60 bg-card/60 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-elegant">
                      <CardContent className="p-5 sm:p-7">
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div className="min-w-0">
                            <Badge
                              variant="outline"
                              className="mb-3 rounded-full border-primary/25 text-[10px] uppercase tracking-[0.16em] text-primary"
                            >
                              {exp.type === 'work' ? 'Professional experience' : 'Education'}
                            </Badge>
                            <h3 className="text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
                              {exp.title}
                            </h3>
                            <p className="mt-2 flex items-center gap-2 font-medium text-primary">
                              <span className="h-px w-5 bg-primary/60" aria-hidden="true" />
                              {exp.company}
                            </p>
                          </div>
                          <span className="font-mono text-xs font-medium tracking-widest text-muted-foreground/70">
                            {String(index + 1).padStart(2, '0')}
                            <span className="text-primary/70"> / </span>
                            {String(experiences.length).padStart(2, '0')}
                          </span>
                        </div>
                        <p className="mt-5 border-t border-border/60 pt-4 leading-relaxed text-muted-foreground">
                          {exp.description}
                        </p>
                      </CardContent>
                    </Card>
                  </li>
                ))}
              </ol>
            ) : (
              <Card className="glass border-primary/20">
                <CardContent className="p-8 text-center">
                  <p className="mb-2 text-muted-foreground">No experience or education data yet.</p>
                  <p className="text-sm text-muted-foreground">Add your work experience and education in the Admin Panel to display your journey here.</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="relative overflow-hidden border-t border-border/50 bg-background py-24" ref={skillsRef}>
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: 'linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)',
            backgroundSize: '44px 44px',
            maskImage: 'linear-gradient(to bottom, black, transparent 85%)'
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 grid gap-6 border-b border-border/60 pb-10 md:grid-cols-[1fr_auto] md:items-end reveal">
            <div>
              <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-primary">
                <span className="h-px w-8 bg-primary" />
                Skills / Expertise
              </p>
              <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
                Built for <span className="gradient-text">impact.</span>
              </h2>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
                A practical toolkit for turning complex ideas into polished, dependable digital products.
              </p>
            </div>
            {!skillsLoading && !skillsError && skills.length > 0 && (
              <div className="flex items-center gap-6 md:mb-1">
                <div className="border-r border-border pr-6 text-right">
                  <p className="text-3xl font-bold tabular-nums text-foreground">
                    {String(skills.reduce((total, category) => total + category.items.length, 0)).padStart(2, '0')}
                  </p>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Capabilities</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold tabular-nums gradient-text">
                    {String(skills.length).padStart(2, '0')}
                  </p>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Disciplines</p>
                </div>
              </div>
            )}
          </div>

          <div className="grid gap-px overflow-hidden rounded-lg border border-border/60 bg-border/60 md:grid-cols-2">
            {skillsLoading ? (
              <div className="bg-background py-16 text-center text-muted-foreground md:col-span-2">Loading capabilities...</div>
            ) : skillsError ? (
              <Card className="rounded-none border-0 bg-background md:col-span-2">
                <CardContent className="p-10 text-center text-destructive">Skills could not be loaded. Please try again later.</CardContent>
              </Card>
            ) : skills.length > 0 ? skills.map((skillCategory, categoryIndex) => {
              const averageLevel = Math.round(
                skillCategory.items.reduce((total, item) => total + item.level, 0) / skillCategory.items.length
              );

              return (
                <article
                  key={skillCategory.category}
                  className="group reveal relative min-h-[320px] overflow-hidden bg-card p-6 transition-colors duration-500 hover:bg-surface/70 sm:p-8"
                  style={{ animationDelay: `${categoryIndex * 0.1}s` }}
                >
                  <div className="absolute right-0 top-0 h-20 w-20 bg-gradient-to-bl from-primary/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />
                  <div className="mb-10 flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center border border-primary/25 bg-primary/10 text-primary transition-all duration-500 group-hover:border-primary/50 group-hover:bg-primary group-hover:text-primary-foreground">
                        {skillCategory.icon}
                      </div>
                      <div>
                        <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                          Discipline {String(categoryIndex + 1).padStart(2, '0')}
                        </p>
                        <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{skillCategory.category}</h3>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold tabular-nums text-foreground">{averageLevel}%</p>
                      <p className="text-[9px] uppercase tracking-[0.16em] text-muted-foreground">Average</p>
                    </div>
                  </div>

                  <div className="space-y-5">
                    {skillCategory.items.map((skill, skillIndex) => (
                      <div key={skill.name}>
                        <div className="mb-2 flex items-end justify-between gap-4">
                          <span className="font-medium text-foreground/90">{skill.name}</span>
                          <span className="font-mono text-xs tabular-nums text-muted-foreground">{String(skill.level).padStart(2, '0')}</span>
                        </div>
                        <div className="relative h-1.5 overflow-hidden bg-muted/40">
                          <div
                            className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary via-primary-glow to-secondary transition-[width] duration-1000 ease-out"
                            style={{
                              width: `${skill.level}%`,
                              transitionDelay: `${categoryIndex * 0.1 + skillIndex * 0.08}s`
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              );
            }) : (
              <Card className="rounded-none border-0 bg-background md:col-span-2">
                <CardContent className="p-10 text-center">
                  <p className="mb-2 text-muted-foreground">No skills data yet.</p>
                  <p className="text-sm text-muted-foreground">Add your skills in the Admin Panel to showcase your expertise here.</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>
       </div>
     </>
   );
 };
 
 export default About;