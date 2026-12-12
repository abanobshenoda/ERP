'use client';

import { useTranslations } from 'next-intl';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  Button,
  Badge,
  Input,
} from '@bme/ui';
import { Plus, Trash2, CheckCircle, AlertTriangle } from 'lucide-react';

export default function DesignPage() {
  const t = useTranslations('design');

  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-bold text-foreground mb-2">{t('title')}</h1>
        <p className="text-muted-foreground">{t('description')}</p>
      </section>

      {/* Button Section */}
      <section>
        <h2 className="text-xl font-semibold mb-4">{t('buttons.title')}</h2>
        <Card>
          <CardContent className="space-y-6">
            <div className="flex flex-wrap gap-4">
              <h3 className="text-sm font-medium text-muted-foreground w-full">Variants</h3>
              <Button variant="default">
                <Plus className="mr-2 h-4 w-4" />
                {t('buttons.default')}
              </Button>
              <Button variant="destructive">
                <Trash2 className="mr-2 h-4 w-4" />
                {t('buttons.destructive')}
              </Button>
            </div>
            <div className="flex flex-wrap gap-4">
              <h3 className="text-sm font-medium text-muted-foreground w-full">Sizes</h3>
              <Button size="sm">{t('buttons.sm')}</Button>
              <Button size="default">{t('buttons.default')}</Button>
              <Button size="lg">{t('buttons.lg')}</Button>
              <Button size="icon">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Input Section */}
      <section>
        <h2 className="text-xl font-semibold mb-4">{t('inputs.title')}</h2>
        <Card>
          <CardContent className="max-w-md">
            <Input label="Text Input" placeholder="Enter text..." />
            <Input label="With Error" placeholder="Error state" error="This field is required" />
          </CardContent>
        </Card>
      </section>

      {/* Badge Section */}
      <section>
        <h2 className="text-xl font-semibold mb-4">{t('badges.title')}</h2>
        <Card>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              <h3 className="text-sm font-medium text-muted-foreground self-center">Variants</h3>
              <Badge variant="default">Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="destructive">Destructive</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="success">
                <CheckCircle className="mr-1 h-3 w-3" /> Approved
              </Badge>
              <Badge variant="warning">
                <AlertTriangle className="mr-1 h-3 w-3" /> Pending
              </Badge>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Card Section */}
      <section>
        <h2 className="text-xl font-semibold mb-4">{t('card.title')}</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>{t('card.example1.title')}</CardTitle>
              <CardDescription>{t('card.example1.description')}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{t('card.example1.content')}</p>
            </CardContent>
            <CardContent>
              <Button variant="outline" size="sm">
                {t('card.action')}
              </Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>{t('card.example2.title')}</CardTitle>
              <CardDescription>{t('card.example2.description')}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{t('card.example2.content')}</p>
            </CardContent>
            <CardContent>
              <Button variant="outline" size="sm">
                {t('card.action')}
              </Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>{t('card.example3.title')}</CardTitle>
              <CardDescription>{t('card.example3.description')}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{t('card.example3.content')}</p>
            </CardContent>
            <CardContent>
              <Button variant="outline" size="sm">
                {t('card.action')}
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
