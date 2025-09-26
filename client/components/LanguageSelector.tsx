import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ChevronDown, Globe, Check } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { Language, languageNames } from '@/lib/i18n';
import { cn } from '@/lib/utils';

const LanguageSelector = () => {
  const { language, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const languages: Language[] = ['fr', 'en', 'pt-br', 'mg'];

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    setIsOpen(false);
  };

  const getFlagEmoji = (lang: Language) => {
    switch (lang) {
      case 'fr': return '🇫🇷';
      case 'en': return '🇺🇸';
      case 'pt-br': return '🇧🇷';
      case 'mg': return '🇲🇬';
      default: return '🌐';
    }
  };

  return (
    <div className="relative">
      <Button
        variant="outline"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 bg-background/50 backdrop-blur-xl border border-primary/20 hover:border-primary/40 transition-all duration-300"
      >
        <span className="text-lg">{getFlagEmoji(language)}</span>
        <Globe className="h-4 w-4" />
        <ChevronDown className={cn(
          "h-3 w-3 transition-transform duration-200",
          isOpen && "rotate-180"
        )} />
      </Button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          
          {/* Dropdown */}
          <Card className="absolute top-full right-0 mt-2 w-48 z-50 bg-background/95 backdrop-blur-xl border border-primary/20 shadow-2xl animate-in slide-in-from-top-2 duration-200">
            <CardContent className="p-2">
              <div className="space-y-1">
                {languages.map((lang) => (
                  <button
                    key={lang}
                    onClick={() => handleLanguageChange(lang)}
                    className={cn(
                      "w-full flex items-center justify-between p-3 rounded-lg transition-all duration-200",
                      "hover:bg-primary/10 group",
                      language === lang && "bg-primary/20 text-primary"
                    )}
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-lg">{getFlagEmoji(lang)}</span>
                      <span className="font-medium text-sm">
                        {languageNames[lang]}
                      </span>
                    </div>
                    {language === lang && (
                      <Check className="h-4 w-4 text-primary animate-in zoom-in-50 duration-200" />
                    )}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
};

export default LanguageSelector;
