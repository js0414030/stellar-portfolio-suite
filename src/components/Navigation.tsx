import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Github, Linkedin, Mail, Download, Shield, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useAuth } from '@/hooks/useAuth';
import { usePersonalInfo } from '@/hooks/usePersonalInfo';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { user, isAdmin, signOut } = useAuth();
  const { personalInfo } = usePersonalInfo();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Projects', path: '/projects' },
    { name: 'Experience', path: '/experience' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActivePath = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-background/80 backdrop-blur-lg border-b border-border shadow-elegant' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link 
            to="/" 
            className="font-bold text-xl gradient-text hover:scale-105 transition-transform duration-300"
          >
            {personalInfo?.full_name || 'Portfolio'}
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-3 py-2 text-sm font-medium transition-all duration-300 group ${
                  isActivePath(item.path)
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {item.name}
                <span 
                  className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-primary transform transition-transform duration-300 ${
                    isActivePath(item.path) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </Link>
            ))}
          </div>

          {/* Social Links & CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <ThemeToggle />
            {personalInfo?.github_url && (
              <a
                href={personalInfo.github_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="text-muted-foreground hover:text-primary transition-colors duration-300"
              >
                <Github className="w-5 h-5" />
              </a>
            )}
            {personalInfo?.linkedin_url && (
              <a
                href={personalInfo.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="text-muted-foreground hover:text-primary transition-colors duration-300"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            )}
            {isAdmin && (
              <Button 
                variant="outline" 
                size="sm"
                className="glass border-primary/20 hover:border-primary/40 hover:bg-primary/10"
                asChild
              >
                <Link to="/admin">
                  <Shield className="w-4 h-4 mr-2" />
                  Admin
                </Link>
              </Button>
            )}
            {user ? (
              <Button 
                variant="outline" 
                size="sm"
                className="glass border-primary/20 hover:border-primary/40 hover:bg-primary/10"
                onClick={() => signOut()}
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            ) : personalInfo?.resume_url ? (
              <Button 
                variant="outline" 
                size="sm"
                className="glass border-primary/20 hover:border-primary/40 hover:bg-primary/10"
                asChild
              >
https                <a href={personalInfo.resume_url} download>
                  <Download className="w-4 h-4 mr-2" />
                  Resume
                </a>
              </Button>
            ) : null}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/20 transition-all duration-300"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-lg border-b border-border shadow-elegant animate-fade-in z-40">
            <div className="px-4 py-6 space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-3 py-2 text-base font-medium transition-all duration-300 hover:translate-x-2 ${
                    isActivePath(item.path)
                      ? 'text-primary bg-primary/10 rounded-lg'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted/20 rounded-lg'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <div className="flex flex-col space-y-4 px-3 pt-4 border-t border-border/20">
                <div className="flex items-center space-x-4">
                  <ThemeToggle />
                  {personalInfo?.github_url && (
                    <a
                      href={personalInfo.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110"
                      aria-label="GitHub profile"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  )}
                  {personalInfo?.linkedin_url && (
                    <a
                      href={personalInfo.linkedin_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110"
                      aria-label="LinkedIn profile"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                  )}
                </div>
                {isAdmin && (
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="glass border-primary/20 hover:border-primary/40 hover:bg-primary/10 w-full"
                    asChild
                    onClick={() => setIsOpen(false)}
                  >
                    <Link to="/admin">
                      <Shield className="w-4 h-4 mr-2" />
                      Admin Dashboard
                    </Link>
                  </Button>
                )}
                {user ? (
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="glass border-primary/20 hover:border-primary/40 hover:bg-primary/10 w-full"
                    onClick={() => {
                      signOut();
                      setIsOpen(false);
                    }}
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </Button>
                ) : personalInfo?.resume_url ? (
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="glass border-primary/20 hover:border-primary/40 hover:bg-primary/10 w-full"
                    asChild
                  >
                    <a href={personalInfo.resume_url} download>
                      <Download className="w-4 h-4 mr-2" />
                      Download Resume
                    </a>
                  </Button>
                ) : null}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;