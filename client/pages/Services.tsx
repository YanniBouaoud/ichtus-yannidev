import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Globe, Smartphone, TestTube, Palette, Rocket, Code,
  CheckCircle, ArrowRight, Zap, Target, Users, Star,
  Clock, Shield, TrendingUp, Award, Sparkles, MousePointer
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


export default function Services() {
  const { t } = useLanguage();
  const isMobile = useIsMobile();
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const services = [
    {
      id: 'web-dev',
      icon: <Globe className="h-12 w-12" />,
      title: t('services.detailed.webDev.title'),
      description: t('services.detailed.webDev.description'),
      longDescription: t('services.detailed.webDev.longDescription'),
      features: [
        t('services.detailed.webDev.features.0'),
        t('services.detailed.webDev.features.1'),
        t('services.detailed.webDev.features.2'),
        t('services.detailed.webDev.features.3'),
        t('services.detailed.webDev.features.4'),
        t('services.detailed.webDev.features.5')
      ],
      technologies: ["React", "Next.js", "Vue.js", "Node.js", "TypeScript"],
      gradient: 'from-blue-500 to-cyan-500',
      price: t('services.detailed.webDev.price'),
      duration: t('services.detailed.webDev.duration')
    },
    {
      id: 'mobile-dev',
      icon: <Smartphone className="h-12 w-12" />,
      title: t('services.detailed.mobile.title'),
      description: t('services.detailed.mobile.description'),
      longDescription: t('services.detailed.mobile.longDescription'),
      features: [
        t('services.detailed.mobile.features.0'),
        t('services.detailed.mobile.features.1'),
        t('services.detailed.mobile.features.2'),
        t('services.detailed.mobile.features.3'),
        t('services.detailed.mobile.features.4'),
        t('services.detailed.mobile.features.5')
      ],
      technologies: ["React Native", "Flutter", "Swift", "Kotlin", "Expo"],
      gradient: 'from-purple-500 to-pink-500',
      price: t('services.detailed.mobile.price'),
      duration: t('services.detailed.mobile.duration')
    },
    {
      id: 'testing',
      icon: <TestTube className="h-12 w-12" />,
      title: t('services.detailed.testing.title'),
      description: t('services.detailed.testing.description'),
      longDescription: t('services.detailed.testing.longDescription'),
      features: [
        t('services.detailed.testing.features.0'),
        t('services.detailed.testing.features.1'),
        t('services.detailed.testing.features.2'),
        t('services.detailed.testing.features.3'),
        t('services.detailed.testing.features.4'),
        t('services.detailed.testing.features.5')
      ],
      technologies: ["Jest", "Cypress", "Playwright", "Vitest", "Testing Library"],
      gradient: 'from-green-500 to-emerald-500',
      price: t('services.detailed.testing.price'),
      duration: t('services.detailed.testing.duration')
    },
    {
      id: 'design',
      icon: <Palette className="h-12 w-12" />,
      title: t('services.detailed.design.title'),
      description: t('services.detailed.design.description'),
      longDescription: t('services.detailed.design.longDescription'),
      features: [
        t('services.detailed.design.features.0'),
        t('services.detailed.design.features.1'),
        t('services.detailed.design.features.2'),
        t('services.detailed.design.features.3'),
        t('services.detailed.design.features.4'),
        t('services.detailed.design.features.5')
      ],
      technologies: ["Figma", "Adobe Creative Suite", "Framer", "Principle"],
      gradient: 'from-orange-500 to-red-500',
      price: t('services.detailed.design.price'),
      duration: t('services.detailed.design.duration')
    },
    {
      id: 'mvp',
      icon: <Rocket className="h-12 w-12" />,
      title: t('services.detailed.mvp.title'),
      description: t('services.detailed.mvp.description'),
      longDescription: t('services.detailed.mvp.longDescription'),
      features: [
        t('services.detailed.mvp.features.0'),
        t('services.detailed.mvp.features.1'),
        t('services.detailed.mvp.features.2'),
        t('services.detailed.mvp.features.3'),
        t('services.detailed.mvp.features.4'),
        t('services.detailed.mvp.features.5')
      ],
      technologies: ["No-code/Low-code", "React", "Node.js", "Firebase"],
      gradient: 'from-indigo-500 to-purple-500',
      price: t('services.detailed.mvp.price'),
      duration: t('services.detailed.mvp.duration')
    },
    {
      id: 'consulting',
      icon: <Code className="h-12 w-12" />,
      title: t('services.detailed.consulting.title'),
      description: t('services.detailed.consulting.description'),
      longDescription: t('services.detailed.consulting.longDescription'),
      features: [
        t('services.detailed.consulting.features.0'),
        t('services.detailed.consulting.features.1'),
        t('services.detailed.consulting.features.2'),
        t('services.detailed.consulting.features.3'),
        t('services.detailed.consulting.features.4'),
        t('services.detailed.consulting.features.5')
      ],
      technologies: ["Architecture", "DevOps", "CI/CD", "Cloud"],
      gradient: 'from-teal-500 to-cyan-500',
      price: t('services.detailed.consulting.price'),
      duration: t('services.detailed.consulting.duration')
    }
  ];

  const processSteps = [
    {
      step: "01",
      title: t('services.process.discovery.title'),
      description: t('services.process.discovery.description'),
      icon: <Target className="h-8 w-8" />
    },
    {
      step: "02",
      title: t('services.process.design.title'),
      description: t('services.process.design.description'),
      icon: <Palette className="h-8 w-8" />
    },
    {
      step: "03",
      title: t('services.process.development.title'),
      description: t('services.process.development.description'),
      icon: <Code className="h-8 w-8" />
    },
    {
      step: "04",
      title: t('services.process.delivery.title'),
      description: t('services.process.delivery.description'),
      icon: <Rocket className="h-8 w-8" />
    }
  ];

  const testimonials = [
    {
      name: t('services.testimonials.client1.name'),
      role: t('services.testimonials.client1.role'),
      content: t('services.testimonials.client1.content'),
      avatar: "MD",
      rating: 5
    },
    {
      name: t('services.testimonials.client2.name'),
      role: t('services.testimonials.client2.role'),
      content: t('services.testimonials.client2.content'),
      avatar: "PM",
      rating: 5
    }
  ];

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
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <Badge variant="outline" className="mx-auto bg-primary/10 border-primary/50 animate-in zoom-in-50 duration-500">
              <Sparkles className="h-3 w-3 mr-1" />
              {t('services.badge')}
            </Badge>
            
            <div className={cn("space-y-6", isVisible && "animate-in slide-in-from-bottom-5 duration-1000")}>
              <h1 className="text-4xl lg:text-6xl xl:text-7xl font-bold tracking-tight">
                {t('services.title')}{' '}
                <span className="bg-gradient-to-r from-primary via-green-400 to-emerald-500 bg-clip-text text-transparent">
                  {t('services.titleHighlight')}
                </span>{' '}
                {t('services.titleEnd')}
              </h1>
              <div className="h-1 w-32 bg-gradient-to-r from-primary to-cyan-500 rounded-full mx-auto"></div>
            </div>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed animate-in fade-in-50 duration-1000 delay-300">
              {t('services.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 relative z-10">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Card 
                key={service.id} 
                className={cn(
                  "group hover:shadow-2xl transition-all duration-500 border-0 bg-card/50 backdrop-blur-xl cursor-pointer",
                  "hover:scale-105 animate-in zoom-in-95 duration-500",
                  selectedService === service.id && "ring-2 ring-primary/50 scale-105"
                )}
                style={{ animationDelay: `${index * 150}ms` }}
                onClick={() => setSelectedService(selectedService === service.id ? null : service.id)}
              >
                <CardContent className="p-6">
                  <div className="space-y-6">
                    {/* Icon & Title */}
                    <div className="space-y-4">
                      <div className={cn(
                        "h-16 w-16 rounded-xl flex items-center justify-center",
                        "bg-gradient-to-r group-hover:scale-110 transition-all duration-300",
                        service.gradient
                      )}>
                        <div className="text-white group-hover:rotate-12 transition-transform duration-300">
                          {service.icon}
                        </div>
                      </div>
                      
                      <div>
                        <h3 className="text-xl font-semibold group-hover:text-primary transition-colors mb-2">
                          {service.title}
                        </h3>
                        <p className="text-muted-foreground">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    {/* Price & Duration */}
                    <div className="flex justify-between items-center text-sm">
                      <div className="flex items-center space-x-2">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="font-semibold text-primary">{service.price}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-blue-500" />
                        <span className="text-muted-foreground">{service.duration}</span>
                      </div>
                    </div>

                    {/* Expandable Content */}
                    {selectedService === service.id && (
                      <div className="space-y-4 animate-in slide-in-from-top-2 duration-300">
                        <div className="h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
                        
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {service.longDescription}
                        </p>

                        {/* Features */}
                        <div>
                          <h4 className="font-semibold mb-3 text-primary">{t('services.featuresIncluded')} :</h4>
                          <ul className="grid grid-cols-1 gap-2">
                            {service.features.map((feature, i) => (
                              <li key={i} className="flex items-center text-sm">
                                <CheckCircle className="h-3 w-3 text-green-500 mr-2 flex-shrink-0" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Technologies */}
                        <div>
                          <h4 className="font-semibold mb-3 text-primary">{t('services.technologies')} :</h4>
                          <div className="flex flex-wrap gap-2">
                            {service.technologies.map((tech, i) => (
                              <Badge key={i} variant="outline" className="text-xs">
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <Button className="w-full bg-gradient-to-r from-primary to-green-500 hover:from-green-500 hover:to-primary transition-all duration-300 group">
                          <MousePointer className="mr-2 h-4 w-4 group-hover:rotate-12 transition-transform" />
                          {t('services.getQuote')}
                          <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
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
              {t('services.processBadge')}
            </Badge>
            <h2 className="text-3xl lg:text-5xl font-bold">
              {t('services.processTitle')}{' '}
              <span className="bg-gradient-to-r from-primary to-cyan-500 bg-clip-text text-transparent">
                {t('services.processTitleHighlight')}
              </span>
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <div 
                key={step.step}
                className="text-center space-y-4 animate-in zoom-in-95 duration-500"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="relative">
                  <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-r from-primary to-cyan-500 flex items-center justify-center text-white font-bold text-2xl">
                    {step.step}
                  </div>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                    {step.icon}
                  </div>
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

      {/* Testimonials Section */}
      <section className="py-20 relative z-10">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-6 mb-16">
            <Badge variant="outline" className="mx-auto bg-primary/10 border-primary/50">
              <Users className="h-3 w-3 mr-1" />
              {t('services.testimonialsBadge')}
            </Badge>
            <h2 className="text-3xl lg:text-5xl font-bold">
              {t('services.testimonialsTitle')}{' '}
              <span className="bg-gradient-to-r from-primary to-cyan-500 bg-clip-text text-transparent">
                {t('services.testimonialsTitleHighlight')}
              </span>
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card 
                key={index}
                className="border-0 bg-card/50 backdrop-blur-xl animate-in slide-in-from-bottom-5 duration-500"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex space-x-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    
                    <blockquote className="text-muted-foreground italic">
                      "{testimonial.content}"
                    </blockquote>
                    
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-cyan-500 flex items-center justify-center text-white font-bold text-sm">
                        {testimonial.avatar}
                      </div>
                      <div>
                        <div className="font-semibold">{testimonial.name}</div>
                        <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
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
              {t('services.ctaTitle')}{' '}
              <span className="bg-gradient-to-r from-primary to-cyan-500 bg-clip-text text-transparent">
                {t('services.ctaTitleHighlight')}
              </span> ?
            </h2>
            <p className="text-xl text-muted-foreground">
              {t('services.ctaSubtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => openWhatsApp(t('whatsapp.quote'))}
                className="bg-gradient-to-r from-primary to-green-500 hover:from-green-500 hover:to-primary transition-all duration-300 shadow-lg hover:shadow-xl group"
              >
                <Sparkles className="mr-2 h-4 w-4 group-hover:rotate-12 transition-transform" />
                {t('cta.quote')}
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={navigateToContact}
                className="hover:bg-primary/10 transition-all duration-300"
              >
                <Shield className="mr-2 h-4 w-4" />
                {t('cta.secondary')}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
