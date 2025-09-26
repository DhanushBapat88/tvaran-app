
"use client";

import { useRouter, useSearchParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/context/language-context';
import { AppLogo } from '@/components/app-logo';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

const languages = [
  { code: 'en', name: 'English', native: 'English' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी' },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்' },
  { code: 'bn', name: 'Bengali', native: 'বাংলা' },
  { code: 'te', name: 'Telugu', native: 'తెలుగు' },
  { code: 'mr', name: 'Marathi', native: 'मराठी' },
];

export default function LanguageSelectPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { language, setLanguage, t } = useLanguage();

  const handleLanguageSelect = (langCode: 'en' | 'hi' | 'ta' | 'bn' | 'te' | 'mr') => {
    setLanguage(langCode);
  };

  const handleContinue = () => {
    const redirectUrl = searchParams.get('redirect') || '/';
    router.push(redirectUrl);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-muted/30 p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center text-center">
          <AppLogo className="h-12 w-12 mb-4 text-primary" />
          <h1 className="text-3xl font-bold font-headline text-primary">Tvaran</h1>
        </div>

        <Card>
          <CardHeader className="text-center">
            <CardTitle>{t('select_language')}</CardTitle>
            <CardDescription>Welcome / स्वागत है</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              {languages.map(lang => (
                <Button
                  key={lang.code}
                  variant="outline"
                  className={cn(
                    "h-14 text-base justify-between",
                    language === lang.code && "border-primary border-2"
                  )}
                  onClick={() => handleLanguageSelect(lang.code as any)}
                >
                  <span>
                    <p className="font-semibold">{lang.native}</p>
                    <p className="font-normal text-muted-foreground text-sm">{lang.name}</p>
                  </span>
                  {language === lang.code && <Check className="h-5 w-5 text-primary" />}
                </Button>
              ))}
            </div>
            <Button onClick={handleContinue} className="w-full">
              {t('continue')}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
