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
      <section className="py-20 bg-surface/50" ref={skillsRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 reveal">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Skills & Expertise</h2>
            <p className="text-xl text-muted-foreground">
              Technologies and tools I work with to bring ideas to life
            </p>
          </div>

           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
             {skillsLoading ? (
               <div className="py-12 text-center text-muted-foreground md:col-span-2 lg:col-span-3">Loading skills...</div>
             ) : skillsError ? (
               <Card className="border-destructive/30 bg-card md:col-span-2 lg:col-span-3">
                 <CardContent className="p-8 text-center text-destructive">Skills could not be loaded. Please try again later.</CardContent>
               </Card>
             ) : skills.length > 0 ? skills.map((skillCategory) => (
              <Card 
                key={skillCategory.category}
                 className="glass border-primary/20 hover:border-primary/40 transition-all duration-300"
              >
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="p-2 bg-gradient-primary rounded-lg">
                      {skillCategory.icon}
                    </div>
                    <h3 className="text-xl font-semibold">{skillCategory.category}</h3>
                  </div>

                  <div className="space-y-4">
                    {skillCategory.items.map((skill, skillIndex) => (
                      <div key={skill.name} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium">{skill.name}</span>
                          <span className="text-muted-foreground">{skill.level}%</span>
                        </div>
                        <div className="skill-bar">
                          <div 
                            className="skill-progress"
                            style={{ 
                              width: `${skill.level}%`,
                              transitionDelay: `${skillIndex * 0.1}s`
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )) : (
              <Card className="glass border-primary/20 md:col-span-2 lg:col-span-3">
                <CardContent className="p-8 text-center">
                  <p className="text-muted-foreground mb-2">No skills data yet.</p>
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