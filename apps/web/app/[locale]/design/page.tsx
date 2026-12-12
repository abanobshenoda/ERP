'use client';

import * as React from 'react';
import { useTranslations } from 'next-intl';
import {
  Button,
  Input,
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Badge,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  ToastProvider,
  ToastViewport,
  Toast,
  ToastTitle,
  ToastDescription,
  ToastClose,
} from '@bme/ui';
import { Plus, Edit, Trash2, AlertCircle, CheckCircle, Info, AlertTriangle } from 'lucide-react';

const statusOptions = [
  { value: 'draft', label: 'Draft' },
  { value: 'pending', label: 'Pending' },
  { value: 'approved', label: 'Approved' },
  { value: 'rejected', label: 'Rejected' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
];

const sampleData = [
  { id: '1', name: 'Amoxicillin 500mg', category: 'Antibiotics', stock: 1250, status: 'approved' },
  { id: '2', name: 'Paracetamol 1g', category: 'Analgesics', stock: 340, status: 'pending' },
  { id: '3', name: 'Ibuprofen 400mg', category: 'NSAIDs', stock: 0, status: 'rejected' },
  { id: '4', name: 'Omeprazole 20mg', category: 'PPIs', stock: 890, status: 'in-progress' },
  { id: '5', name: 'Metformin 500mg', category: 'Diabetes', stock: 2100, status: 'approved' },
];

export default function DesignPage() {
  const t = useTranslations('design');
  const [openDialog, setOpenDialog] = React.useState(false);
  const [selectedStatus, setSelectedStatus] = React.useState('approved');
  const [activeTab, setActiveTab] = React.useState('table');
  const [toasts, setToasts] = React.useState<
    Array<{ id: string; variant: string; title: string; description: string }>
  >([]);

  const addToast = (variant: string) => {
    const id = Math.random().toString(36).slice(2);
    const titles = {
      default: 'Notification',
      destructive: 'Error',
      success: 'Success',
      warning: 'Warning',
      info: 'Info',
    };
    const descriptions = {
      default: 'This is a default notification',
      destructive: 'Something went wrong!',
      success: 'Operation completed successfully',
      warning: 'Please review this item',
      info: 'Here is some information',
    };
    setToasts((prev) => [
      ...prev,
      {
        id,
        variant,
        title: titles[variant as keyof typeof titles],
        description: descriptions[variant as keyof typeof descriptions],
      },
    ]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 5000);
  };

  return (
    <div className="space-y-10">
      <section>
        <h1 className="text-3xl font-bold text-foreground mb-2">{t('title')}</h1>
        <p className="text-muted-foreground">{t('description')}</p>
      </section>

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
              <Button variant="secondary">{t('buttons.secondary')}</Button>
              <Button variant="outline">{t('buttons.outline')}</Button>
              <Button variant="ghost">{t('buttons.ghost')}</Button>
              <Button variant="destructive">
                <Trash2 className="mr-2 h-4 w-4" />
                {t('buttons.destructive')}
              </Button>
              <Button variant="link">{t('buttons.link')}</Button>
            </div>
            <div className="flex flex-wrap gap-4">
              <h3 className="text-sm font-medium text-muted-foreground w-full">Sizes</h3>
              <Button size="sm">{t('buttons.sm')}</Button>
              <Button size="default">{t('buttons.default')}</Button>
              <Button size="lg">{t('buttons.lg')}</Button>
              <Button size="xl">{t('buttons.xl')}</Button>
              <Button size="icon">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex flex-wrap gap-4">
              <h3 className="text-sm font-medium text-muted-foreground w-full">States</h3>
              <Button disabled>{t('buttons.disabled')}</Button>
              <Button loading>{t('buttons.loading')}</Button>
              <Button asChild>
                <a href="#" className="pointer-events-none">
                  {t('buttons.asChild')}
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">{t('inputs.title')}</h2>
        <Card>
          <CardContent className="space-y-6 max-w-md">
            <Input label="Text Input" placeholder="Enter text..." hint="This is a hint message" />
            <Input label="Email" type="email" placeholder="user@example.com" />
            <Input label="Password" type="password" placeholder="••••••••" />
            <Input label="With Error" placeholder="Error state" error="This field is required" />
            <Input label="Disabled" placeholder="Disabled input" disabled />
            <Input label="Read Only" defaultValue="Read only value" readOnly />
          </CardContent>
        </Card>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">{t('table.title')}</h2>
        <Card>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t('table.headers.id')}</TableHead>
                  <TableHead>{t('table.headers.name')}</TableHead>
                  <TableHead>{t('table.headers.category')}</TableHead>
                  <TableHead className="text-right">{t('table.headers.stock')}</TableHead>
                  <TableHead>{t('table.headers.status')}</TableHead>
                  <TableHead className="text-right">{t('table.headers.actions')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sampleData.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell className="font-mono">{row.id}</TableCell>
                    <TableCell>{row.name}</TableCell>
                    <TableCell>{row.category}</TableCell>
                    <TableCell className="text-right font-mono tabular-nums">
                      {row.stock.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          row.status === 'approved' || row.status === 'completed'
                            ? 'success'
                            : row.status === 'rejected'
                              ? 'destructive'
                              : row.status === 'pending'
                                ? 'warning'
                                : 'info'
                        }
                      >
                        {row.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
              <TableFooter>
                <TableRow>
                  <TableCell colSpan={6} className="text-right">
                    {t('table.footer.showing', { count: sampleData.length })}
                  </TableCell>
                </TableRow>
              </TableFooter>
            </Table>
          </CardContent>
        </Card>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">{t('dialog.title')}</h2>
        <Card>
          <CardContent>
            <Dialog open={openDialog} onOpenChange={setOpenDialog}>
              <DialogTrigger asChild>
                <Button>{t('dialog.open')}</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{t('dialog.title')}</DialogTitle>
                  <DialogDescription>{t('dialog.description')}</DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setOpenDialog(false)}>
                    {t('dialog.cancel')}
                  </Button>
                  <Button onClick={() => setOpenDialog(false)}>{t('dialog.confirm')}</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">{t('select.title')}</h2>
        <Card>
          <CardContent className="max-w-md">
            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger>
                <SelectValue placeholder={t('select.placeholder')} />
              </SelectTrigger>
              <SelectContent>
                {statusOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">{t('tabs.title')}</h2>
        <Card>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList>
                <TabsTrigger value="table">{t('tabs.table')}</TabsTrigger>
                <TabsTrigger value="cards">{t('tabs.cards')}</TabsTrigger>
                <TabsTrigger value="list">{t('tabs.list')}</TabsTrigger>
              </TabsList>
              <TabsContent value="table">
                <p className="py-4 text-muted-foreground">{t('tabs.tableContent')}</p>
              </TabsContent>
              <TabsContent value="cards">
                <p className="py-4 text-muted-foreground">{t('tabs.cardsContent')}</p>
              </TabsContent>
              <TabsContent value="list">
                <p className="py-4 text-muted-foreground">{t('tabs.listContent')}</p>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">{t('badges.title')}</h2>
        <Card>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <h3 className="text-sm font-medium text-muted-foreground self-center">Variants</h3>
              <Badge variant="default">Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="destructive">Destructive</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="info">Info</Badge>
            </div>
            <div className="flex flex-wrap gap-2">
              <h3 className="text-sm font-medium text-muted-foreground self-center">Sizes</h3>
              <Badge size="sm">Small</Badge>
              <Badge size="default">Default</Badge>
              <Badge size="lg">Large</Badge>
            </div>
            <div className="flex flex-wrap gap-2">
              <h3 className="text-sm font-medium text-muted-foreground self-center">
                Status Badges
              </h3>
              <Badge variant="success">
                <CheckCircle className="mr-1 h-3 w-3" /> Approved
              </Badge>
              <Badge variant="destructive">
                <AlertCircle className="mr-1 h-3 w-3" /> Rejected
              </Badge>
              <Badge variant="warning">
                <AlertTriangle className="mr-1 h-3 w-3" /> Pending
              </Badge>
              <Badge variant="info">
                <Info className="mr-1 h-3 w-3" /> In Progress
              </Badge>
            </div>
          </CardContent>
        </Card>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">{t('toast.title')}</h2>
        <Card>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" onClick={() => addToast('default')}>
                Default
              </Button>
              <Button variant="outline" onClick={() => addToast('destructive')}>
                Error
              </Button>
              <Button variant="outline" onClick={() => addToast('success')}>
                Success
              </Button>
              <Button variant="outline" onClick={() => addToast('warning')}>
                Warning
              </Button>
              <Button variant="outline" onClick={() => addToast('info')}>
                Info
              </Button>
            </div>
            <ToastProvider>
              {toasts.map((toast) => (
                <Toast
                  key={toast.id}
                  variant={
                    toast.variant as 'default' | 'destructive' | 'success' | 'warning' | 'info'
                  }
                >
                  <ToastTitle>{toast.title}</ToastTitle>
                  <ToastDescription>{toast.description}</ToastDescription>
                  <ToastClose />
                </Toast>
              ))}
              <ToastViewport />
            </ToastProvider>
          </CardContent>
        </Card>
      </section>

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
            <CardFooter>
              <Button variant="outline" size="sm">
                {t('card.action')}
              </Button>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>{t('card.example2.title')}</CardTitle>
              <CardDescription>{t('card.example2.description')}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{t('card.example2.content')}</p>
            </CardContent>
            <CardFooter>
              <Button variant="outline" size="sm">
                {t('card.action')}
              </Button>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>{t('card.example3.title')}</CardTitle>
              <CardDescription>{t('card.example3.description')}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{t('card.example3.content')}</p>
            </CardContent>
            <CardFooter>
              <Button variant="outline" size="sm">
                {t('card.action')}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </section>
    </div>
  );
}
