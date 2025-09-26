import { useState, useEffect } from 'react';
import { MessageSquare, X, Phone, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/hooks/useLanguage';
import { useIsMobile } from '@/hooks/use-mobile';

const WhatsAppFloat = () => {
  const { t } = useLanguage();
  const isMobile = useIsMobile();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Afficher le bouton après un petit délai
    const timer = setTimeout(() => setIsVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  const whatsappNumber = "+33662110445"; // Numéro WhatsApp d'ICHTUS IT

  const openWhatsApp = () => {
    const message = t('whatsapp.defaultMessage');
    const url = `https://wa.me/${whatsappNumber.replace(/[^\d]/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  if (!isVisible) return null;

  return (
    <div className={cn(
      "fixed z-50",
      isMobile ? "bottom-4 right-4" : "bottom-6 right-6"
    )}>

      {/* Bouton principal WhatsApp */}
      <div className="relative">
        {/* Effet de notification - plus petit sur mobile */}
        <div className={cn(
          "absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-pink-500 rounded-full border-2 border-white animate-bounce flex items-center justify-center shadow-lg",
          isMobile ? "w-4 h-4" : "w-6 h-6"
        )}>
          <div className={cn(
            "bg-white rounded-full animate-ping",
            isMobile ? "w-2 h-2" : "w-3 h-3"
          )}></div>
        </div>

        {/* Effets de pulsation réduits sur mobile */}
        {!isMobile && (
          <>
            <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full animate-ping opacity-40 scale-110"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-cyan-500 rounded-full animate-pulse opacity-30 scale-105"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-green-600 rounded-full animate-ping opacity-20 scale-125" style={{ animationDelay: '0.5s' }}></div>
            <div className="absolute inset-0 rounded-full border-4 border-green-400/30 animate-ping scale-150"></div>
            <div className="absolute inset-0 rounded-full border-2 border-emerald-400/20 animate-pulse scale-200"></div>
          </>
        )}

        <button
          onClick={openWhatsApp}
          className={cn(
            "relative bg-gradient-to-br from-green-500 via-green-600 to-emerald-600",
            "hover:from-green-600 hover:via-emerald-600 hover:to-green-700",
            "rounded-full shadow-2xl transition-all duration-300 transform",
            "flex items-center justify-center group active:scale-95",
            "border-2 border-white/20 hover:border-white/40",
            "hover:shadow-green-500/50 shadow-xl touch-manipulation",
            isMobile
              ? "w-16 h-16 hover:scale-105"
              : "w-24 h-24 hover:scale-125 ring-6 ring-green-500/30 hover:ring-green-400/60 border-4"
          )}
          aria-label="Contacter via WhatsApp"
        >
          {/* Effet de glow interne */}
          <div className={cn(
            "absolute bg-gradient-to-br from-white/20 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300",
            isMobile ? "inset-1" : "inset-2"
          )}></div>

          {/* Icône WhatsApp responsive */}
          <svg
            viewBox="0 0 24 24"
            className={cn(
              "text-white transition-all duration-300 relative z-10 drop-shadow-lg",
              isMobile
                ? "w-8 h-8 group-hover:scale-110"
                : "w-12 h-12 group-hover:scale-125 group-hover:rotate-12"
            )}
            fill="currentColor"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.893 3.106"/>
          </svg>

          

          {/* Particules scintillantes - desktop seulement */}
          {!isMobile && (
            <>
              <div className="absolute top-2 left-2 w-1 h-1 bg-white rounded-full opacity-0 group-hover:opacity-100 animate-ping" style={{ animationDelay: '0.1s' }}></div>
              <div className="absolute bottom-3 right-4 w-1 h-1 bg-white rounded-full opacity-0 group-hover:opacity-100 animate-ping" style={{ animationDelay: '0.3s' }}></div>
              <div className="absolute top-4 right-3 w-1 h-1 bg-white rounded-full opacity-0 group-hover:opacity-100 animate-ping" style={{ animationDelay: '0.5s' }}></div>
            </>
          )}
        </button>

        {/* Texte au survol - desktop seulement */}
        {!isMobile && (
          <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-4 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none translate-y-2 group-hover:translate-y-0">
            <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white text-sm font-bold px-6 py-3 rounded-2xl whitespace-nowrap shadow-2xl border-2 border-green-400/50 backdrop-blur-sm relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent animate-pulse"></div>
              <div className="relative flex items-center space-x-3">
                <span className="text-xl animate-bounce">💬</span>
                <span>{t('whatsapp.hoverText')}</span>
                <span className="text-lg animate-pulse">✨</span>
              </div>
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[10px] border-r-[10px] border-t-[10px] border-l-transparent border-r-transparent border-t-green-600"></div>
            </div>
          </div>
        )}
      </div>

    </div>
  );
};

export default WhatsAppFloat;
