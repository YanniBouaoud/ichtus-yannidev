import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Menu,
  X,
  Code,
  ArrowRight,
  Sparkles,
  Zap,
  Target,
  Globe,
  Smartphone,
  TestTube,
  Users,
  Star,
  MousePointer,
  CheckCircle,
  TrendingUp,
  Award,
  Palette,
  Rocket,
  Leaf,
  MessageCircle,
  Mail,
  Link,
} from "lucide-react";
import { cn } from "@/lib/utils";
import Services from "@/pages/Services";
import Portfolio from "@/pages/Portfolio";
import Team from "@/pages/Team";
import Contact from "@/pages/Contact";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import ProjectStartModal from "@/components/ProjectStartModal";
import LanguageSelector from "@/components/LanguageSelector";
import { LanguageProvider, useLanguage } from "@/hooks/useLanguage";
import { useIsMobile } from "@/hooks/use-mobile";
import { motion } from "framer-motion";
import Blog from "./pages/Blog";

// Fonction utilitaire pour ouvrir WhatsApp
const openWhatsApp = (message: string) => {
  const whatsappNumber = "+33662110445";
  const url = `https://wa.me/${whatsappNumber.replace(/[^\d]/g, "")}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
};

// Fonction utilitaire pour naviguer vers contact
const navigateToContact = () => {
  window.history.pushState({}, "", "/contact");
  window.dispatchEvent(new PopStateEvent("popstate"));
  window.scrollTo({ top: 0, behavior: "smooth" });
};

// Navigation sera générée dynamiquement avec les traductions

// Technologies sera généré dynamiquement avec les traductions dans HomePage

// Services sera généré dynamiquement avec les traductions dans HomePage

const testimonials = [
  {
    name: "Julien Roynette",
    role: "Leader communauté agile, KIABI",
    content:
      "Ny Hakanto a travaillé au sein de la cellule testing de Kiabi en 2018. J'ai particulièrement apprécié son implication et sa curiosité sur tous les sujets.",
    avatar: "JR",
  },
  {
    name: "Stéphane Barinirina",
    role: "CEO, Eatzee",
    content:
      "Un accompagnement humain de la phase de conception jusqu'à la réalisation. Professionnels et compétents, merci.",
    avatar: "SB",
  },
  {
    name: "Romain Giard",
    role: "Responsable d'activité, AUCHAN",
    content:
      "Ses qualités techniques et humaines, son goût de l'effort, son implication professionnelle ont été des éléments clés dans la réussite de sa mission.",
    avatar: "RG",
  },
];

const mediaVideos = [
  {
    id: "U__LeG2FlCY",
    title: "Interview KIABI",
    logo: "https://www.ichtus-it.com/wp-content/uploads/2024/02/logo-ichtus-blanc.jpg",
  },
  {
    id: "U__LeG2FlCY",
    title: "Reportage AUCHAN",
    logo: "https://www.ichtus-it.com/wp-content/uploads/2024/02/logo-ichtus-blanc.jpg",
  },
  {
    id: "U__LeG2FlCY",
    title: "Présentation Eatzee",
    logo: "https://www.ichtus-it.com/wp-content/uploads/2024/02/logo-ichtus-blanc.jpg",
  },
  {
    id: "U__LeG2FlCY",
    title: "Présentation Eatzee",
    logo: "https://www.ichtus-it.com/wp-content/uploads/2024/02/logo-ichtus-blanc.jpg",
  },
  {
    id: "U__LeG2FlCY",
    title: "Présentation Eatzee",
    logo: "https://www.ichtus-it.com/wp-content/uploads/2024/02/logo-ichtus-blanc.jpg",
  },
];
// Stats sera génér�� dynamiquement avec les traductions dans HomePage

// Composant Typewriter
function TypewriterText({
  texts,
  speed = 150,
  delay = 2000,
}: {
  texts: string[];
  speed?: number;
  delay?: number;
}) {
  const [currentText, setCurrentText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(
      () => {
        const current = texts[currentIndex];

        if (isDeleting) {
          setCurrentText(current.substring(0, currentText.length - 1));
        } else {
          setCurrentText(current.substring(0, currentText.length + 1));
        }

        if (!isDeleting && currentText === current) {
          setTimeout(() => setIsDeleting(true), delay);
        } else if (isDeleting && currentText === "") {
          setIsDeleting(false);
          setCurrentIndex((prevIndex) => (prevIndex + 1) % texts.length);
        }
      },
      isDeleting ? speed / 2 : speed,
    );

    return () => clearTimeout(timeout);
  }, [currentText, currentIndex, isDeleting, texts, speed, delay]);

  return (
    <span className="bg-gradient-to-r from-primary via-green-400 to-emerald-500 bg-clip-text text-transparent">
      {currentText}
      <span className="animate-pulse text-primary">|</span>
    </span>
  );
}

// Header Component
function Header() {
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const { t } = useLanguage();
  const isMobile = useIsMobile();
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  const handleNavClick = (href: string) => {
    window.history.pushState({}, "", href);
    window.dispatchEvent(new PopStateEvent("popstate"));
    setCurrentPath(href);
    // Scroll vers le haut à chaque navigation
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-primary/20 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        {/* Mobile App-Style Header */}
        {isMobile ? (
          <>
            {/* Top Bar with Language Selector */}
            <div className="flex items-center justify-between h-12 border-b border-primary/10">
              <div
                className="flex items-center space-x-2"
                onClick={() => handleNavClick("/")}
              >
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2F300edff607cc4f05a5f3e1d3a6135cac%2Fcc9da501ffb948c48855fecd8130cbe2?format=webp&width=800"
                  alt="ICHTUS IT Logo"
                  className="h-5 w-auto"
                />
              </div>
              <LanguageSelector />
            </div>

            {/* Navigation Menu Bar */}
            <div className="flex items-center h-12 w-full px-2 bg-green-500/20 backdrop-blur-md border-t border-green-400/30">
              <div className="flex items-center justify-between w-full max-w-full">
                {[
                  { key: "nav.home", href: "/", icon: "🏠" },
                  { key: "nav.services", href: "/services", icon: "⚙️" },
                  { key: "nav.portfolio", href: "/portfolio", icon: "💼" },
                  { key: "nav.team", href: "/team", icon: "👥" },
                  { key: "nav.contact", href: "/contact", icon: "📞" },
                ].map((item) => {
                  const isActive = currentPath === item.href;
                  return (
                    <button
                      key={item.key}
                      onClick={() => handleNavClick(item.href)}
                      className={cn(
                        "flex flex-col items-center justify-center flex-1 py-1 px-1 rounded-lg text-xs font-medium transition-all duration-200 active:scale-95 touch-manipulation max-w-[20%]",
                        isActive
                          ? "bg-primary/15 text-primary"
                          : "hover:bg-primary/10 text-muted-foreground",
                      )}
                    >
                      <span
                        className={cn(
                          "text-sm mb-0.5",
                          isActive ? "scale-110" : "",
                        )}
                      >
                        {item.icon}
                      </span>
                      <span className="truncate text-[10px] leading-tight">
                        {t(item.key)}
                      </span>
                    </button>
                  );
                })}
                {/* Project Start Icon Button */}
                <button
                  onClick={() => setProjectModalOpen(true)}
                  className="flex flex-col items-center justify-center flex-shrink-0 py-1 px-2 ml-1 rounded-lg text-xs font-medium transition-all duration-200 active:scale-95 touch-manipulation bg-gradient-to-r from-primary/20 to-green-500/20 hover:from-primary/30 hover:to-green-500/30 min-w-[50px]"
                >
                  <span className="text-lg mb-0.5">🚀</span>
                  <span className="text-[10px] text-primary font-bold leading-tight">
                    Projet
                  </span>
                </button>
              </div>
            </div>
          </>
        ) : (
          /* Desktop Header */
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div
              className="flex items-center space-x-3 group cursor-pointer"
              onClick={() => handleNavClick("/")}
            >
              <div className="relative">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2F300edff607cc4f05a5f3e1d3a6135cac%2Fcc9da501ffb948c48855fecd8130cbe2?format=webp&width=800"
                  alt="ICHTUS IT Logo"
                  className="h-8 w-auto group-hover:scale-110 transition-transform duration-300"
                />
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {[
                { key: "nav.home", href: "/" },
                { key: "nav.services", href: "/services" },
                { key: "nav.portfolio", href: "/portfolio" },
                { key: "nav.team", href: "/team" },
                { key: "nav.blog", href: "/blog" },
                { key: "nav.contact", href: "/contact" },
              ].map((item) => (
                <button
                  key={item.key}
                  onClick={() => handleNavClick(item.href)}
                  className="text-sm font-medium transition-all duration-300 hover:text-primary hover:scale-105 relative group"
                >
                  {t(item.key)}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-cyan-500 group-hover:w-full transition-all duration-300"></span>
                </button>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center space-x-4">
              <LanguageSelector />
              <Button
                onClick={() => setProjectModalOpen(true)}
                className="bg-gradient-to-r from-primary to-green-500 hover:from-green-500 hover:to-primary transition-all duration-300 shadow-lg hover:shadow-xl group"
              >
                {t("nav.startProject")}
                <ArrowRight className="ml-2 h-3 w-3 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Project Start Modal */}
      <ProjectStartModal
        isOpen={projectModalOpen}
        onClose={() => setProjectModalOpen(false)}
      />
    </header>
  );
}

// Page d'accueil
function HomePage() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const { t } = useLanguage();
  const isMobile = useIsMobile();
  const [showAllVideos, setShowAllVideos] = useState(false);

  const stats = [
    {
      value: "100%",
      label: t("hero.stats.clients"),
      icon: <TrendingUp className="h-5 w-5" />,
    },
    {
      value: "50+",
      label: t("hero.stats.projects"),
      icon: <Award className="h-5 w-5" />,
    },
    {
      value: "5+",
      label: t("hero.stats.experience"),
      icon: <Users className="h-5 w-5" />,
    },
    {
      value: "24h",
      label: t("hero.stats.support"),
      icon: <Zap className="h-5 w-5" />,
    },
  ];

  const technologies = [
    {
      name: "React",
      icon: "⚛️",
      description: t("tech.react"),
      color: "from-cyan-500 to-blue-500",
    },
    {
      name: "Node.js",
      icon: "🟢",
      description: t("tech.nodejs"),
      color: "from-green-500 to-emerald-500",
    },
    {
      name: "TypeScript",
      icon: "🔷",
      description: t("tech.typescript"),
      color: "from-blue-500 to-indigo-500",
    },
    {
      name: "Next.js",
      icon: "▲",
      description: t("tech.nextjs"),
      color: "from-gray-500 to-slate-500",
    },
    {
      name: "React Native",
      icon: "📱",
      description: t("tech.reactnative"),
      color: "from-purple-500 to-pink-500",
    },
    {
      name: "Flutter",
      icon: "🔷",
      description: t("tech.flutter"),
      color: "from-blue-400 to-cyan-400",
    },
    {
      name: "Swift",
      icon: "🍎",
      description: t("tech.swift"),
      color: "from-orange-500 to-red-500",
    },
    {
      name: "Kotlin",
      icon: "🤖",
      description: t("tech.kotlin"),
      color: "from-green-600 to-teal-600",
    },
  ];

  const services = [
    {
      icon: <Globe className="h-8 w-8" />,
      title: t("services.webDev.title"),
      description: t("services.webDev.description"),
      features: t("services.webDev.features"),
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: <Smartphone className="h-8 w-8" />,
      title: t("services.mobile.title"),
      description: t("services.mobile.description"),
      features: t("services.mobile.features"),
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: <TestTube className="h-8 w-8" />,
      title: t("services.testing.title"),
      description: t("services.testing.description"),
      features: t("services.testing.features"),
      gradient: "from-green-500 to-emerald-500",
    },
    {
      icon: <Palette className="h-8 w-8" />,
      title: t("services.design.title"),
      description: t("services.design.description"),
      features: t("services.design.features"),
      gradient: "from-orange-500 to-red-500",
    },
    {
      icon: <Rocket className="h-8 w-8" />,
      title: t("services.mvp.title"),
      description: t("services.mvp.description"),
      features: t("services.mvp.features"),
      gradient: "from-indigo-500 to-purple-500",
    },
    {
      icon: <Code className="h-8 w-8" />,
      title: t("services.consulting.title"),
      description: t("services.consulting.description"),
      features: t("services.consulting.features"),
      gradient: "from-teal-500 to-cyan-500",
    },
  ];

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -inset-10 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-primary/30 to-cyan-500/30 rounded-full blur-3xl animate-pulse"></div>
          <div
            className="absolute top-3/4 right-1/4 w-96 h-96 bg-gradient-to-r from-blue-500/30 to-purple-500/30 rounded-full blur-3xl animate-pulse"
            style={{ animationDelay: "1s" }}
          ></div>
          <div
            className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-full blur-3xl animate-pulse"
            style={{ animationDelay: "2s" }}
          ></div>
        </div>
      </div>

      {/* Hero Section */}
      <section
        className={cn("relative z-10", isMobile ? "py-16" : "py-20 lg:py-32")}
      >
        <div className="container relative mx-auto px-4">
          <div
            className={cn(
              "items-center",
              isMobile
                ? "flex flex-col gap-8 text-center"
                : "grid gap-12 lg:grid-cols-2 lg:gap-16",
            )}
          >
            <div
              className={cn(
                isVisible && "animate-in slide-in-from-left-5 duration-1000",
                isMobile ? "space-y-6" : "space-y-8",
              )}
            >
              <div className={cn(isMobile ? "space-y-4" : "space-y-6")}>
                <Badge
                  variant="outline"
                  className="w-fit bg-primary/10 border-primary/50 hover:bg-primary/20 transition-all duration-300 animate-in zoom-in-50 duration-500"
                >
                  <Zap className="h-3 w-3 mr-1" />
                  {t("hero.badge")}
                </Badge>

                <div className={cn(isMobile ? "space-y-3" : "space-y-4")}>
                  <h1
                    className={cn(
                      "font-bold tracking-tight leading-tight",
                      isMobile
                        ? "text-3xl"
                        : "text-4xl lg:text-6xl xl:text-7xl",
                    )}
                  >
                    {t("hero.title")}{" "}
                    <TypewriterText
                      texts={[
                        t("hero.titleHighlight"),
                        t("services.mobile.title"),
                        t("services.webDev.title"),
                        t("services.design.title"),
                      ]}
                      speed={isMobile ? 100 : 150}
                    />{" "}
                    {t("hero.titleEnd")}
                  </h1>
                  <div
                    className={cn(
                      "bg-gradient-to-r from-primary to-cyan-500 rounded-full animate-in slide-in-from-left-5 duration-700 delay-300",
                      isMobile ? "h-0.5 w-24 mx-auto" : "h-1 w-32",
                    )}
                  ></div>
                </div>

                <p
                  className={cn(
                    "text-muted-foreground leading-relaxed animate-in fade-in-50 duration-1000 delay-500",
                    isMobile ? "text-lg max-w-sm mx-auto" : "text-xl max-w-2xl",
                  )}
                >
                  {t("hero.subtitle")}
                </p>
              </div>

              <div
                className={cn(
                  "animate-in slide-in-from-bottom-5 duration-1000 delay-700",
                  isMobile
                    ? "flex flex-col gap-3 w-full"
                    : "flex flex-col sm:flex-row gap-4",
                )}
              >
                <Button
                  size={isMobile ? "default" : "lg"}
                  onClick={() => openWhatsApp(t("whatsapp.startProject"))}
                  className={cn(
                    "group bg-gradient-to-r from-primary to-green-500 hover:from-green-500 hover:to-primary transition-all duration-300 shadow-lg hover:shadow-xl transform touch-manipulation",
                    isMobile
                      ? "w-full py-3 text-base active:scale-95"
                      : "hover:scale-105",
                  )}
                >
                  <MousePointer
                    className={cn(
                      "group-hover:rotate-12 transition-transform",
                      isMobile ? "mr-2 h-4 w-4" : "mr-2 h-4 w-4",
                    )}
                  />
                  {t("hero.cta")}
                  <ArrowRight
                    className={cn(
                      "group-hover:translate-x-1 transition-transform",
                      isMobile ? "ml-2 h-4 w-4" : "ml-2 h-4 w-4",
                    )}
                  />
                </Button>
                <Button
                  variant="outline"
                  size={isMobile ? "default" : "lg"}
                  onClick={() => openWhatsApp(t("whatsapp.quote"))}
                  className={cn(
                    "hover:bg-primary/10 transition-all duration-300 transform touch-manipulation",
                    isMobile
                      ? "w-full py-3 text-base active:scale-95"
                      : "hover:scale-105",
                  )}
                >
                  <Award className="mr-2 h-4 w-4" />
                  {t("cta.quote") || "Demander un devis gratuit"}
                </Button>
              </div>

              <div
                className={cn(
                  "animate-in fade-in-50 duration-1000 delay-1000",
                  isMobile
                    ? "grid grid-cols-2 gap-4"
                    : "grid grid-cols-2 lg:grid-cols-4 gap-6",
                )}
              >
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    className={cn(
                      "group cursor-pointer",
                      isMobile ? "text-center" : "text-center lg:text-left",
                    )}
                  >
                    <div className="relative">
                      {!isMobile && (
                        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-cyan-500/20 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      )}
                      <div
                        className={cn(
                          "relative rounded-lg bg-card/50 border border-primary/20 transition-all duration-300 backdrop-blur-sm",
                          isMobile
                            ? "p-3 group-hover:border-primary/30 active:scale-95"
                            : "p-4 group-hover:border-primary/40",
                        )}
                      >
                        <div
                          className={cn(
                            "font-bold text-primary transition-transform duration-300 flex items-center",
                            isMobile
                              ? "text-lg group-hover:scale-105 justify-center"
                              : "text-2xl lg:text-3xl group-hover:scale-110 justify-center lg:justify-start",
                          )}
                        >
                          <span className="mr-2 text-green-400">
                            {stat.icon}
                          </span>
                          {stat.value}
                        </div>
                        <div
                          className={cn(
                            "text-muted-foreground mt-1",
                            isMobile ? "text-xs" : "text-sm",
                          )}
                        >
                          {stat.label}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {!isMobile && (
              <div
                className={cn(
                  "relative",
                  isVisible && "animate-in slide-in-from-right-5 duration-1000",
                )}
              >
                <div className="relative mx-auto max-w-md lg:max-w-none">
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 via-blue-500/20 to-purple-500/30 rounded-3xl blur-3xl animate-pulse"></div>
                  <div className="relative bg-card/50 backdrop-blur-xl p-8 rounded-3xl border border-primary/20 hover:border-primary/40 transition-all duration-500 group">
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-cyan-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="relative z-10">
                      <div className="grid grid-cols-2 gap-3">
                        {technologies.slice(0, 6).map((tech, index) => (
                          <div
                            key={index}
                            className={cn(
                              "group/tech flex items-center space-x-2 p-3 rounded-xl bg-background/50 border border-white/10",
                              "hover:scale-105 transition-all duration-500 cursor-pointer",
                              "hover:bg-gradient-to-r animate-in zoom-in-95 duration-500",
                              tech.color,
                            )}
                            style={{ animationDelay: `${index * 150}ms` }}
                          >
                            <span
                              className="text-2xl group-hover/tech:scale-110 transition-transform duration-300"
                              style={{
                                animation: "float 6s ease-in-out infinite",
                              }}
                            >
                              {tech.icon}
                            </span>
                            <div className="min-w-0">
                              <div className="font-semibold text-xs group-hover/tech:text-white transition-colors">
                                {tech.name}
                              </div>
                              <div className="text-xs text-muted-foreground truncate group-hover/tech:text-white/80 transition-colors">
                                {tech.description}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Mobile tech showcase - simplified */}
            {isMobile && (
              <div className="mt-8 animate-in fade-in-50 duration-1000 delay-500">
                <div className="grid grid-cols-3 gap-2 max-w-xs mx-auto">
                  {technologies.slice(0, 6).map((tech, index) => (
                    <div
                      key={index}
                      className="flex flex-col items-center p-2 rounded-lg bg-card/30 border border-primary/10 backdrop-blur-sm"
                    >
                      <span className="text-lg mb-1">{tech.icon}</span>
                      <span className="text-xs font-medium text-center leading-tight">
                        {tech.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Storytelling Section */}
      <section className="py-20 lg:py-32 relative z-10 bg-gradient-to-br from-muted/50 via-background to-primary/5">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-72 h-72 bg-gradient-to-r from-primary/10 to-cyan-500/10 rounded-full blur-3xl animate-float"></div>
          <div
            className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl animate-float"
            style={{ animationDelay: "1s" }}
          ></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="text-center space-y-6 mb-16 animate-in slide-in-from-bottom-5 duration-1000">
              <Badge
                variant="outline"
                className="mx-auto bg-primary/10 border-primary/50"
              >
                <Users className="h-3 w-3 mr-1" />
                {t("story.badge")}
              </Badge>
              <h2 className="text-3xl lg:text-5xl xl:text-6xl font-bold leading-tight">
                {t("story.title")}{" "}
                <span className="bg-gradient-to-r from-primary to-cyan-500 bg-clip-text text-transparent">
                  {t("story.titleHighlight")}
                </span>
              </h2>
              <div className="h-1 w-32 bg-gradient-to-r from-primary to-cyan-500 rounded-full mx-auto"></div>
            </div>

            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
              <div className="space-y-8 animate-in slide-in-from-left-5 duration-1000 delay-300">
                <div className="space-y-6">
                  <div className="relative">
                    <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-primary to-cyan-500 rounded-full"></div>
                    <div className="pl-8 space-y-4">
                      <h3 className="text-2xl font-bold text-primary">
                        {t("story.genesis.title")}
                      </h3>
                      <p className="text-lg text-muted-foreground leading-relaxed">
                        {t("story.genesis.description")}
                      </p>
                    </div>
                  </div>

                  <div className="relative">
                    <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-cyan-500 to-blue-500 rounded-full"></div>
                    <div className="pl-8 space-y-4">
                      <h3 className="text-2xl font-bold text-cyan-400">
                        {t("story.mission.title")}
                      </h3>
                      <p className="text-lg text-muted-foreground leading-relaxed">
                        {t("story.mission.description")}
                      </p>
                    </div>
                  </div>

                  <div className="relative">
                    <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></div>
                    <div className="pl-8 space-y-4">
                      <h3 className="text-2xl font-bold text-blue-400">
                        {t("story.engagement.title")}
                      </h3>
                      <p className="text-lg text-muted-foreground leading-relaxed">
                        {t("story.engagement.description")}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative animate-in slide-in-from-right-5 duration-1000 delay-500">
                <div className="relative mx-auto max-w-md lg:max-w-none">
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-cyan-500/20 to-blue-500/20 rounded-3xl blur-3xl animate-pulse"></div>
                  <div className="relative bg-card/60 backdrop-blur-xl p-8 rounded-3xl border border-primary/20 hover:border-primary/40 transition-all duration-500 group">
                    <div className="space-y-6">
                      <div className="text-center space-y-4">
                        <div className="mx-auto w-16 h-16 bg-gradient-to-r from-primary to-cyan-500 rounded-2xl flex items-center justify-center group-hover:rotate-6 transition-transform duration-500">
                          <Sparkles className="h-8 w-8 text-white" />
                        </div>
                        <h4 className="text-xl font-bold">
                          {t("story.values.title")}
                        </h4>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center space-x-3 p-3 rounded-lg bg-background/50 hover:bg-primary/10 transition-colors">
                          <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                          <span className="text-sm font-medium">
                            {t("story.values.excellence")}
                          </span>
                        </div>
                        <div className="flex items-center space-x-3 p-3 rounded-lg bg-background/50 hover:bg-primary/10 transition-colors">
                          <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                          <span className="text-sm font-medium">
                            {t("story.values.transparency")}
                          </span>
                        </div>
                        <div className="flex items-center space-x-3 p-3 rounded-lg bg-background/50 hover:bg-primary/10 transition-colors">
                          <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                          <span className="text-sm font-medium">
                            {t("story.values.support")}
                          </span>
                        </div>
                        <div className="flex items-center space-x-3 p-3 rounded-lg bg-background/50 hover:bg-primary/10 transition-colors">
                          <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                          <span className="text-sm font-medium">
                            {t("story.values.impact")}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16 text-center animate-in fade-in-50 duration-1000 delay-700">
              <div className="max-w-4xl mx-auto p-8 rounded-3xl bg-gradient-to-r from-primary/10 via-cyan-500/10 to-blue-500/10 border border-primary/20 backdrop-blur-sm">
                <blockquote className="text-xl lg:text-2xl font-medium text-center italic leading-relaxed mb-6">
                  "{t("story.quote")}"
                </blockquote>
                <div className="flex items-center justify-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary to-cyan-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-lg">HR</span>
                  </div>
                  <div className="text-left">
                    <p className="font-semibold">{t("story.founder")}</p>
                    <p className="text-sm text-muted-foreground">
                      {t("story.founderTitle")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* "Ils parlent de nous" Section */}
      <section className="py-20 lg:py-32 relative z-10 bg-gradient-to-br from-muted/50 via-background to-primary/5">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-6 mb-16 animate-in slide-in-from-bottom-5 duration-1000">
            <Badge
              variant="outline"
              className="mx-auto bg-primary/10 border-primary/50"
            >
              <Star className="h-3 w-3 mr-1" />
              {t("media.badge")}
            </Badge>
            <h2 className="text-3xl lg:text-5xl xl:text-6xl font-bold leading-tight">
              {t("media.title")}{" "}
              <span className="bg-gradient-to-r from-primary to-cyan-500 bg-clip-text text-transparent">
                {t("media.titleHighlight")}
              </span>
            </h2>
            <div className="h-1 w-32 bg-gradient-to-r from-primary to-cyan-500 rounded-full mx-auto"></div>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {(showAllVideos ? mediaVideos : mediaVideos.slice(0, 3)).map(
              (video, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl overflow-hidden shadow-lg bg-card/50 backdrop-blur-xl border border-primary/20 transition-all duration-300 group hover:scale-105 hover:shadow-2xl hover:border-primary/60"
                >
                  {/* Titre + logo animé */}
                  <div className="flex items-center gap-3 px-4 pt-4 pb-2 animate-in fade-in-50 duration-700 group-hover:scale-105 group-hover:text-primary transition-all">
                    <img
                      src={video.logo}
                      alt={video.title + " logo"}
                      className="h-8 w-8 rounded-full shadow-md transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6"
                      style={{ background: "white" }}
                    />
                    <span className="font-semibold text-lg">{video.title}</span>
                  </div>
                  {/* Format 16:9 */}
                  <div className="aspect-w-16 aspect-h-9 w-full bg-black flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
                    <iframe
                      src={`https://www.youtube.com/embed/${video.id}`}
                      title={video.title}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full rounded-lg"
                    />
                  </div>
                </div>
              ),
            )}
          </div>
          {/* Bouton Voir plus */}
          {!showAllVideos && mediaVideos.length > 3 && (
            <div className="text-center mt-8">
              <Button
                onClick={() => setShowAllVideos(true)}
                className="bg-gradient-to-r from-primary to-cyan-500 hover:from-cyan-500 hover:to-primary transition-all duration-300 shadow-lg hover:shadow-xl group px-8 py-3"
              >
                {t("common.seemore")}
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Services Section Preview */}
      <section className="py-20 lg:py-32 relative z-10">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-6 mb-16 animate-in slide-in-from-bottom-5 duration-1000">
            <Badge
              variant="outline"
              className="mx-auto bg-primary/10 border-primary/50"
            >
              <Target className="h-3 w-3 mr-1" />
              {t("services.badge")}
            </Badge>
            <h2 className="text-3xl lg:text-5xl xl:text-6xl font-bold">
              {t("services.title")}{" "}
              <span className="bg-gradient-to-r from-primary to-cyan-500 bg-clip-text text-transparent">
                {t("services.titleHighlight")}
              </span>
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 3).map((service, index) => (
              <Card
                key={index}
                className={cn(
                  "group hover:shadow-2xl transition-all duration-500 border-0 bg-card/50 backdrop-blur-xl",
                  "hover:scale-105 cursor-pointer animate-in zoom-in-95 duration-500",
                )}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div
                      className={cn(
                        "h-12 w-12 rounded-xl flex items-center justify-center",
                        "bg-gradient-to-r group-hover:scale-110 transition-all duration-300",
                        service.gradient,
                      )}
                    >
                      <div className="text-white group-hover:rotate-12 transition-transform duration-300">
                        {service.icon}
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              onClick={() =>
                window.history.pushState({}, "", "/services") ||
                window.dispatchEvent(new PopStateEvent("popstate"))
              }
              className="bg-gradient-to-r from-primary to-green-500 hover:from-green-500 hover:to-primary transition-all duration-300 shadow-lg hover:shadow-xl group"
            >
              Découvrir tous nos services
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-r from-primary/10 via-background to-blue-500/10 relative overflow-hidden z-10">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-primary/20 to-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl lg:text-5xl xl:text-6xl font-bold">
                {t("cta.title")}{" "}
                <span className="bg-gradient-to-r from-primary to-cyan-500 bg-clip-text text-transparent">
                  {t("cta.titleHighlight")}
                </span>{" "}
                ?
              </h2>
              <div className="h-1 w-48 bg-gradient-to-r from-primary to-cyan-500 rounded-full mx-auto"></div>
            </div>
            <p className="text-xl text-muted-foreground leading-relaxed">
              {t("cta.subtitle")}
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button
                size="lg"
                onClick={() => openWhatsApp(t("whatsapp.readyToStart"))}
                className="group bg-gradient-to-r from-primary to-green-500 hover:from-green-500 hover:to-primary transition-all duration-300 shadow-lg hover:shadow-xl px-8 py-4 hover:scale-105 transform"
              >
                <Sparkles className="mr-2 h-4 w-4 group-hover:rotate-12 transition-transform" />
                {t("cta.primary")}
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={navigateToContact}
                className="hover:bg-primary/10 transition-all duration-300 px-8 py-4 hover:scale-105 transform border-primary/30 hover:border-primary/60"
              >
                <Target className="mr-2 h-4 w-4" />
                {t("cta.secondary")}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// Footer
function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-primary/20 bg-muted/20 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-blue-500/5">
        <motion.div
          className="w-full h-full"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(34, 197, 94, 0.4) 2px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
          animate={{
            opacity: [0.1, 0.3, 0.1],
            scale: [1, 1.01, 1],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      </div>

      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <motion.div
            className="col-span-1 md:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <motion.div
                className="w-10 h-10 bg-gradient-to-r rounded-xl flex items-center justify-center shadow-lg"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <img
                  src="/logo-ichtus.png"
                  alt="ICHTUS IT Logo"
                  className="h-8 w-auto group-hover:scale-110 transition-transform duration-300"
                />
              </motion.div>
              <span className="text-2xl font-black bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
                {t("footer.title")}
              </span>
            </div>
            <p className="text-green-200 mb-6 max-w-md leading-relaxed">
              {t("footer.description")}
            </p>
            <div className="flex space-x-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <a
                  href="https://wa.me/33662110445"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: "none" }}
                >
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 font-bold"
                  >
                    <MessageCircle className="mr-2 h-4 w-4" />
                    🚀 Demo
                  </Button>
                </a>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <a
                  href="mailto:contact@ichtus-it.com"
                  style={{ textDecoration: "none" }}
                >
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-green-400 text-green-400 hover:bg-green-400/10 font-bold"
                  >
                    <Mail className="mr-2 h-4 w-4" />
                    {t("nav.startProject")}
                  </Button>
                </a>
              </motion.div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-bold mb-4 text-green-400">
              {t("footer.nav")}
            </h3>
            <ul className="space-y-3 text-green-200">
              {[
                { to: "/", label: t("nav.home") },
                { to: "/services", label: t("nav.services") },
                { to: "/portfolio", label: t("nav.portfolio") },
                { to: "/team", label: t("nav.team") },
                { to: "/blog", label: t("nav.blog") },
              ].map((item, index) => (
                <motion.li
                  key={item.to}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <button
                    onClick={() => {
                      window.history.pushState({}, "", item.to);
                      window.dispatchEvent(new PopStateEvent("popstate"));
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="text-inherit hover:text-green-400 transition-colors"
                  >
                    {item.label}
                  </button>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-bold mb-4 text-green-400">
              {t("footer.contact")}
            </h3>
            <ul className="space-y-3 text-green-200">
              <motion.li whileHover={{ x: 5 }} className="font-medium">
                🇫🇷 Lille, France
              </motion.li>
              <motion.li whileHover={{ x: 5 }} className="font-medium">
                🇲🇬 Antananarivo, Madagascar
              </motion.li>
              <motion.li
                whileHover={{ x: 5 }}
                className="font-medium"
                onClick={() =>
                  window.open("mailto:contact@ichtusit.com", "_blank")
                }
              >
                📧 contact@ichtusit.com
              </motion.li>
              <motion.li
                whileHover={{ x: 5 }}
                className="font-medium"
                onClick={() =>
                  window.open("https://wa.me/33662110445", "_blank")
                }
              >
                📱 +33 6 62 11 04 45
              </motion.li>
              <motion.li
                whileHover={{ x: 5 }}
                className="font-medium"
                onClick={() =>
                  window.open("https://wa.me/33662110445", "_blank")
                }
              >
                💬 WhatsApp 24/7
              </motion.li>
            </ul>
          </motion.div>
        </div>

        <a
          href="https://www.ichtus-it.com"
          target="_blank"
          rel="noopener noreferrer"
          style={{ textDecoration: "none" }}
        >
          <motion.div
            className="border-t border-green-400/20 mt-12 pt-8 text-center cursor-pointer"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <div className="flex justify-center items-center space-x-2">
              <a
                href="https://www.ichtus-it.com/mentions-legales/"
                className="text-green-200 hover:underline"
              >
                {t("footer.legalNotice")}
              </a>
              <a
                href="https://www.ichtus-it.com/politique-de-confidentialite/"
                className="text-green-200 hover:underline"
              >
                {t("footer.privacyPolicy")}
              </a>
            </div>

            <motion.p
              className="text-sm text-green-300 mt-2"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {t("footer.copyright")} © 2025 ICHTUS IT.
            </motion.p>
          </motion.div>
        </a>
      </div>
    </footer>
  );
}

// Placeholder Page Component
function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -inset-10 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-primary/30 to-cyan-500/30 rounded-full blur-3xl animate-pulse"></div>
        </div>
      </div>
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-2xl mx-auto text-center space-y-8 animate-in slide-in-from-bottom-5 duration-1000">
          <Badge
            variant="outline"
            className="mx-auto bg-primary/10 border-primary/50"
          >
            <Code className="h-3 w-3 mr-1" />
            En développement
          </Badge>
          <h1 className="text-4xl lg:text-6xl font-bold">
            <span className="bg-gradient-to-r from-primary to-cyan-500 bg-clip-text text-transparent">
              {title}
            </span>
          </h1>
          <div className="h-1 w-32 bg-gradient-to-r from-primary to-cyan-500 rounded-full mx-auto"></div>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Cette page est en cours de développement. Revenez bientôt pour
            découvrir ce contenu !
          </p>
          <Button
            onClick={() =>
              window.history.pushState({}, "", "/") ||
              window.dispatchEvent(new PopStateEvent("popstate"))
            }
            className="bg-gradient-to-r from-primary to-green-500 hover:from-green-500 hover:to-primary transition-all duration-300 shadow-lg hover:shadow-xl group"
          >
            Retour à l'accueil
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </div>
  );
}

function AppContent() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
      // Scroll vers le haut à chaque changement de page
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Scroll vers le haut quand le path change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPath]);

  const renderPage = () => {
    switch (currentPath) {
      case "/":
        return <HomePage />;
      case "/services":
        return <Services />;
      case "/portfolio":
        return <Portfolio />;
      case "/team":
        return <Team />;
      case "/blog":
        return <Blog />;

      case "/contact":
        return <Contact />;
      default:
        return <PlaceholderPage title="Page non trouvée" />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>{renderPage()}</main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
