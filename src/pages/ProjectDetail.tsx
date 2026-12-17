import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, ExternalLink, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import SEOHead from '@/components/SEOHead';
import { useProjectById } from '@/hooks/useProjects';

const ProjectDetail = () => {
  const { id } = useParams();
  const { project, loading, error } = useProjectById(id || '');

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          <p className="text-muted-foreground">Loading project...</p>
        </div>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center px-4">
        <div className="max-w-md text-center">
          <h1 className="mb-3 text-2xl font-bold">Project not found</h1>
          <p className="mb-6 text-muted-foreground">
            {error || 'This project may have been removed or is no longer available.'}
          </p>
          <Button asChild className="bg-gradient-primary">
            <Link to="/projects">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Projects
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <>
      <SEOHead
        title={`${project.title} - Project`}
        description={project.description}
        keywords={`${project.tags.join(', ')}, project details, portfolio`}
      />
      <div className="min-h-screen">
        <section className="relative overflow-hidden border-b border-border/60 bg-gradient-hero/5 py-12 sm:py-20">
          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-primary/15 blur-[120px]" aria-hidden="true" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link to="/projects">
              <Button variant="outline" className="mb-10 rounded-full border-primary/20 bg-background/40 hover:border-primary/40">
                <ArrowLeft className="mr-2 h-4 w-4" />
                All projects
              </Button>
            </Link>

            <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto]">
              <div className="max-w-3xl space-y-6">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="glass rounded-full px-3">{tag}</Badge>
                  ))}
                </div>
                <div>
                  <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-primary">{project.category}</p>
                  <h1 className="text-4xl font-bold tracking-[-0.05em] sm:text-6xl">{project.title}</h1>
                  <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{project.description}</p>
                </div>
              </div>

              {(project.live_url || project.github_url) && (
                <div className="flex flex-wrap gap-3">
                  {project.live_url && (
                    <Button className="rounded-full bg-gradient-primary px-5 shadow-glow" asChild>
                      <a href={project.live_url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Live project
                      </a>
                    </Button>
                  )}
                  {project.github_url && (
                    <Button variant="outline" className="rounded-full border-primary/20 bg-background/40 px-5" asChild>
                      <a href={project.github_url} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2 h-4 w-4" />
                        Source code
                      </a>
                    </Button>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:px-8">
            <div className="overflow-hidden rounded-3xl border border-border/70 bg-card/60">
              {project.image_url ? (
                <img
                  src={project.image_url}
                  alt={`${project.title} project`}
                  className="aspect-video h-full w-full object-cover"
                />
              ) : (
                <div className="flex aspect-video items-center justify-center bg-gradient-to-br from-primary/20 via-background to-secondary/20">
                  <span className="text-8xl font-bold tracking-tighter text-primary/40">{project.title.charAt(0)}</span>
                </div>
              )}
            </div>

            <Card className="h-fit rounded-3xl border-border/70 bg-card/60">
              <CardContent className="space-y-6 p-6">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Project details</p>
                  <h2 className="text-xl font-semibold">At a glance</h2>
                </div>
                <div className="flex items-center gap-3 border-t border-border/60 pt-5">
                  <Calendar className="h-4 w-4 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Date</p>
                    <p className="font-medium">{project.date}</p>
                  </div>
                </div>
                <div className="border-t border-border/60 pt-5">
                  <p className="mb-3 text-xs text-muted-foreground">Built with</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="border-border/70">{tag}</Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-3xl border-border/70 bg-card/60 lg:col-span-2">
              <CardContent className="p-6 sm:p-8">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">Overview</p>
                <h2 className="mb-4 text-2xl font-semibold tracking-tight">About this project</h2>
                <p className="max-w-4xl whitespace-pre-line leading-relaxed text-muted-foreground">{project.description}</p>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </>
  );
};

export default ProjectDetail;
