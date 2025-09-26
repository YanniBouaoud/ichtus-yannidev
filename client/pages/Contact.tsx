import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Mail, Phone, MapPin, Clock, Send, ArrowRight,
  MessageSquare, Zap, CheckCircle, AlertCircle,
  User, Building, FileText, Rocket, Heart,
  Github, Linkedin, Twitter, Globe, Smartphone,
  Code, Palette, TestTube, Target
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/hooks/useLanguage';


// Formulaire de contact
interface ContactForm {
  name: string;
  email: string;
  company: string;
  phone: string;
  service: string;
  budget: string;
  timeline: string;
  message: string;
}

export default function Contact() {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState<ContactForm>({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    budget: '',
    timeline: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Informations de contact avec traductions
  const contactInfo = [
    {
      icon: <Mail className="h-6 w-6" />,
      title: t('contact.info.email.title'),
      value: "contact@ichtus-it.com",
      description: t('contact.info.email.description'),
      gradient: 'from-blue-500 to-cyan-500',
      href: "mailto:contact@ichtus-it.com"
    },
    {
      icon: <Phone className="h-6 w-6" />,
      title: t('contact.info.phone.title'),
      value: "+33 6 62 11 04 45",
      description: t('contact.info.phone.description'),
      gradient: 'from-green-500 to-emerald-500',
      href: "https://wa.me/33662110445"
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: t('contact.info.address.title'),
      value: t('contact.info.address.value2'),
      description: t('contact.info.address.description'),
      gradient: 'from-purple-500 to-pink-500',
      href: "https://maps.google.com"
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: t('contact.info.address.title'),
      value: t('contact.info.address.value'),
      description: t('contact.info.address.description'),
      gradient: 'from-[#FF005E]/50 to-[#FF005E]',
      href: "https://maps.google.com"
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: t('contact.info.hours.title'),
      value: t('contact.info.hours.value'),
      description: t('contact.info.hours.description'),
      gradient: 'from-orange-500 to-red-500',
      href: ""
    }
  ];

  // Services pour le formulaire avec traductions
  const services = [
    { value: 'web-dev', label: t('contact.form.services.webDev') },
    { value: 'mobile-dev', label: t('contact.form.services.mobile') },
    { value: 'design', label: t('contact.form.services.design') },
    { value: 'consulting', label: t('contact.form.services.consulting') },
    { value: 'mvp', label: t('contact.form.services.mvp') },
    { value: 'other', label: t('contact.form.services.other') }
  ];

  // Budgets pour le formulaire avec traductions
  const budgets = [
    { value: 'small', label: t('contact.form.budgets.small') },
    { value: 'medium', label: t('contact.form.budgets.medium') },
    { value: 'large', label: t('contact.form.budgets.large') },
    { value: 'enterprise', label: t('contact.form.budgets.enterprise') },
    { value: 'discuss', label: t('contact.form.budgets.discuss') }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Simulation d'envoi (à remplacer par l'API SMTP Google)
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({
          name: '', email: '', company: '', phone: '',
          service: '', budget: '', timeline: '', message: ''
        });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -inset-10 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-primary/30 to-cyan-500/30 rounded-full blur-3xl animate-float"></div>
          <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-gradient-to-r from-blue-500/30 to-purple-500/30 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 z-10">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-8 max-w-4xl mx-auto">
            <div className={cn("space-y-6", isVisible && "animate-in slide-in-from-bottom-5 duration-1000")}>
              <Badge variant="outline" className="mx-auto bg-primary/10 border-primary/50">
                <MessageSquare className="h-3 w-3 mr-1" />
                {t('contact.badge')}
              </Badge>
              
              <h1 className="text-4xl lg:text-6xl xl:text-7xl font-bold leading-tight">
                {t('contact.title')}{' '}
                <span className="bg-gradient-to-r from-primary to-cyan-500 bg-clip-text text-transparent">
                  {t('contact.titleHighlight')}
                </span>
              </h1>
              
              <div className="h-1 w-32 bg-gradient-to-r from-primary to-cyan-500 rounded-full mx-auto"></div>
            </div>
            
            <p className={cn(
              "text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto",
              isVisible && "animate-in fade-in-50 duration-1000 delay-300"
            )}>
              {t('contact.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 relative z-10">
        <div className="container mx-auto px-">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5 max-w-6xl mx-auto">
            {contactInfo.map((info, index) => (
              <Card 
                key={index}
                className={cn(
                  "group hover:shadow-2xl transition-all duration-500 border-0 bg-card/50 backdrop-blur-xl cursor-pointer",
                  "hover:scale-105 animate-in zoom-in-95 duration-500",
                  info.href && "hover:cursor-pointer"
                )}
                style={{ animationDelay: `${index * 150}ms` }}
                onClick={() => info.href && window.open(info.href, info.href.startsWith('http') ? '_blank' : '_self')}
              >
                <CardContent className="p-6 text-center">
                  <div className="space-y-4">
                    <div className={cn(
                      "mx-auto h-12 w-12 rounded-xl flex items-center justify-center",
                      "bg-gradient-to-r group-hover:scale-110 transition-all duration-300",
                      info.gradient
                    )}>
                      <div className="text-white group-hover:rotate-12 transition-transform duration-300">
                        {info.icon}
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm text-muted-foreground mb-1">{info.title}</h3>
                      <p className="font-bold group-hover:text-primary transition-colors">{info.value}</p>
                      <p className="text-xs text-muted-foreground mt-1">{info.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-20 lg:py-32 relative z-10">
        <div className="container mx-auto px-4">
          <div className="grid gap-16 lg:grid-cols-2 lg:gap-24 max-w-7xl mx-auto">
            
            {/* Formulaire de contact */}
            <div className="space-y-8 animate-in slide-in-from-left-5 duration-1000 delay-500">
              <div className="space-y-4">
                <h2 className="text-3xl lg:text-4xl font-bold">
                  {t('contact.form.title')}{' '}
                  <span className="bg-gradient-to-r from-primary to-cyan-500 bg-clip-text text-transparent">
                    {t('contact.form.titleHighlight')}
                  </span>
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {t('contact.form.subtitle')}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid gap-8 md:grid-cols-2">
                  <div className="space-y-3 group">
                    <label className="text-sm font-semibold text-foreground/80 flex items-center space-x-2">
                      <User className="h-4 w-4 text-primary" />
                      <span>{t('contact.form.labels.name')} *</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-cyan-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-500 blur-sm"></div>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="relative w-full pl-4 pr-4 py-4 bg-card/60 backdrop-blur-xl border-2 border-primary/20 rounded-xl focus:ring-4 focus:ring-primary/20 focus:border-primary/60 hover:border-primary/40 transition-all duration-500 placeholder:text-muted-foreground/60 font-medium shadow-lg hover:shadow-xl focus:shadow-2xl"
                        placeholder={t('contact.form.placeholders.name')}
                      />
                      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/5 to-cyan-500/5 opacity-0 focus-within:opacity-100 pointer-events-none transition-opacity duration-300"></div>
                    </div>
                  </div>

                  <div className="space-y-3 group">
                    <label className="text-sm font-semibold text-foreground/80 flex items-center space-x-2">
                      <Mail className="h-4 w-4 text-primary" />
                      <span>{t('contact.form.labels.email')} *</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-cyan-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-500 blur-sm"></div>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="relative w-full pl-4 pr-4 py-4 bg-card/60 backdrop-blur-xl border-2 border-primary/20 rounded-xl focus:ring-4 focus:ring-primary/20 focus:border-primary/60 hover:border-primary/40 transition-all duration-500 placeholder:text-muted-foreground/60 font-medium shadow-lg hover:shadow-xl focus:shadow-2xl"
                        placeholder={t('contact.form.placeholders.email')}
                      />
                      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/5 to-cyan-500/5 opacity-0 focus-within:opacity-100 pointer-events-none transition-opacity duration-300"></div>
                    </div>
                  </div>
                </div>

                <div className="grid gap-8 md:grid-cols-2">
                  <div className="space-y-3 group">
                    <label className="text-sm font-semibold text-foreground/80 flex items-center space-x-2">
                      <Building className="h-4 w-4 text-primary" />
                      <span>{t('contact.form.labels.company')}</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-cyan-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-500 blur-sm"></div>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="relative w-full pl-4 pr-4 py-4 bg-card/60 backdrop-blur-xl border-2 border-primary/20 rounded-xl focus:ring-4 focus:ring-primary/20 focus:border-primary/60 hover:border-primary/40 transition-all duration-500 placeholder:text-muted-foreground/60 font-medium shadow-lg hover:shadow-xl focus:shadow-2xl"
                        placeholder={t('contact.form.placeholders.company')}
                      />
                      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/5 to-cyan-500/5 opacity-0 focus-within:opacity-100 pointer-events-none transition-opacity duration-300"></div>
                    </div>
                  </div>

                  <div className="space-y-3 group">
                    <label className="text-sm font-semibold text-foreground/80 flex items-center space-x-2">
                      <Phone className="h-4 w-4 text-primary" />
                      <span>{t('contact.form.labels.phone')}</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-cyan-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-500 blur-sm"></div>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="relative w-full pl-4 pr-4 py-4 bg-card/60 backdrop-blur-xl border-2 border-primary/20 rounded-xl focus:ring-4 focus:ring-primary/20 focus:border-primary/60 hover:border-primary/40 transition-all duration-500 placeholder:text-muted-foreground/60 font-medium shadow-lg hover:shadow-xl focus:shadow-2xl"
                        placeholder={t('contact.form.placeholders.phone')}
                      />
                      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/5 to-cyan-500/5 opacity-0 focus-within:opacity-100 pointer-events-none transition-opacity duration-300"></div>
                    </div>
                  </div>
                </div>

                <div className="grid gap-8 md:grid-cols-2">
                  <div className="space-y-3 group">
                    <label className="text-sm font-semibold text-foreground/80 flex items-center space-x-2">
                      <Code className="h-4 w-4 text-primary" />
                      <span>{t('contact.form.labels.service')} *</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-cyan-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-500 blur-sm"></div>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                        required
                        className="relative w-full pl-4 pr-4 py-4 bg-card/60 backdrop-blur-xl border-2 border-primary/20 rounded-xl focus:ring-4 focus:ring-primary/20 focus:border-primary/60 hover:border-primary/40 transition-all duration-500 font-medium shadow-lg hover:shadow-xl focus:shadow-2xl appearance-none cursor-pointer"
                      >
                        <option value="">{t('contact.form.placeholders.service')}</option>
                        {services.map(service => (
                          <option key={service.value} value={service.value}>{service.label}</option>
                        ))}
                      </select>
                      <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                        <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/5 to-cyan-500/5 opacity-0 focus-within:opacity-100 pointer-events-none transition-opacity duration-300"></div>
                    </div>
                  </div>

                  <div className="space-y-3 group">
                    <label className="text-sm font-semibold text-foreground/80 flex items-center space-x-2">
                      <Target className="h-4 w-4 text-primary" />
                      <span>{t('contact.form.labels.budget')}</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-cyan-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-500 blur-sm"></div>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleInputChange}
                        className="relative w-full pl-4 pr-4 py-4 bg-card/60 backdrop-blur-xl border-2 border-primary/20 rounded-xl focus:ring-4 focus:ring-primary/20 focus:border-primary/60 hover:border-primary/40 transition-all duration-500 font-medium shadow-lg hover:shadow-xl focus:shadow-2xl appearance-none cursor-pointer"
                      >
                        <option value="">{t('contact.form.placeholders.budget')}</option>
                        {budgets.map(budget => (
                          <option key={budget.value} value={budget.value}>{budget.label}</option>
                        ))}
                      </select>
                      <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                        <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/5 to-cyan-500/5 opacity-0 focus-within:opacity-100 pointer-events-none transition-opacity duration-300"></div>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 group">
                  <label className="text-sm font-semibold text-foreground/80 flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-primary" />
                    <span>{t('contact.form.labels.timeline')}</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-cyan-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-500 blur-sm"></div>
                    <input
                      type="text"
                      name="timeline"
                      value={formData.timeline}
                      onChange={handleInputChange}
                      className="relative w-full pl-4 pr-4 py-4 bg-card/60 backdrop-blur-xl border-2 border-primary/20 rounded-xl focus:ring-4 focus:ring-primary/20 focus:border-primary/60 hover:border-primary/40 transition-all duration-500 placeholder:text-muted-foreground/60 font-medium shadow-lg hover:shadow-xl focus:shadow-2xl"
                      placeholder={t('contact.form.placeholders.timeline')}
                    />
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/5 to-cyan-500/5 opacity-0 focus-within:opacity-100 pointer-events-none transition-opacity duration-300"></div>
                  </div>
                </div>

                <div className="space-y-3 group">
                  <label className="text-sm font-semibold text-foreground/80 flex items-center space-x-2">
                    <FileText className="h-4 w-4 text-primary" />
                    <span>{t('contact.form.labels.message')} *</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-cyan-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-500 blur-sm"></div>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={6}
                      className="relative w-full pl-4 pr-4 py-4 bg-card/60 backdrop-blur-xl border-2 border-primary/20 rounded-xl focus:ring-4 focus:ring-primary/20 focus:border-primary/60 hover:border-primary/40 transition-all duration-500 placeholder:text-muted-foreground/60 font-medium shadow-lg hover:shadow-xl focus:shadow-2xl resize-none"
                      placeholder={t('contact.form.placeholders.message')}
                    />
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/5 to-cyan-500/5 opacity-0 focus-within:opacity-100 pointer-events-none transition-opacity duration-300"></div>
                  </div>
                </div>

                {/* Status Messages */}
                {submitStatus === 'success' && (
                  <div className="flex items-center space-x-2 p-4 bg-green-500/10 border border-green-500/20 rounded-xl text-green-400 animate-in fade-in-50 duration-500">
                    <CheckCircle className="h-4 w-4" />
                    <span className="text-sm">{t('contact.form.messages.success')}</span>
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="flex items-center space-x-2 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 animate-in fade-in-50 duration-500">
                    <AlertCircle className="h-4 w-4" />
                    <span className="text-sm">{t('contact.form.messages.error')}</span>
                  </div>
                )}

                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary to-green-500 rounded-2xl blur-lg opacity-40 group-hover:opacity-70 transition-all duration-500 animate-pulse"></div>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="relative w-full bg-gradient-to-r from-primary to-green-500 hover:from-green-500 hover:to-primary transition-all duration-500 shadow-2xl hover:shadow-3xl py-8 text-xl font-bold group disabled:opacity-50 rounded-2xl overflow-hidden border-2 border-primary/20 hover:border-primary/40 transform hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-6 w-6 border-b-3 border-white mr-3" />
                        <span className="animate-pulse">{t('contact.form.submitting')}</span>
                      </>
                    ) : (
                      <>
                        <Send className="mr-3 h-5 w-5 group-hover:translate-x-1 group-hover:rotate-12 transition-all duration-300" />
                        <span>{t('contact.form.submit')}</span>
                        <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </div>

            {/* Informations supplémentaires */}
            <div className="space-y-8 animate-in slide-in-from-right-5 duration-1000 delay-700">
              <div className="space-y-6">
                <h3 className="text-2xl font-bold">{t('contact.whyUs.title')}</h3>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-3 p-4 rounded-xl bg-card/50 backdrop-blur-xl border border-primary/20">
                    <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold">{t('contact.whyUs.consultation.title')}</h4>
                      <p className="text-sm text-muted-foreground">{t('contact.whyUs.consultation.description')}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 p-4 rounded-xl bg-card/50 backdrop-blur-xl border border-primary/20">
                    <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold">{t('contact.whyUs.support.title')}</h4>
                      <p className="text-sm text-muted-foreground">{t('contact.whyUs.support.description')}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 p-4 rounded-xl bg-card/50 backdrop-blur-xl border border-primary/20">
                    <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold">{t('contact.whyUs.response.title')}</h4>
                      <p className="text-sm text-muted-foreground">{t('contact.whyUs.response.description')}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 p-4 rounded-xl bg-card/50 backdrop-blur-xl border border-primary/20">
                    <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold">{t('contact.whyUs.transparency.title')}</h4>
                      <p className="text-sm text-muted-foreground">{t('contact.whyUs.transparency.description')}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/10 via-cyan-500/10 to-blue-500/10 border border-primary/20 backdrop-blur-sm">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary to-cyan-500 rounded-xl flex items-center justify-center">
                      <Rocket className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold">{t('contact.cta.title')}</h4>
                      <p className="text-sm text-muted-foreground">{t('contact.cta.subtitle')}</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {t('contact.cta.description')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
