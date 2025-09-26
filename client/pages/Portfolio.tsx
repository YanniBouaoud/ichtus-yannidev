import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  ExternalLink, Github, Globe, Smartphone, Monitor,
  ArrowRight, Zap, Target, Users, Star, Award,
  Calendar, TrendingUp, Eye, Heart, Filter,
  Code, Palette, Rocket, TestTube, Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/hooks/useLanguage';
import { useIsMobile } from '@/hooks/use-mobile';

// Fonctions utilitaires
const openWhatsApp = (message: string) => {
  const whatsappNumber = "+33662110445";
  const url = `https://wa.me/${whatsappNumber.replace(/[^\d]/g, '')}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank');
};

const navigateToContact = () => {
  window.history.pushState({}, '', '/contact');
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo({ top: 0, behavior: 'smooth' });
};



export default function Portfolio() {
  const { t } = useLanguage();
  const isMobile = useIsMobile();
  const [selectedCategory, setSelectedCategory] = useState(t('portfolio.categories.all'));
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const categories = [
    t('portfolio.categories.all'),
    t('portfolio.categories.web'),
    t('portfolio.categories.mobile'),
    t('portfolio.categories.ecommerce'),
    t('portfolio.categories.saas'),
    t('portfolio.categories.design')
  ];

  const projects = [
    {
      id: 1,
      title: t('portfolio.projects.eatzee.title'),
      description: t('portfolio.projects.eatzee.description'),
      longDescription: t('portfolio.projects.eatzee.longDescription'),
      category: t('portfolio.categories.mobile'),
      type: t('portfolio.types.mobile'),
      image: "/api/placeholder/600/400",
      technologies: ["React Native", "Node.js", "MongoDB", "Stripe", "Socket.io"],
      features: [
        t('portfolio.projects.eatzee.features.0'),
        t('portfolio.projects.eatzee.features.1'),
        t('portfolio.projects.eatzee.features.2'),
        t('portfolio.projects.eatzee.features.3'),
        t('portfolio.projects.eatzee.features.4'),
        t('portfolio.projects.eatzee.features.5')
      ],
      metrics: {
        users: "10k+",
        rating: 4.8,
        downloads: "25k+"
      },
      duration: t('portfolio.projects.eatzee.duration'),
      year: "2024",
      status: t('portfolio.status.launched'),
      links: {
        live: "https://eatzee.app",
        github: "https://github.com/ichtus-it/eatzee"
      },
      gradient: "from-orange-500 to-red-500",
      client: t('portfolio.projects.eatzee.client')
    },
    {
      id: 2,
      title: t('portfolio.projects.techflow.title'),
      description: t('portfolio.projects.techflow.description'),
      longDescription: t('portfolio.projects.techflow.longDescription'),
      category: t('portfolio.categories.saas'),
      type: t('portfolio.types.web'),
      image: "/api/placeholder/600/400",
      technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Chart.js"],
      features: [
        t('portfolio.projects.techflow.features.0'),
        t('portfolio.projects.techflow.features.1'),
        t('portfolio.projects.techflow.features.2'),
        t('portfolio.projects.techflow.features.3'),
        t('portfolio.projects.techflow.features.4'),
        t('portfolio.projects.techflow.features.5')
      ],
      metrics: {
        users: "5k+",
        rating: 4.9,
        uptime: "99.9%"
      },
      duration: t('portfolio.projects.techflow.duration'),
      year: "2024",
      status: t('portfolio.status.production'),
      links: {
        live: "https://techflow.io",
        github: "https://github.com/ichtus-it/techflow"
      },
      gradient: "from-blue-500 to-purple-500",
      client: t('portfolio.projects.techflow.client')
    },
    {
      id: 3,
      title: t('portfolio.projects.shopmax.title'),
      description: t('portfolio.projects.shopmax.description'),
      longDescription: t('portfolio.projects.shopmax.longDescription'),
      category: t('portfolio.categories.ecommerce'),
      type: t('portfolio.types.web'),
      image: "/api/placeholder/600/400",
      technologies: ["React", "Node.js", "Express", "MySQL", "Redis"],
      features: [
        t('portfolio.projects.shopmax.features.0'),
        t('portfolio.projects.shopmax.features.1'),
        t('portfolio.projects.shopmax.features.2'),
        t('portfolio.projects.shopmax.features.3'),
        t('portfolio.projects.shopmax.features.4'),
        t('portfolio.projects.shopmax.features.5')
      ],
      metrics: {
        sales: "€500k+",
        rating: 4.7,
        vendors: "150+"
      },
      duration: t('portfolio.projects.shopmax.duration'),
      year: "2023",
      status: t('portfolio.status.launched'),
      links: {
        live: "https://shopmax.fr",
        github: null
      },
      gradient: "from-green-500 to-emerald-500",
      client: t('portfolio.projects.shopmax.client')
    },
    {
      id: 4,
      title: t('portfolio.projects.healthtracker.title'),
      description: t('portfolio.projects.healthtracker.description'),
      longDescription: t('portfolio.projects.healthtracker.longDescription'),
      category: t('portfolio.categories.mobile'),
      type: t('portfolio.types.mobile'),
      image: "/api/placeholder/600/400",
      technologies: ["Flutter", "Firebase", "Python", "TensorFlow", "FastAPI"],
      features: [
        t('portfolio.projects.healthtracker.features.0'),
        t('portfolio.projects.healthtracker.features.1'),
        t('portfolio.projects.healthtracker.features.2'),
        t('portfolio.projects.healthtracker.features.3'),
        t('portfolio.projects.healthtracker.features.4'),
        t('portfolio.projects.healthtracker.features.5')
      ],
      metrics: {
        users: "15k+",
        rating: 4.6,
        retention: "85%"
      },
      duration: t('portfolio.projects.healthtracker.duration'),
      year: "2023",
      status: t('portfolio.status.launched'),
      links: {
        live: "https://healthtracker.app",
        github: null
      },
      gradient: "from-pink-500 to-rose-500",
      client: t('portfolio.projects.healthtracker.client')
    },
    {
      id: 5,
      title: t('portfolio.projects.edulearn.title'),
      description: t('portfolio.projects.edulearn.description'),
      longDescription: t('portfolio.projects.edulearn.longDescription'),
      category: t('portfolio.categories.web'),
      type: t('portfolio.types.web'),
      image: "/api/placeholder/600/400",
      technologies: ["Vue.js", "Laravel", "MySQL", "WebRTC", "AWS"],
      features: [
        t('portfolio.projects.edulearn.features.0'),
        t('portfolio.projects.edulearn.features.1'),
        t('portfolio.projects.edulearn.features.2'),
        t('portfolio.projects.edulearn.features.3'),
        t('portfolio.projects.edulearn.features.4'),
        t('portfolio.projects.edulearn.features.5')
      ],
      metrics: {
        students: "8k+",
        courses: "200+",
        completion: "92%"
      },
      duration: t('portfolio.projects.edulearn.duration'),
      year: "2023",
      status: t('portfolio.status.production'),
      links: {
        live: "https://edulearn.school",
        github: null
      },
      gradient: "from-indigo-500 to-purple-500",
      client: t('portfolio.projects.edulearn.client')
    },
    {
      id: 6,
      title: t('portfolio.projects.creativestudio.title'),
      description: t('portfolio.projects.creativestudio.description'),
      longDescription: t('portfolio.projects.creativestudio.longDescription'),
      category: t('portfolio.categories.design'),
      type: t('portfolio.types.web'),
      image: "/api/placeholder/600/400",
      technologies: ["React", "Node.js", "GraphQL", "MongoDB", "Cloudinary"],
      features: [
        t('portfolio.projects.creativestudio.features.0'),
        t('portfolio.projects.creativestudio.features.1'),
        t('portfolio.projects.creativestudio.features.2'),
        t('portfolio.projects.creativestudio.features.3'),
        t('portfolio.projects.creativestudio.features.4'),
        t('portfolio.projects.creativestudio.features.5')
      ],
      metrics: {
        portfolios: "3k+",
        templates: "50+",
        satisfaction: "96%"
      },
      duration: t('portfolio.projects.creativestudio.duration'),
      year: "2024",
      status: t('portfolio.status.beta'),
      links: {
        live: "https://creativestudio.design",
        github: null
      },
      gradient: "from-teal-500 to-cyan-500",
      client: t('portfolio.projects.creativestudio.client')
    }
  ];

  const stats = [
    {
      value: "50+",
      label: t('portfolio.stats.projects'),
      icon: <Rocket className="h-6 w-6" />,
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      value: "95%",
      label: t('portfolio.stats.satisfaction'),
      icon: <Heart className="h-6 w-6" />,
      gradient: "from-pink-500 to-rose-500"
    },
    {
      value: "2M+",
      label: t('portfolio.stats.users'),
      icon: <Users className="h-6 w-6" />,
      gradient: "from-green-500 to-emerald-500"
    },
    {
      value: "4.8/5",
      label: t('portfolio.stats.rating'),
      icon: <Star className="h-6 w-6" />,
      gradient: "from-yellow-500 to-orange-500"
    }
  ];

  const filteredProjects = selectedCategory === t('portfolio.categories.all')
    ? projects
    : projects.filter(project => project.category === selectedCategory);

  const getIcon = (type: string) => {
    if (type === t('portfolio.types.mobile')) {
      return <Smartphone className="h-5 w-5" />;
    } else if (type === t('portfolio.types.web')) {
      return <Monitor className="h-5 w-5" />;
    } else {
      return <Globe className="h-5 w-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -inset-10 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-primary/30 to-cyan-500/30 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-gradient-to-r from-blue-500/30 to-purple-500/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>
      </div>

      {/* Hero Section */}
      <section className={cn(
        "relative z-10",
        isMobile ? "py-16" : "py-20 lg:py-32"
      )}>
        <div className="container mx-auto px-4">
          <div className={cn(
            "mx-auto text-center",
            isMobile ? "max-w-sm space-y-6" : "max-w-4xl space-y-8"
          )}>
            <Badge variant="outline" className="mx-auto bg-primary/10 border-primary/50 animate-in zoom-in-50 duration-500">
              <Award className="h-3 w-3 mr-1" />
              {t('portfolio.badge')}
            </Badge>

            <div className={cn(
              isVisible && "animate-in slide-in-from-bottom-5 duration-1000",
              isMobile ? "space-y-4" : "space-y-6"
            )}>
              <h1 className={cn(
                "font-bold tracking-tight",
                isMobile ? "text-3xl" : "text-4xl lg:text-6xl xl:text-7xl"
              )}>
                {t('portfolio.title')}{' '}
                <span className="bg-gradient-to-r from-primary via-green-400 to-emerald-500 bg-clip-text text-transparent">
                  {t('portfolio.titleHighlight')}
                </span>{' '}
                {t('portfolio.titleEnd')}
              </h1>
              <div className={cn(
                "bg-gradient-to-r from-primary to-cyan-500 rounded-full mx-auto",
                isMobile ? "h-0.5 w-24" : "h-1 w-32"
              )}></div>
            </div>

            <p className={cn(
              "text-muted-foreground mx-auto leading-relaxed animate-in fade-in-50 duration-1000 delay-300",
              isMobile ? "text-lg max-w-sm" : "text-xl max-w-3xl"
            )}>
              {t('portfolio.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className={cn(
        "relative z-10",
        isMobile ? "py-12" : "py-16"
      )}>
        <div className="container mx-auto px-4">
          <div className={cn(
            "mx-auto",
            isMobile ? "grid grid-cols-2 gap-4 max-w-sm" : "grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl"
          )}>
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center group animate-in zoom-in-95 duration-500"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="relative">
                  {!isMobile && (
                    <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-lg blur from-primary to-cyan-500"></div>
                  )}
                  <div className={cn(
                    "relative rounded-lg bg-card/50 backdrop-blur-xl border border-primary/20 transition-all duration-300",
                    isMobile
                      ? "p-4 group-hover:border-primary/30 active:scale-95"
                      : "p-6 group-hover:border-primary/40"
                  )}>
                    <div className={cn(
                      "mx-auto mb-3 rounded-lg flex items-center justify-center bg-gradient-to-r text-white transition-transform duration-300",
                      isMobile
                        ? "w-8 h-8 group-hover:scale-105"
                        : "w-12 h-12 mb-4 group-hover:scale-110",
                      stat.gradient
                    )}>
                      {stat.icon}
                    </div>
                    <div className={cn(
                      "font-bold text-primary mb-1 transition-transform duration-300",
                      isMobile
                        ? "text-lg group-hover:scale-105"
                        : "text-2xl lg:text-3xl group-hover:scale-110"
                    )}>
                      {stat.value}
                    </div>
                    <div className={cn(
                      "text-muted-foreground",
                      isMobile ? "text-xs" : "text-sm"
                    )}>{stat.label}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className={cn(
        "relative z-10",
        isMobile ? "py-6" : "py-8"
      )}>
        <div className="container mx-auto px-4">
          <div className={cn(
            "flex flex-wrap justify-center",
            isMobile ? "gap-2" : "gap-2"
          )}>
            {!isMobile && (
              <Filter className="h-5 w-5 text-muted-foreground mr-2 mt-2" />
            )}
            {categories.map((category) => (
              <Badge
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                className={cn(
                  "cursor-pointer transition-all duration-300 touch-manipulation",
                  isMobile
                    ? "active:scale-95 text-sm px-3 py-1.5"
                    : "hover:scale-105",
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "hover:bg-primary/10"
                )}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className={cn(
        "relative z-10",
        isMobile ? "py-8" : "py-12"
      )}>
        <div className="container mx-auto px-4">
          <div className={cn(
            "gap-6",
            isMobile ? "grid grid-cols-1" : "grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          )}>
            {filteredProjects.map((project, index) => (
              <Card
                key={project.id}
                className={cn(
                  "group transition-all duration-300 border-0 bg-card/50 backdrop-blur-xl cursor-pointer overflow-hidden touch-manipulation",
                  isMobile
                    ? "hover:shadow-lg active:scale-[0.98]"
                    : "hover:shadow-2xl hover:scale-105 animate-in zoom-in-95 duration-500",
                  selectedProject === project.id && "ring-2 ring-primary/50",
                  isMobile && selectedProject === project.id && "scale-[1.02]"
                )}
                style={{ animationDelay: isMobile ? '0ms' : `${index * 100}ms` }}
                onClick={() => setSelectedProject(selectedProject === project.id ? null : project.id)}
              >
                {/* Project Image */}
                <div className={cn(
                  "relative overflow-hidden",
                  isMobile ? "h-40" : "h-48"
                )}>
                  <div className={cn(
                    "absolute inset-0 bg-gradient-to-br opacity-90",
                    project.gradient
                  )}></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-6xl opacity-20">
                      {getIcon(project.type)}
                    </div>
                  </div>
                  <div className={cn(
                    "absolute top-3 left-3",
                    isMobile && "top-2 left-2"
                  )}>
                    <Badge variant="outline" className={cn(
                      "bg-white/90 text-black border-white/50",
                      isMobile ? "text-xs px-2 py-0.5" : ""
                    )}>
                      {project.category}
                    </Badge>
                  </div>
                  <div className={cn(
                    "absolute top-3 right-3",
                    isMobile && "top-2 right-2"
                  )}>
                    <Badge
                      variant={project.status === 'Lancé' ? 'default' : 'outline'}
                      className={cn(
                        project.status === 'Lancé' ? 'bg-green-500 text-white' : 'bg-white/90 text-black',
                        isMobile ? "text-xs px-2 py-0.5" : ""
                      )}
                    >
                      {project.status}
                    </Badge>
                  </div>
                </div>

                <CardContent className={cn(
                  isMobile ? "p-4" : "p-6"
                )}>
                  <div className={cn(
                    isMobile ? "space-y-3" : "space-y-4"
                  )}>
                    {/* Title & Description */}
                    <div>
                      <div className={cn(
                        "flex items-center space-x-2",
                        isMobile ? "mb-1.5" : "mb-2"
                      )}>
                        {getIcon(project.type)}
                        <span className={cn(
                          "text-muted-foreground",
                          isMobile ? "text-xs" : "text-sm"
                        )}>{project.type}</span>
                      </div>
                      <h3 className={cn(
                        "font-semibold group-hover:text-primary transition-colors",
                        isMobile ? "text-lg mb-2" : "text-xl mb-2"
                      )}>
                        {project.title}
                      </h3>
                      <p className={cn(
                        "text-muted-foreground leading-relaxed",
                        isMobile ? "text-sm" : "text-sm"
                      )}>
                        {project.description}
                      </p>
                    </div>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, isMobile ? 2 : 3).map((tech, i) => (
                        <Badge key={i} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                      {project.technologies.length > (isMobile ? 2 : 3) && (
                        <Badge variant="outline" className="text-xs">
                          +{project.technologies.length - (isMobile ? 2 : 3)}
                        </Badge>
                      )}
                    </div>

                    {/* Metrics */}
                    <div className="flex justify-between items-center text-xs">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-3 w-3" />
                        <span>{project.year}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <TrendingUp className="h-3 w-3 text-green-500" />
                        <span>{Object.values(project.metrics)[0]}</span>
                      </div>
                    </div>

                    {/* Expandable Content */}
                    {selectedProject === project.id && (
                      <div className="space-y-4 animate-in slide-in-from-top-2 duration-300">
                        <div className="h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
                        
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {project.longDescription}
                        </p>

                        {/* Features */}
                        <div>
                          <h4 className="font-semibold mb-2 text-primary">{t('portfolio.keyFeatures')} :</h4>
                          <ul className="grid grid-cols-1 gap-1">
                            {project.features.slice(0, 4).map((feature, i) => (
                              <li key={i} className="flex items-center text-sm">
                                <div className="w-1.5 h-1.5 rounded-full bg-primary mr-2 flex-shrink-0"></div>
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Full Tech Stack */}
                        <div>
                          <h4 className="font-semibold mb-2 text-primary">{t('portfolio.technologiesUsed')} :</h4>
                          <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech, i) => (
                              <Badge key={i} variant="outline" className="text-xs">
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        {/* Metrics Detail */}
                        <div>
                          <h4 className="font-semibold mb-2 text-primary">{t('portfolio.results')} :</h4>
                          <div className="grid grid-cols-2 gap-4">
                            {Object.entries(project.metrics).map(([key, value], i) => (
                              <div key={i} className="text-center p-2 rounded bg-primary/10">
                                <div className="font-bold text-primary">{value}</div>
                                <div className="text-xs text-muted-foreground capitalize">{key}</div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Links */}
                        <div className="flex gap-2">
                          {project.links.live && (
                            <Button size="sm" className="flex-1 bg-gradient-to-r from-primary to-green-500 hover:from-green-500 hover:to-primary transition-all duration-300 group">
                              <ExternalLink className="mr-2 h-3 w-3 group-hover:rotate-12 transition-transform" />
                              {t('portfolio.viewSite')}
                            </Button>
                          )}
                          {project.links.github && (
                            <Button size="sm" variant="outline" className="flex-1">
                              <Github className="mr-2 h-3 w-3" />
                              {t('portfolio.sourceCode')}
                            </Button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-muted/20 relative z-10">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-6 mb-16">
            <Badge variant="outline" className="mx-auto bg-primary/10 border-primary/50">
              <Target className="h-3 w-3 mr-1" />
              {t('portfolio.approachBadge')}
            </Badge>
            <h2 className="text-3xl lg:text-5xl font-bold">
              {t('portfolio.approachTitle')}{' '}
              <span className="bg-gradient-to-r from-primary to-cyan-500 bg-clip-text text-transparent">
                {t('portfolio.approachTitleHighlight')}
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t('portfolio.approachSubtitle')}
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
            {[
              {
                icon: <Eye className="h-8 w-8" />,
                title: t('portfolio.process.analysis.title'),
                description: t('portfolio.process.analysis.description'),
                gradient: "from-blue-500 to-cyan-500"
              },
              {
                icon: <Palette className="h-8 w-8" />,
                title: t('portfolio.process.design.title'),
                description: t('portfolio.process.design.description'),
                gradient: "from-purple-500 to-pink-500"
              },
              {
                icon: <Code className="h-8 w-8" />,
                title: t('portfolio.process.development.title'),
                description: t('portfolio.process.development.description'),
                gradient: "from-green-500 to-emerald-500"
              },
              {
                icon: <TestTube className="h-8 w-8" />,
                title: t('portfolio.process.testing.title'),
                description: t('portfolio.process.testing.description'),
                gradient: "from-orange-500 to-red-500"
              }
            ].map((step, index) => (
              <div 
                key={index}
                className="text-center space-y-4 animate-in zoom-in-95 duration-500"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className={cn(
                  "w-16 h-16 mx-auto rounded-xl flex items-center justify-center",
                  "bg-gradient-to-r text-white group-hover:scale-110 transition-transform duration-300",
                  step.gradient
                )}>
                  {step.icon}
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground text-sm">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 via-background to-blue-500/10 relative overflow-hidden z-10">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-primary/20 to-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-3xl lg:text-5xl font-bold">
              {t('portfolio.ctaTitle')}{' '}
              <span className="bg-gradient-to-r from-primary to-cyan-500 bg-clip-text text-transparent">
                {t('portfolio.ctaTitleHighlight')}
              </span>
            </h2>
            <p className="text-xl text-muted-foreground">
              {t('portfolio.ctaSubtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => openWhatsApp(t('whatsapp.discuss'))}
                className="bg-gradient-to-r from-primary to-green-500 hover:from-green-500 hover:to-primary transition-all duration-300 shadow-lg hover:shadow-xl group"
              >
                <Sparkles className="mr-2 h-4 w-4 group-hover:rotate-12 transition-transform" />
                {t('portfolio.ctaPrimary')}
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg" className="hover:bg-primary/10 transition-all duration-300">
                <Award className="mr-2 h-4 w-4" />
                {t('portfolio.ctaSecondary')}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
