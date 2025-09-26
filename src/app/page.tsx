

"use client"

import { AppLogo } from "@/components/app-logo"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"
import { useLanguage } from "@/context/language-context"

type Role = "athlete" | "coach"

export default function LoginPage() {
  const router = useRouter()
  const { t, language, setLanguage } = useLanguage()
  const [role, setRole] = useState<Role>("athlete")
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
    const storedLang = localStorage.getItem('app-language');
    if (!storedLang) {
      router.push('/language-select');
    }
  }, [router]);


  const handleLogin = () => {
    // In a real app, you'd handle authentication here.
    if (role === 'coach') {
      const isVerified = true; 
      if (isVerified) {
        router.push("/coach/dashboard")
      } else {
        router.push("/pending-approval")
      }
    } else {
      router.push("/dashboard")
    }
  }

  const handleSignUp = () => {
    if (role === 'coach') {
      router.push("/coach-verification")
    } else {
      router.push("/dashboard")
    }
  }

  if (!isClient) {
    return null; // or a loading spinner
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center text-center">
          <AppLogo className="h-16 w-16 mb-4 text-primary" />
          <h1 className="text-4xl font-bold font-headline text-primary">Tvaran</h1>
          <p className="mt-2 text-lg text-muted-foreground">{t('login_tagline')}</p>
        </div>

        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">{t('login')}</TabsTrigger>
            <TabsTrigger value="signup">{t('sign_up')}</TabsTrigger>
          </TabsList>
          <TabsContent value="login">
            <Card>
              <CardHeader>
                <CardTitle>{t('login')}</CardTitle>
                <CardDescription>{t('login_desc')}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                 <div>
                  <Label>{t('role_question')}</Label>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <Button variant={role === 'athlete' ? 'default' : 'outline'} onClick={() => setRole('athlete')}>{t('athlete')}</Button>
                    <Button variant={role === 'coach' ? 'default' : 'outline'} onClick={() => setRole('coach')}>{t('coach')}</Button>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email-login">{t('email')}</Label>
                  <Input id="email-login" type="email" placeholder="you@example.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password-login">{t('password')}</Label>
                  <Input id="password-login" type="password" />
                </div>
                <Button onClick={handleLogin} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  {t('login')}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="signup">
            <Card>
              <CardHeader>
                <CardTitle>{t('sign_up')}</CardTitle>
                <CardDescription>You"r one step closer to your goals</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label>{t('role_question')}</Label>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <Button variant={role === 'athlete' ? 'default' : 'outline'} onClick={() => setRole('athlete')}>{t('athlete')}</Button>
                    <Button variant={role === 'coach' ? 'default' : 'outline'} onClick={() => setRole('coach')}>{t('coach')}</Button>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="name-signup">{t('full_name')}</Label>
                  <Input id="name-signup" placeholder={t('your_name')} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email-signup">{t('email')}</Label>
                  <Input id="email-signup" type="email" placeholder="you@example.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password-signup">{t('password')}</Label>
                  <Input id="password-signup" type="password" />
                </div>
                <Button onClick={handleSignUp} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  {t('create_account')}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
