import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  X, MessageSquare, Mail, ArrowRight, Send,
  User, Building, Phone, FileText, Rocket
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/hooks/useLanguage';
import { useIsMobile } from '@/hooks/use-mobile';

interface ProjectStartModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormData {
  name: string;
  email: string;
  company: string;
  phone: string;
  message: string;
}

const ProjectStartModal = ({ isOpen, onClose }: ProjectStartModalProps) => {
  const { t, currentLanguage } = useLanguage();
  const isMobile = useIsMobile();
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const openWhatsApp = () => {
    const whatsappNumber = "+33662110445";
    const message = t('modal.whatsapp.message');
    const url = `https://wa.me/${whatsappNumber.replace(/[^\d]/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    onClose();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Simulation d'envoi d'email
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Reset formulaire
      setFormData({ name: '', email: '', company: '', phone: '', message: '' });
      onClose();

      // Optionnel: afficher un message de succès
      alert(t('modal.form.success'));
    } catch (error) {
      alert(t('modal.form.error'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={cn(
      "fixed inset-0 z-50 flex items-center justify-center",
      isMobile ? "p-2" : "min-h-screen p-4"
    )}>
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in-0 duration-300"
        onClick={onClose}
      />

      {/* Modal */}
      <Card className={cn(
        "relative w-full mx-auto my-auto bg-background/95 backdrop-blur-xl border-2 border-primary/20 shadow-2xl animate-in zoom-in-95 duration-500",
        isMobile
          ? "max-w-sm max-h-[95vh] overflow-y-auto"
          : "max-w-2xl"
      )}>
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-cyan-500/5 rounded-lg"></div>
        
        {/* Header */}
        <div className={cn(
          "relative pb-0",
          isMobile ? "p-4" : "p-6"
        )}>
          <button
            onClick={onClose}
            className={cn(
              "absolute flex items-center justify-center rounded-full bg-muted/80 hover:bg-muted transition-colors group",
              isMobile
                ? "top-2 right-2 w-6 h-6"
                : "top-4 right-4 w-8 h-8"
            )}
          >
            <X className={cn(
              "group-hover:rotate-90 transition-transform duration-300",
              isMobile ? "w-3 h-3" : "w-4 h-4"
            )} />
          </button>

          <div className={cn(
            "text-center",
            isMobile ? "space-y-3" : "space-y-4"
          )}>
            <div className={cn(
              "inline-flex items-center justify-center bg-gradient-to-r from-primary to-cyan-500 rounded-2xl shadow-lg",
              isMobile ? "w-12 h-12" : "w-16 h-16"
            )}>
              <Rocket className={cn(
                "text-white animate-pulse",
                isMobile ? "w-6 h-6" : "w-8 h-8"
              )} />
            </div>

            <div className="space-y-2">
              <h2 className={cn(
                "font-bold",
                isMobile ? "text-xl" : "text-3xl"
              )}>
                {t('modal.header.title.start')}{' '}
                <span className="bg-gradient-to-r from-primary to-cyan-500 bg-clip-text text-transparent">
                  {t('modal.header.title.project')}
                </span> {t('modal.header.title.together')}
              </h2>
              <div className={cn(
                "bg-gradient-to-r from-primary to-cyan-500 rounded-full mx-auto",
                isMobile ? "h-0.5 w-16" : "h-1 w-24"
              )}></div>
            </div>

            <p className={cn(
              "text-muted-foreground leading-relaxed max-w-md mx-auto",
              isMobile ? "text-sm" : "text-lg"
            )}>
              {t('modal.header.subtitle')}
            </p>
          </div>
        </div>

        <CardContent className={cn(
          "relative pt-4",
          isMobile ? "p-4" : "p-6 pt-8"
        )}>
          <div className={cn(
            "gap-6",
            isMobile ? "flex flex-col" : "grid gap-8 lg:grid-cols-3"
          )}>
            {/* WhatsApp Section */}
            <div className={cn(
              "space-y-3",
              isMobile ? "order-2" : "space-y-4"
            )}>
              <div className="text-center">
                <h3 className={cn(
                  "font-bold mb-1",
                  isMobile ? "text-base" : "text-lg"
                )}>{t('modal.whatsapp.quickContact')}</h3>
                <p className="text-muted-foreground text-xs">
                  {t('modal.whatsapp.immediateResponse')}
                </p>
              </div>

              <Card
                className={cn(
                  "group cursor-pointer hover:shadow-xl transition-all duration-300 border border-green-300 hover:border-green-500 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 overflow-hidden relative transform active:scale-95",
                  isMobile ? "hover:scale-100 touch-manipulation" : "hover:scale-105"
                )}
                onClick={openWhatsApp}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-green-400/10 to-emerald-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <CardContent className={cn(
                  "relative text-center",
                  isMobile ? "p-3" : "p-4"
                )}>
                  <div className={cn(
                    isMobile ? "space-y-2" : "space-y-3"
                  )}>
                    <div className={cn(
                      "inline-flex items-center justify-center bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl group-hover:scale-110 transition-transform duration-300 shadow-md",
                      isMobile ? "w-10 h-10" : "w-12 h-12"
                    )}>
                      <MessageSquare className={cn(
                        "text-white",
                        isMobile ? "w-5 h-5" : "w-6 h-6"
                      )} />
                    </div>

                    <div>
                      <h4 className={cn(
                        "font-bold group-hover:text-green-600 transition-colors mb-1",
                        isMobile ? "text-base" : "text-lg"
                      )}>
                        WhatsApp
                      </h4>
                      <p className="text-muted-foreground text-xs leading-relaxed">
                        {t('modal.whatsapp.description')}
                      </p>
                    </div>

                    <div className="flex items-center justify-center space-x-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-xs font-medium text-green-600">{t('modal.whatsapp.online')}</span>
                    </div>

                    {!isMobile && (
                      <div className="pt-2">
                        <div className="bg-white/60 dark:bg-gray-800/60 rounded-lg p-2 group-hover:bg-white/90 dark:group-hover:bg-gray-800/90 transition-colors">
                          <ArrowRight className="w-4 h-4 text-green-500 mx-auto group-hover:translate-x-1 transition-transform duration-300" />
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Email Form Section */}
            <div className={cn(
              isMobile ? "order-1 space-y-4" : "lg:col-span-2 space-y-6"
            )}>
              <div className="text-center">
                <h3 className={cn(
                  "font-bold mb-2",
                  isMobile ? "text-lg" : "text-xl"
                )}>{t('modal.form.title')}</h3>
                <p className="text-muted-foreground text-sm">
                  {t('modal.form.subtitle')}
                </p>
              </div>

              <form onSubmit={handleSubmit} className={cn(
                isMobile ? "space-y-3" : "space-y-4"
              )}>
                <div className={cn(
                  "gap-3",
                  isMobile ? "space-y-3" : "grid gap-4 md:grid-cols-2"
                )}>
                  <div className="space-y-2 group">
                    <div className="relative">
                      {!isMobile && (
                        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-cyan-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-500 blur-sm"></div>
                      )}
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className={cn(
                          "relative w-full bg-card/60 backdrop-blur-xl border-2 border-primary/20 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary/60 transition-all placeholder:text-muted-foreground/60 font-medium",
                          isMobile
                            ? "px-3 py-2.5 duration-200 shadow-md focus:shadow-lg text-base"
                            : "pl-4 pr-4 py-3 duration-500 hover:border-primary/40 shadow-lg hover:shadow-xl focus:shadow-2xl"
                        )}
                        placeholder={t('modal.form.placeholders.name')}
                      />
                    </div>
                  </div>

                  <div className="space-y-2 group">
                    <div className="relative">
                      {!isMobile && (
                        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-cyan-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-500 blur-sm"></div>
                      )}
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className={cn(
                          "relative w-full bg-card/60 backdrop-blur-xl border-2 border-primary/20 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary/60 transition-all placeholder:text-muted-foreground/60 font-medium",
                          isMobile
                            ? "px-3 py-2.5 duration-200 shadow-md focus:shadow-lg text-base"
                            : "pl-4 pr-4 py-3 duration-500 hover:border-primary/40 shadow-lg hover:shadow-xl focus:shadow-2xl"
                        )}
                        placeholder={t('modal.form.placeholders.email')}
                      />
                    </div>
                  </div>
                </div>

                <div className={cn(
                  "gap-3",
                  isMobile ? "space-y-3" : "grid gap-4 md:grid-cols-2"
                )}>
                  <div className="space-y-2 group">
                    <div className="relative">
                      {!isMobile && (
                        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-cyan-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-500 blur-sm"></div>
                      )}
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        className={cn(
                          "relative w-full bg-card/60 backdrop-blur-xl border-2 border-primary/20 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary/60 transition-all placeholder:text-muted-foreground/60 font-medium",
                          isMobile
                            ? "px-3 py-2.5 duration-200 shadow-md focus:shadow-lg text-base"
                            : "pl-4 pr-4 py-3 duration-500 hover:border-primary/40 shadow-lg hover:shadow-xl focus:shadow-2xl"
                        )}
                        placeholder={t('modal.form.placeholders.company')}
                      />
                    </div>
                  </div>

                  <div className="space-y-2 group">
                    <div className="relative">
                      {!isMobile && (
                        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-cyan-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-500 blur-sm"></div>
                      )}
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className={cn(
                          "relative w-full bg-card/60 backdrop-blur-xl border-2 border-primary/20 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary/60 transition-all placeholder:text-muted-foreground/60 font-medium",
                          isMobile
                            ? "px-3 py-2.5 duration-200 shadow-md focus:shadow-lg text-base"
                            : "pl-4 pr-4 py-3 duration-500 hover:border-primary/40 shadow-lg hover:shadow-xl focus:shadow-2xl"
                        )}
                        placeholder={t('modal.form.placeholders.phone')}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2 group">
                  <div className="relative">
                    {!isMobile && (
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-cyan-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-500 blur-sm"></div>
                    )}
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={isMobile ? 3 : 4}
                      className={cn(
                        "relative w-full bg-card/60 backdrop-blur-xl border-2 border-primary/20 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary/60 transition-all placeholder:text-muted-foreground/60 font-medium resize-none",
                        isMobile
                          ? "px-3 py-2.5 duration-200 shadow-md focus:shadow-lg text-base"
                          : "pl-4 pr-4 py-3 duration-500 hover:border-primary/40 shadow-lg hover:shadow-xl focus:shadow-2xl"
                      )}
                      placeholder={t('modal.form.placeholders.message')}
                    />
                  </div>
                </div>

                <div className="relative group">
                  {!isMobile && (
                    <div className="absolute inset-0 bg-gradient-to-r from-primary to-cyan-500 rounded-2xl blur-lg opacity-40 group-hover:opacity-70 transition-all duration-500"></div>
                  )}
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className={cn(
                      "relative w-full bg-gradient-to-r from-primary to-cyan-500 hover:from-cyan-500 hover:to-primary transition-all shadow-2xl font-bold group disabled:opacity-50 border-2 border-primary/20 overflow-hidden touch-manipulation",
                      isMobile
                        ? "py-3 text-base rounded-xl hover:shadow-xl duration-200 active:scale-95"
                        : "py-6 text-lg rounded-2xl hover:shadow-3xl hover:border-primary/40 transform hover:scale-[1.02] active:scale-[0.98] duration-500"
                    )}
                  >
                    {!isMobile && (
                      <>
                        <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                      </>
                    )}
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                        <span>{t('modal.form.sending')}</span>
                      </>
                    ) : (
                      <>
                        <Send className={cn(
                          "group-hover:translate-x-1 transition-all duration-300",
                          isMobile ? "mr-2 h-4 w-4" : "mr-3 h-5 w-5 group-hover:rotate-12"
                        )} />
                        <span>{t('modal.form.send')}</span>
                        {!isMobile && (
                          <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                        )}
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProjectStartModal;
