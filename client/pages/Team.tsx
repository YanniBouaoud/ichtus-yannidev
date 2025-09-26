import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Heart, Users, Coffee, Code, Lightbulb, Star,
  Github, Linkedin, Twitter, Mail, MapPin,
  Zap, Target, Award, CheckCircle, ArrowRight,
  BookOpen, Gamepad2, Music, Camera, Mountain,
  Globe, Smartphone, Palette, Rocket, TestTube
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/hooks/useLanguage';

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

// Données de l'équipe
const teamMembers = [
  {
    id: 1,
    name: "Ny Hakanto Ratrema",
    role: "Fondateur & Lead Developer",
    avatar: "HR",
    photo: "https://images.pexels.com/photos/14189629/pexels-photo-14189629.jpeg",
    bio: "Passionné par l'innovation technologique et l'impact humain du numérique. Avec plus de 5 ans d'expérience, Hakanto guide l'équipe avec une vision alliant excellence technique et valeurs humaines.",
    skills: ["React", "Node.js", "TypeScript", "Leadership", "Product Strategy"],
    interests: ["🏔️ Randonnée", "📚 Lecture", "🎯 Archerie", "🌱 Permaculture"],
    quote: "La technologie doit servir l'humain, pas l'inverse.",
    social: {
      github: "hakanto-dev",
      linkedin: "hakanto-ralaivita", 
      email: "hakanto@ichtus-it.com"
    },
    gradient: 'from-primary to-cyan-500',
    location: "Madagascar",
    experience: "5+ ans"
  },
  {
    id: 2,
    name: "Miora Andrianina",
    role: "UX/UI Designer & Front-end Developer",
    avatar: "MA",
    photo: "https://images.pexels.com/photos/6204232/pexels-photo-6204232.jpeg",
    bio: "Créatrice d'expériences digitales mémorables, Miora combine sensibilité artistique et expertise technique pour donner vie aux interfaces les plus intuitives.",
    skills: ["Figma", "React", "Design Systems", "User Research", "Prototyping"],
    interests: ["🎨 Art numérique", "📸 Photographie", "🎼 Musique", "🌺 Jardinage"],
    quote: "Chaque pixel a sa raison d'être dans l'expérience utilisateur.",
    social: {
      github: "miora-design",
      linkedin: "miora-andrianina",
      email: "miora@ichtus-it.com"
    },
    gradient: 'from-purple-500 to-pink-500',
    location: "Madagascar",
    experience: "4+ ans"
  },
  {
    id: 3,
    name: "Tahiry Ralambo",
    role: "Mobile Developer & DevOps",
    avatar: "TR",
    photo: "https://images.pexels.com/photos/7652509/pexels-photo-7652509.jpeg",
    bio: "Architecte des solutions mobiles et maître des pipelines de déploiement, Tahiry assure que chaque application fonctionne parfaitement, partout et tout le temps.",
    skills: ["React Native", "Flutter", "Docker", "AWS", "CI/CD"],
    interests: ["🎮 Gaming", "🚴‍♂️ Cyclisme", "🔧 Électronique", "🌊 Surf"],
    quote: "Une app mobile parfaite, c'est 90% d'optimisation invisible.",
    social: {
      github: "tahiry-mobile",
      linkedin: "tahiry-ralambo",
      email: "tahiry@ichtus-it.com"
    },
    gradient: 'from-blue-500 to-indigo-500',
    location: "Madagascar", 
    experience: "3+ ans"
  },
  {
    id: 4,
    name: "Naina Razafy",
    role: "Backend Developer & Data Engineer",
    avatar: "NR",
    photo: "https://images.pexels.com/photos/5915239/pexels-photo-5915239.jpeg",
    bio: "Bâtisseuse d'architectures robustes et gardienne des données, Naina cr��e les fondations solides sur lesquelles reposent nos applications les plus ambitieuses.",
    skills: ["Python", "PostgreSQL", "MongoDB", "API Design", "Data Science"],
    interests: ["📊 Data Viz", "🧗‍♀️ Escalade", "🍳 Cuisine", "📖 Sciences"],
    quote: "Les données racontent des histoires, nous leur donnons une voix.",
    social: {
      github: "naina-backend",
      linkedin: "naina-razafy",
      email: "naina@ichtus-it.com"
    },
    gradient: 'from-green-500 to-teal-500',
    location: "Madagascar",
    experience: "4+ ans"
  },
  {
    id: 5,
    name: "Faly Randriamboa",
    role: "QA Engineer & Product Manager",
    avatar: "FR",
    photo: "https://images.pexels.com/photos/33393733/pexels-photo-33393733.jpeg",
    bio: "Gardien de la qualité et orchestrateur des projets, Faly veille à ce que chaque livraison dépasse les attentes et que chaque process soit optimisé.",
    skills: ["Test Automation", "Agile", "Product Strategy", "Quality Assurance", "Scrum"],
    interests: ["⚽ Football", "🎭 Théâtre", "🌍 Voyages", "📚 Management"],
    quote: "La qualité n'est pas un hasard, c'est le résultat d'une attention constante.",
    social: {
      github: "faly-qa",
      linkedin: "faly-randriamboa", 
      email: "faly@ichtus-it.com"
    },
    gradient: 'from-orange-500 to-red-500',
    location: "Madagascar",
    experience: "6+ ans"
  }
];

// Valeurs de l'équipe
const coreValues = [
  {
    icon: <Heart className="h-8 w-8" />,
    title: "Humanité",
    description: "Nous plaçons l'humain au centre de chaque décision, chaque interaction, chaque ligne de code.",
    gradient: 'from-red-500 to-pink-500'
  },
  {
    icon: <Users className="h-8 w-8" />,
    title: "Collaboration",
    description: "Ensemble, nous sommes plus forts. Le partage de connaissances et l'entraide sont notre ADN.",
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    icon: <Lightbulb className="h-8 w-8" />,
    title: "Innovation",
    description: "Nous explorons constamment de nouvelles technologies pour offrir les meilleures solutions.",
    gradient: 'from-yellow-500 to-orange-500'
  },
  {
    icon: <Target className="h-8 w-8" />,
    title: "Excellence",
    description: "Nous visons l'excellence dans chaque projet, sans jamais faire de compromis sur la qualité.",
    gradient: 'from-green-500 to-emerald-500'
  }
];

// Culture d'entreprise
const cultureHighlights = [
  {
    title: "Moments de partage",
    description: "Café du matin, code reviews bienveillantes, et sessions de brainstorming créatives",
    icon: <Coffee className="h-6 w-6" />,
    image: "☕"
  },
  {
    title: "Formation continue",
    description: "Budget formation, conférences tech, et temps dédié à l'apprentissage pour chaque membre",
    icon: <BookOpen className="h-6 w-6" />,
    image: "📚"
  },
  {
    title: "Équilibre vie pro/perso",
    description: "Horaires flexibles, télétravail, et respect du temps personnel de chacun",
    icon: <Mountain className="h-6 w-6" />,
    image: "⚖️"
  },
  {
    title: "Innovation ouverte",
    description: "20% de temps libre pour explorer, expérimenter et contribuer à l'open source",
    icon: <Rocket className="h-6 w-6" />,
    image: "🚀"
  }
];

export default function Team() {
  const { t } = useLanguage();
  const [selectedMember, setSelectedMember] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Données de l'équipe avec traductions
  const teamMembersTranslated = [
    {
      id: 1,
      name: "Ny Hakanto Ratrema",
      role: t('team.members.hakanto.role'),
      avatar: "HR",
      photo: "https://images.pexels.com/photos/14189629/pexels-photo-14189629.jpeg",
      bio: t('team.members.hakanto.bio'),
      skills: ["React", "Node.js", "TypeScript", "Leadership", "Product Strategy"],
      interests: [t('team.members.hakanto.interests.0'), t('team.members.hakanto.interests.1'), t('team.members.hakanto.interests.2'), t('team.members.hakanto.interests.3')],
      quote: t('team.members.hakanto.quote'),
      social: {
        github: "hakanto-dev",
        linkedin: "hakanto-ralaivita",
        email: "hakanto@ichtus-it.com"
      },
      gradient: 'from-primary to-cyan-500',
      location: t('team.location'),
      experience: t('team.members.hakanto.experience')
    },
    {
      id: 2,
      name: "Miora Andrianina",
      role: t('team.members.miora.role'),
      avatar: "MA",
      photo: "https://images.pexels.com/photos/6204232/pexels-photo-6204232.jpeg",
      bio: t('team.members.miora.bio'),
      skills: ["Figma", "React", "Design Systems", "User Research", "Prototyping"],
      interests: [t('team.members.miora.interests.0'), t('team.members.miora.interests.1'), t('team.members.miora.interests.2'), t('team.members.miora.interests.3')],
      quote: t('team.members.miora.quote'),
      social: {
        github: "miora-design",
        linkedin: "miora-andrianina",
        email: "miora@ichtus-it.com"
      },
      gradient: 'from-purple-500 to-pink-500',
      location: t('team.location'),
      experience: t('team.members.miora.experience')
    },
    {
      id: 3,
      name: "Tahiry Ralambo",
      role: t('team.members.tahiry.role'),
      avatar: "TR",
      photo: "https://images.pexels.com/photos/7652509/pexels-photo-7652509.jpeg",
      bio: t('team.members.tahiry.bio'),
      skills: ["React Native", "Flutter", "Docker", "AWS", "CI/CD"],
      interests: [t('team.members.tahiry.interests.0'), t('team.members.tahiry.interests.1'), t('team.members.tahiry.interests.2'), t('team.members.tahiry.interests.3')],
      quote: t('team.members.tahiry.quote'),
      social: {
        github: "tahiry-mobile",
        linkedin: "tahiry-ralambo",
        email: "tahiry@ichtus-it.com"
      },
      gradient: 'from-blue-500 to-indigo-500',
      location: t('team.location'),
      experience: t('team.members.tahiry.experience')
    },
    {
      id: 4,
      name: "Naina Razafy",
      role: t('team.members.naina.role'),
      avatar: "NR",
      photo: "https://images.pexels.com/photos/5915239/pexels-photo-5915239.jpeg",
      bio: t('team.members.naina.bio'),
      skills: ["Python", "PostgreSQL", "MongoDB", "API Design", "Data Science"],
      interests: [t('team.members.naina.interests.0'), t('team.members.naina.interests.1'), t('team.members.naina.interests.2'), t('team.members.naina.interests.3')],
      quote: t('team.members.naina.quote'),
      social: {
        github: "naina-backend",
        linkedin: "naina-razafy",
        email: "naina@ichtus-it.com"
      },
      gradient: 'from-green-500 to-teal-500',
      location: t('team.location'),
      experience: t('team.members.naina.experience')
    },
    {
      id: 5,
      name: "Faly Randriamboa",
      role: t('team.members.faly.role'),
      avatar: "FR",
      photo: "https://images.pexels.com/photos/33393733/pexels-photo-33393733.jpeg",
      bio: t('team.members.faly.bio'),
      skills: ["Test Automation", "Agile", "Product Strategy", "Quality Assurance", "Scrum"],
      interests: [t('team.members.faly.interests.0'), t('team.members.faly.interests.1'), t('team.members.faly.interests.2'), t('team.members.faly.interests.3')],
      quote: t('team.members.faly.quote'),
      social: {
        github: "faly-qa",
        linkedin: "faly-randriamboa",
        email: "faly@ichtus-it.com"
      },
      gradient: 'from-orange-500 to-red-500',
      location: t('team.location'),
      experience: t('team.members.faly.experience')
    }
  ];

  // Valeurs de l'équipe avec traductions
  const coreValuesTranslated = [
    {
      icon: <Heart className="h-8 w-8" />,
      title: t('team.values.humanity.title'),
      description: t('team.values.humanity.description'),
      gradient: 'from-red-500 to-pink-500'
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: t('team.values.collaboration.title'),
      description: t('team.values.collaboration.description'),
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <Lightbulb className="h-8 w-8" />,
      title: t('team.values.innovation.title'),
      description: t('team.values.innovation.description'),
      gradient: 'from-yellow-500 to-orange-500'
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: t('team.values.excellence.title'),
      description: t('team.values.excellence.description'),
      gradient: 'from-green-500 to-emerald-500'
    }
  ];

  // Culture d'entreprise avec traductions
  const cultureHighlightsTranslated = [
    {
      title: t('team.culture.sharing.title'),
      description: t('team.culture.sharing.description'),
      icon: <Coffee className="h-6 w-6" />,
      image: "☕"
    },
    {
      title: t('team.culture.learning.title'),
      description: t('team.culture.learning.description'),
      icon: <BookOpen className="h-6 w-6" />,
      image: "📚"
    },
    {
      title: t('team.culture.balance.title'),
      description: t('team.culture.balance.description'),
      icon: <Mountain className="h-6 w-6" />,
      image: "⚖️"
    },
    {
      title: t('team.culture.innovation.title'),
      description: t('team.culture.innovation.description'),
      icon: <Rocket className="h-6 w-6" />,
      image: "🚀"
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -inset-10 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-primary/30 to-cyan-500/30 rounded-full blur-3xl animate-float"></div>
          <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-gradient-to-r from-blue-500/30 to-purple-500/30 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 z-10">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-8 max-w-4xl mx-auto">
            <div className={cn("space-y-6", isVisible && "animate-in slide-in-from-bottom-5 duration-1000")}>
              <Badge variant="outline" className="mx-auto bg-primary/10 border-primary/50">
                <Heart className="h-3 w-3 mr-1 text-red-400" />
                {t('team.badge')}
              </Badge>
              
              <h1 className="text-4xl lg:text-6xl xl:text-7xl font-bold leading-tight">
                {t('team.title')}{' '}
                <span className="bg-gradient-to-r from-primary to-cyan-500 bg-clip-text text-transparent">
                  {t('team.titleHighlight')}
                </span>
              </h1>
              
              <div className="h-1 w-32 bg-gradient-to-r from-primary to-cyan-500 rounded-full mx-auto"></div>
            </div>
            
            <p className={cn(
              "text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto",
              isVisible && "animate-in fade-in-50 duration-1000 delay-300"
            )}>
              {t('team.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-20 relative z-10 bg-gradient-to-br from-muted/30 via-background to-primary/5">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-6 mb-16 animate-in slide-in-from-bottom-5 duration-1000">
            <Badge variant="outline" className="mx-auto bg-primary/10 border-primary/50">
              <Zap className="h-3 w-3 mr-1" />
              {t('team.valuesBadge')}
            </Badge>
            <h2 className="text-3xl lg:text-5xl font-bold">
              {t('team.valuesTitle')}{' '}
              <span className="bg-gradient-to-r from-primary to-cyan-500 bg-clip-text text-transparent">
                {t('team.valuesTitleHighlight')}
              </span>
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {coreValuesTranslated.map((value, index) => (
              <Card 
                key={index}
                className={cn(
                  "group hover:shadow-2xl transition-all duration-500 border-0 bg-card/50 backdrop-blur-xl",
                  "hover:scale-105 cursor-pointer animate-in zoom-in-95 duration-500"
                )}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <CardContent className="p-6 text-center">
                  <div className="space-y-4">
                    <div className={cn(
                      "mx-auto h-16 w-16 rounded-2xl flex items-center justify-center",
                      "bg-gradient-to-r group-hover:scale-110 transition-all duration-300",
                      value.gradient
                    )}>
                      <div className="text-white group-hover:rotate-12 transition-transform duration-300">
                        {value.icon}
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                      {value.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Members Section */}
      <section className="py-20 lg:py-32 relative z-10">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-6 mb-16 animate-in slide-in-from-bottom-5 duration-1000">
            <Badge variant="outline" className="mx-auto bg-primary/10 border-primary/50">
              <Users className="h-3 w-3 mr-1" />
              {t('team.teamBadge')}
            </Badge>
            <h2 className="text-3xl lg:text-5xl font-bold">
              {t('team.teamTitle')}{' '}
              <span className="bg-gradient-to-r from-primary to-cyan-500 bg-clip-text text-transparent">
                {t('team.teamTitleHighlight')}
              </span>
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {teamMembersTranslated.map((member, index) => (
              <Card 
                key={member.id}
                className={cn(
                  "group hover:shadow-2xl transition-all duration-500 border-0 bg-card/50 backdrop-blur-xl cursor-pointer",
                  "hover:scale-105 animate-in zoom-in-95 duration-500",
                  selectedMember === member.id && "ring-2 ring-primary/50 scale-105"
                )}
                style={{ animationDelay: `${index * 100}ms` }}
                onClick={() => setSelectedMember(selectedMember === member.id ? null : member.id)}
              >
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {/* Avatar et info de base */}
                    <div className="text-center">
                      <div className="mx-auto w-20 h-20 rounded-2xl mb-4 overflow-hidden group-hover:scale-110 transition-all duration-300 relative">
                        <div className={cn(
                          "absolute inset-0 bg-gradient-to-r opacity-20",
                          member.gradient
                        )}></div>
                        <img
                          src={member.photo}
                          alt={member.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                        {member.name}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-2">{member.role}</p>
                      <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {member.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Award className="h-3 w-3" />
                          {member.experience}
                        </span>
                      </div>
                    </div>

                    {/* Bio courte */}
                    <p className="text-sm text-muted-foreground leading-relaxed text-center">
                      {member.bio}
                    </p>

                    {/* Compétences principales */}
                    <div className="flex flex-wrap gap-2 justify-center">
                      {member.skills.slice(0, 3).map((skill, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>

                    {/* Section expandable */}
                    {selectedMember === member.id && (
                      <div className="space-y-4 animate-in slide-in-from-top-2 duration-300">
                        <div className="border-t border-primary/20 pt-4">
                          <h4 className="font-semibold text-sm mb-2">{t('team.allSkills')}</h4>
                          <div className="flex flex-wrap gap-2">
                            {member.skills.map((skill, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="font-semibold text-sm mb-2">{t('team.interests')}</h4>
                          <div className="flex flex-wrap gap-2">
                            {member.interests.map((interest, idx) => (
                              <span key={idx} className="text-xs bg-muted/50 px-2 py-1 rounded">
                                {interest}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="bg-muted/30 p-3 rounded-lg">
                          <p className="text-sm italic text-center">"{member.quote}"</p>
                        </div>

                        <div className="flex justify-center gap-3">
                          <Button size="sm" variant="outline" className="h-8 w-8 p-0">
                            <Github className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="outline" className="h-8 w-8 p-0">
                            <Linkedin className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="outline" className="h-8 w-8 p-0">
                            <Mail className="h-3 w-3" />
                          </Button>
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

      {/* Culture Section */}
      <section className="py-20 relative z-10 bg-gradient-to-br from-primary/5 via-background to-cyan-500/5">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-6 mb-16 animate-in slide-in-from-bottom-5 duration-1000">
            <Badge variant="outline" className="mx-auto bg-primary/10 border-primary/50">
              <Coffee className="h-3 w-3 mr-1" />
              {t('team.cultureBadge')}
            </Badge>
            <h2 className="text-3xl lg:text-5xl font-bold">
              {t('team.cultureTitle')}{' '}
              <span className="bg-gradient-to-r from-primary to-cyan-500 bg-clip-text text-transparent">
                {t('team.cultureTitleHighlight')}
              </span>
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {cultureHighlightsTranslated.map((highlight, index) => (
              <div 
                key={index}
                className={cn(
                  "group p-6 rounded-2xl bg-card/50 backdrop-blur-xl border border-primary/20",
                  "hover:border-primary/40 transition-all duration-500 hover:scale-105",
                  "animate-in zoom-in-95 duration-500"
                )}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="flex items-start space-x-4">
                  <div className="text-4xl">{highlight.image}</div>
                  <div className="flex-1 space-y-2">
                    <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                      {highlight.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {highlight.description}
                    </p>
                  </div>
                  <div className="text-primary group-hover:scale-110 transition-transform duration-300">
                    {highlight.icon}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Us CTA */}
      <section className="py-20 lg:py-32 bg-gradient-to-r from-primary/10 via-background to-cyan-500/10 relative overflow-hidden z-10">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-primary/20 to-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl lg:text-5xl xl:text-6xl font-bold">
                {t('team.joinTitle')}{' '}
                <span className="bg-gradient-to-r from-primary to-cyan-500 bg-clip-text text-transparent">
                  {t('team.joinTitleHighlight')}
                </span>
              </h2>
              <div className="h-1 w-48 bg-gradient-to-r from-primary to-cyan-500 rounded-full mx-auto"></div>
            </div>
            <p className="text-xl text-muted-foreground leading-relaxed">
              {t('team.joinSubtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button
                size="lg"
                onClick={navigateToContact}
                className="group bg-gradient-to-r from-primary to-green-500 hover:from-green-500 hover:to-primary transition-all duration-300 shadow-lg hover:shadow-xl px-8 py-4 hover:scale-105 transform"
              >
                <Heart className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" />
                {t('team.joinPrimary')}
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={navigateToContact}
                className="hover:bg-primary/10 transition-all duration-300 px-8 py-4 hover:scale-105 transform border-primary/30 hover:border-primary/60"
              >
                <Mail className="mr-2 h-4 w-4" />
                {t('team.joinSecondary')}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
