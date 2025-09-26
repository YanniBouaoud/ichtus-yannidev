import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ChevronRight, Code, Smartphone, Globe, TestTube, Palette, Rocket, Users, Star, ArrowRight, CheckCircle, Zap, Shield, Target, Sparkles, MousePointer, TrendingUp, Award } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/hooks/useLanguage';
import { AnimatedBackground } from '@/components/AnimatedBackground';
import { TypewriterText } from '@/components/TypewriterText';

const technologies = [
  { name: 'React', icon: '⚛️', description: 'Interface utilisateur moderne', color: 'from-cyan-500 to-blue-500' },
  { name: 'Node.js', icon: '🟢', description: 'Backend performant', color: 'from-green-500 to-emerald-500' },
  { name: 'TypeScript', icon: '🔷', description: 'Code robuste et typé', color: 'from-blue-500 to-indigo-500' },
  { name: 'Next.js', icon: '▲', description: 'Framework full-stack', color: 'from-gray-500 to-slate-500' },
  { name: 'React Native', icon: '📱', description: 'Applications mobiles', color: 'from-purple-500 to-pink-500' },
  { name: 'Vue.js', icon: '💚', description: 'Framework progressif', color: 'from-green-400 to-cyan-400' },
  { name: 'Angular', icon: '🅰️', description: 'Applications enterprise', color: 'from-red-500 to-orange-500' },
  { name: 'Nest.js', icon: '🦅', description: 'Architecture scalable', color: 'from-pink-500 to-rose-500' }
];

const testimonials = [
  {
    name: "Julien Roynette",
    role: "Leader communauté agile, KIABI",
    content: "Ny Hakanto a travaillé au sein de la cellule testing de Kiabi en 2018. J'ai particulièrement apprécié son implication et sa curiosité sur tous les sujets.",
    rating: 5,
    avatar: "JR"
  },
  {
    name: "Stéphane Barinirina", 
    role: "CEO, Eatzee",
    content: "Un accompagnement humain de la phase de conception jusqu'à la réalisation. Professionnels et compétents, merci.",
    rating: 5,
    avatar: "SB"
  },
  {
    name: "Romain Giard",
    role: "Responsable d'activité, AUCHAN",
    content: "Ses qualités techniques et humaines, son goût de l'effort, son implication professionnelle ont été des éléments clés dans la réussite de sa mission.",
    rating: 5,
    avatar: "RG"
  }
];

export default function Index() {
  const { t } = useLanguage();
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const stats = [
    { value: "100%", label: t('hero.stats.clients') },
    { value: "50+", label: t('hero.stats.projects') },
    { value: "5+", label: t('hero.stats.experience') },
    { value: "24h", label: t('hero.stats.support') }
  ];

  const services = [
    {
      icon: <Globe className="h-8 w-8" />,
      title: t('services.webDev.title'),
      description: t('services.webDev.description'),
      features: t('services.webDev.features') as unknown as string[],
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <Smartphone className="h-8 w-8" />,
      title: t('services.mobile.title'), 
      description: t('services.mobile.description'),
      features: t('services.mobile.features') as unknown as string[],
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: <TestTube className="h-8 w-8" />,
      title: t('services.testing.title'),
      description: t('services.testing.description'),
      features: t('services.testing.features') as unknown as string[],
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      icon: <Palette className="h-8 w-8" />,
      title: t('services.design.title'),
      description: t('services.design.description'),
      features: t('services.design.features') as unknown as string[],
      gradient: 'from-orange-500 to-red-500'
    },
    {
      icon: <Rocket className="h-8 w-8" />,
      title: t('services.mvp.title'),
      description: t('services.mvp.description'),
      features: t('services.mvp.features') as unknown as string[],
      gradient: 'from-indigo-500 to-purple-500'
    },
    {
      icon: <Code className="h-8 w-8" />,
      title: t('services.consulting.title'),
      description: t('services.consulting.description'),
      features: t('services.consulting.features') as unknown as string[],
      gradient: 'from-teal-500 to-cyan-500'
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden relative">
      <AnimatedBackground />

      {/* Animated Background Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-10">
        <div className="absolute -inset-10 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-primary/30 to-cyan-500/30 rounded-full blur-3xl animate-pulse-slow"></div>
          <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-gradient-to-r from-blue-500/30 to-purple-500/30 rounded-full blur-3xl animate-pulse-slow delay-1000"></div>
          <div className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-full blur-3xl animate-pulse-slow delay-2000"></div>
          <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-full blur-2xl animate-float"></div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden z-20">
        <div className="container relative mx-auto px-4 z-30">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className={cn("space-y-8", isVisible && "animate-slide-in-left")}>
              <div className="space-y-6">
                <Badge variant="outline" className="w-fit animate-scale-in bg-primary/10 border-primary/50 hover:bg-primary/20 transition-all duration-300">
                  <Zap className="h-3 w-3 mr-1" />
                  {t('hero.badge')}
                </Badge>
                <div className="space-y-4">
                  <h1 className="text-4xl font-bold tracking-tight lg:text-6xl xl:text-7xl leading-tight">
                    {t('hero.title')}{' '}
                    <TypewriterText
                      texts={[
                        t('hero.titleHighlight'),
                        'applications modernes',
                        'solutions innovantes',
                        'expériences digitales'
                      ]}
                      className="gradient-text font-bold"
                      speed={150}
                      delay={3000}
                    />{' '}
                    {t('hero.titleEnd')}
                  </h1>
                  <div className="h-1 w-32 bg-gradient-to-r from-primary to-cyan-500 rounded-full animate-slide-in-left delay-300"></div>
                </div>
                <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed animate-fade-in delay-500">
                  {t('hero.subtitle')}
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 animate-slide-up delay-700">
                <Button size="lg" className="group bg-gradient-to-r from-primary to-green-500 hover:from-green-500 hover:to-primary transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 transform">
                  <MousePointer className="mr-2 h-4 w-4 group-hover:rotate-12 transition-transform" />
                  {t('hero.cta')}
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button variant="outline" size="lg" className="glass-dark hover:bg-primary/10 transition-all duration-300 hover:scale-105 transform">
                  <Award className="mr-2 h-4 w-4" />
                  {t('hero.portfolio')}
                </Button>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-in delay-1000">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center lg:text-left group cursor-pointer">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-cyan-500/20 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="relative p-4 rounded-lg glass-dark border border-primary/20 group-hover:border-primary/40 transition-all duration-300">
                        <div className="text-2xl lg:text-3xl font-bold text-primary group-hover:scale-110 transition-transform duration-300 flex items-center justify-center lg:justify-start">
                          <TrendingUp className="h-5 w-5 mr-2 text-green-400" />
                          {stat.value}
                        </div>
                        <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={cn("relative", isVisible && "animate-slide-in-right")}>
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 via-blue-500/20 to-purple-500/30 rounded-3xl blur-3xl animate-pulse-slow" />
                <div className="relative glass p-8 rounded-3xl border border-primary/20 backdrop-blur-xl hover:border-primary/40 transition-all duration-500 group">
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-cyan-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative z-10">
                    <div className="grid grid-cols-2 gap-6">
                      {technologies.slice(0, 4).map((tech, index) => (
                        <div
                          key={index}
                          className={cn(
                            "group/tech flex items-center space-x-3 p-4 rounded-xl glass-dark border border-white/10",
                            "hover:scale-105 transition-all duration-500 cursor-pointer",
                            "hover:bg-gradient-to-r animate-scale-in",
                            tech.color
                          )}
                          style={{ animationDelay: `${index * 200}ms` }}
                        >
                          <span className="text-3xl group-hover/tech:scale-110 transition-transform duration-300 animate-float">
                            {tech.icon}
                          </span>
                          <div className="min-w-0">
                            <div className="font-semibold text-sm group-hover/tech:text-white transition-colors">
                              {tech.name}
                            </div>
                            <div className="text-xs text-muted-foreground truncate group-hover/tech:text-white/80 transition-colors">
                              {tech.description}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 flex justify-center">
                      <div className="flex space-x-2">
                        {[...Array(8)].map((_, i) => (
                          <div
                            key={i}
                            className={cn(
                              "w-2 h-2 rounded-full animate-pulse",
                              "bg-gradient-to-r from-primary to-cyan-500 group-hover:scale-125 transition-transform duration-300"
                            )}
                            style={{ animationDelay: `${i * 100}ms` }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 lg:py-32 relative z-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-6 mb-16 animate-slide-up">
            <Badge variant="outline" className="mx-auto bg-primary/10 border-primary/50">
              <Target className="h-3 w-3 mr-1" />
              {t('services.badge')}
            </Badge>
            <h2 className="text-3xl lg:text-5xl xl:text-6xl font-bold">
              {t('services.title')}{' '}
              <span className="gradient-text">
                {t('services.titleHighlight')}
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              {t('services.subtitle')}
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Card 
                key={index} 
                className={cn(
                  "group hover:shadow-2xl transition-all duration-500 border-0 glass backdrop-blur-xl",
                  "hover:scale-105 cursor-pointer animate-scale-in"
                )}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <CardHeader className="space-y-4">
                  <div className={cn(
                    "h-12 w-12 rounded-xl flex items-center justify-center",
                    "bg-gradient-to-r group-hover:scale-110 transition-all duration-300",
                    service.gradient
                  )}>
                    <div className="text-white group-hover:rotate-12 transition-transform duration-300">
                      {service.icon}
                    </div>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm group">
                        <CheckCircle className="h-4 w-4 text-primary mr-3 flex-shrink-0 group-hover:scale-110 transition-transform" />
                        <span className="group-hover:text-primary transition-colors">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-20 lg:py-32 bg-muted/20 relative z-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-6 mb-16 animate-slide-up">
            <Badge variant="outline" className="mx-auto bg-primary/10 border-primary/50">
              <Code className="h-3 w-3 mr-1" />
              {t('tech.badge')}
            </Badge>
            <h2 className="text-3xl lg:text-5xl xl:text-6xl font-bold">
              {t('tech.title')}{' '}
              <span className="gradient-text">
                {t('tech.titleHighlight')}
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              {t('tech.subtitle')}
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {technologies.map((tech, index) => (
              <Card 
                key={index} 
                className={cn(
                  "group hover:shadow-2xl transition-all duration-500 border-0 glass backdrop-blur-xl",
                  "hover:scale-110 cursor-pointer animate-scale-in"
                )}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6 text-center">
                  <div className="text-5xl mb-4 group-hover:scale-125 transition-all duration-300 animate-float">
                    {tech.icon}
                  </div>
                  <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                    {tech.name}
                  </h3>
                  <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                    {tech.description}
                  </p>
                  <div className={cn(
                    "mt-4 h-1 w-0 group-hover:w-full transition-all duration-500 mx-auto rounded-full",
                    "bg-gradient-to-r", tech.color
                  )} />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 lg:py-32 relative z-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-6 mb-16 animate-slide-up">
            <Badge variant="outline" className="mx-auto bg-primary/10 border-primary/50">
              <Users className="h-3 w-3 mr-1" />
              {t('testimonials.badge')}
            </Badge>
            <h2 className="text-3xl lg:text-5xl xl:text-6xl font-bold">
              {t('testimonials.title')}{' '}
              <span className="gradient-text">
                {t('testimonials.titleHighlight')}
              </span>
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="border-0 glass backdrop-blur-xl animate-scale-in">
              <CardContent className="p-8 lg:p-12">
                <div className="text-center space-y-8">
                  <div className="flex justify-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className="h-6 w-6 fill-yellow-400 text-yellow-400 animate-pulse"
                        style={{ animationDelay: `${i * 100}ms` }}
                      />
                    ))}
                  </div>
                  <blockquote className="text-lg lg:text-xl font-medium leading-relaxed italic">
                    "{testimonials[currentTestimonial].content}"
                  </blockquote>
                  <div className="flex items-center justify-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-cyan-500 flex items-center justify-center text-white font-bold">
                      {testimonials[currentTestimonial].avatar}
                    </div>
                    <div className="text-left">
                      <div className="font-semibold">{testimonials[currentTestimonial].name}</div>
                      <div className="text-sm text-muted-foreground">{testimonials[currentTestimonial].role}</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-center space-x-3 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={cn(
                    "h-3 w-3 rounded-full transition-all duration-300",
                    index === currentTestimonial 
                      ? "bg-primary scale-125" 
                      : "bg-muted hover:bg-primary/50"
                  )}
                  onClick={() => setCurrentTestimonial(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-r from-primary/10 via-background to-blue-500/10 relative overflow-hidden z-20">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-primary/20 to-blue-500/20 rounded-full blur-3xl animate-pulse-slow" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-slide-up">
            <div className="space-y-4">
              <h2 className="text-3xl lg:text-5xl xl:text-6xl font-bold">
                {t('cta.title')}{' '}
                <span className="gradient-text">
                  {t('cta.titleHighlight')}
                </span> ?
              </h2>
              <div className="h-1 w-48 bg-gradient-to-r from-primary to-cyan-500 rounded-full mx-auto" />
            </div>
            <p className="text-xl text-muted-foreground leading-relaxed">
              {t('cta.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button
                size="lg"
                className="group bg-gradient-to-r from-primary to-green-500 hover:from-green-500 hover:to-primary transition-all duration-300 shadow-lg hover:shadow-xl px-8 py-4 hover:scale-105 transform"
              >
                <Sparkles className="mr-2 h-4 w-4 group-hover:rotate-12 transition-transform" />
                {t('cta.primary')}
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="glass-dark hover:bg-primary/10 transition-all duration-300 px-8 py-4 hover:scale-105 transform border-primary/30 hover:border-primary/60"
              >
                <Target className="mr-2 h-4 w-4" />
                {t('cta.secondary')}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
