'use client';

import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { ArrowLeftRight, Globe, LayoutDashboard, Users, Settings } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, Badge, Button } from '@bme/ui';

export default function DemoPage() {
  const t = useTranslations('demo');
  const tCommon = useTranslations('common');
  const tNav = useTranslations('nav');
  const tLocale = useTranslations('locale');
  const pathname = usePathname();

  const isRTL = pathname.startsWith('/ar');

  return (
    <div className="space-y-8">
      <section className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-foreground">{tCommon('appName')}</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{tCommon('description')}</p>
        <Badge variant="secondary" className="inline-flex items-center gap-2">
          {isRTL ? (
            <>
              <ArrowLeftRight className="h-4 w-4" />
              {t('rtlActive')}
            </>
          ) : (
            <>
              <ArrowLeftRight className="h-4 w-4" />
              {t('ltrActive')}
            </>
          )}
        </Badge>
      </section>

      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <LayoutDashboard className="h-5 w-5" />
              {tNav('dashboard')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{t('description')}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              {tNav('users')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{t('description')}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              {tNav('settings')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{t('description')}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5" />
              {tLocale('currentLanguage')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{t('description')}</p>
          </CardContent>
        </Card>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">{t('title')}</h2>
        <Card>
          <CardHeader>
            <CardTitle>{t('title')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap items-center gap-4">
              <span className="font-medium">{t('direction')}: </span>
              <Badge variant={isRTL ? 'default' : 'secondary'}>
                {isRTL ? 'RTL (Right-to-Left)' : 'LTR (Left-to-Right)'}
              </Badge>
              <Badge variant={isRTL ? 'secondary' : 'default'}>
                {t('currentLocale')}: {isRTL ? 'ar' : 'en'}
              </Badge>
            </div>
            <p className="text-muted-foreground">{t('description')}</p>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm">
                {tNav('home')}
              </Button>
              <Button variant="outline" size="sm">
                {tNav('dashboard')}
              </Button>
              <Button variant="outline" size="sm">
                {tNav('users')}
              </Button>
              <Button variant="outline" size="sm">
                {tNav('settings')}
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
