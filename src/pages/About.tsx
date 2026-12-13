import { useEffect, useRef } from 'react';
import { Calendar, MapPin, Award, Users, Code, Palette } from 'lucide-react';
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
               <div className="relative mx-auto w-full max-w-xl">
                 <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-gradient-primary p-1 pulse-glow sm:aspect-[5/4] lg:aspect-[4/3]">
                   {personalInfo?.profile_image_url ? (
                     <img 
                       src={personalInfo.profile_image_url} 
                       alt={personalInfo.full_name}
                        className="h-full w-full rounded-lg object-cover object-center"
                     />
                   ) : (
                      <div className="flex h-full w-full items-center justify-center rounded-lg bg-muted text-6xl font-bold text-primary">
                       {personalInfo?.full_name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'AC'}
                     </div>
                   )}
                 </div>
                 {/* Floating stats */}
                 {personalInfo?.stats?.[0] && (
                    <div className="absolute right-3 top-3 hidden max-w-[45%] rounded-lg p-3 sm:block glass">
                     <div className="text-2xl font-bold gradient-text">{personalInfo.stats[0].value}</div>
                      <div className="break-words text-sm text-muted-foreground">{personalInfo.stats[0].label}</div>
                   </div>
                 )}
                 {personalInfo?.stats?.[3] && (
                    <div className="absolute bottom-3 left-3 hidden max-w-[45%] rounded-lg p-3 sm:block glass">
                     <div className="text-2xl font-bold gradient-text">{personalInfo.stats[3].value}</div>
                      <div className="break-words text-sm text-muted-foreground">{personalInfo.stats[3].label}</div>
                   </div>
                 )}
                  {(personalInfo?.stats?.[0] || personalInfo?.stats?.[3]) && (
                    <div className="mt-3 grid grid-cols-2 gap-3 sm:hidden">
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
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 reveal">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">My Journey</h2>
            <p className="text-xl text-muted-foreground">
              A timeline of my professional growth and key milestones
            </p>
          </div>

            <div className="relative">
              {experiencesLoading || educationLoading ? (
                <div className="py-12 text-center text-muted-foreground">Loading journey...</div>
              ) : experiencesError || educationError ? (
                <Card className="border-destructive/30 bg-card">
                  <CardContent className="p-8 text-center text-destructive">
                    Journey details could not be loaded. Please try again later.
                  </CardContent>
                </Card>
              ) : experiences.length > 0 ? (
                <>
                  {/* Timeline line */}
                  <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-primary opacity-30" />

                  <div className="space-y-12">
                    {experiences.map((exp, index) => (
                <div 
                  key={index}
                  className="relative flex min-w-0 items-start gap-4 sm:gap-8"
                >
                   <div className="relative z-10 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-gradient-primary sm:h-16 sm:w-16">
                    <Calendar className="w-6 h-6 text-primary-foreground" />
                  </div>
                  
                   <Card className="min-w-0 flex-1 glass border-primary/20 hover:border-primary/40 transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-2">
                        <Badge 
                          variant={exp.type === 'work' ? 'default' : 'secondary'}
                          className="mb-2"
                        >
                          {exp.year}
                        </Badge>
                        <Badge variant="outline">
                          {exp.type === 'work' ? 'Work' : 'Education'}
                        </Badge>
                      </div>
                      <h3 className="text-xl font-semibold mb-1">{exp.title}</h3>
                      <p className="text-primary font-medium mb-2">{exp.company}</p>
                      <p className="text-muted-foreground">{exp.description}</p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </>
        ) : (
          <Card className="glass border-primary/20">
            <CardContent className="p-8 text-center">
              <p className="text-muted-foreground mb-2">No experience or education data yet.</p>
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