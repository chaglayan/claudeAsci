'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Mail,
  Lock,
  User,
  Phone,
  Eye,
  EyeOff,
  ChefHat,
  Truck,
  Users,
  ArrowRight,
  ArrowLeft,
  Upload,
  FileText,
  Building,
} from 'lucide-react';
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  Input,
  Label,
  Separator,
} from '@ascisindan/ui';

type MerchantRole = 'COOK' | 'COURIER' | 'COOK_AND_COURIER';
type Step = 'role' | 'info' | 'documents' | 'tax' | 'profile';

const roleOptions = [
  {
    value: 'COOK' as const,
    label: 'Aşçı',
    description: 'Ev yapımı yemekler hazırlayıp satmak istiyorum',
    icon: ChefHat,
  },
  {
    value: 'COURIER' as const,
    label: 'Kurye',
    description: 'Yemek teslimatı yapmak istiyorum',
    icon: Truck,
  },
  {
    value: 'COOK_AND_COURIER' as const,
    label: 'İkisi de',
    description: 'Hem yemek hazırlayıp hem teslimat yapmak istiyorum',
    icon: Users,
  },
];

export default function KayitPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>('role');
  const [selectedRole, setSelectedRole] = useState<MerchantRole | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Form data
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    phone: '',
    address: '',
    // Documents
    drivingLicense: null as File | null,
    certificates: [] as File[],
    // Tax info
    companyName: '',
    taxOffice: '',
    taxNumber: '',
    // Profile
    biography: '',
    profilePicture: null as File | null,
  });

  const updateForm = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    try {
      console.log('Kayıt:', { role: selectedRole, ...formData });
      await new Promise((resolve) => setTimeout(resolve, 1500));
      router.push('/panel');
    } finally {
      setIsLoading(false);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 'role':
        return (
          <div className="space-y-4">
            <p className="text-center text-muted-foreground">
              Nasıl bir satıcı olmak istiyorsunuz?
            </p>
            <div className="grid gap-4">
              {roleOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setSelectedRole(option.value)}
                  className={`p-6 rounded-xl border-2 text-left transition-all hover:border-primary/50 ${
                    selectedRole === option.value
                      ? 'border-primary bg-primary/5'
                      : 'border-border'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`p-3 rounded-lg ${
                        selectedRole === option.value
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted'
                      }`}
                    >
                      <option.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{option.label}</h3>
                      <p className="text-sm text-muted-foreground">
                        {option.description}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
            <Button
              className="w-full"
              disabled={!selectedRole}
              onClick={() => setStep('info')}
            >
              Devam Et
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        );

      case 'info':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">Ad</Label>
                <Input
                  id="firstName"
                  placeholder="Adınız"
                  icon={<User className="h-4 w-4" />}
                  value={formData.firstName}
                  onChange={(e) => updateForm('firstName', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Soyad</Label>
                <Input
                  id="lastName"
                  placeholder="Soyadınız"
                  value={formData.lastName}
                  onChange={(e) => updateForm('lastName', e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">E-posta</Label>
              <Input
                id="email"
                type="email"
                placeholder="ornek@email.com"
                icon={<Mail className="h-4 w-4" />}
                value={formData.email}
                onChange={(e) => updateForm('email', e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Telefon</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="05XX XXX XX XX"
                icon={<Phone className="h-4 w-4" />}
                value={formData.phone}
                onChange={(e) => updateForm('phone', e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">Adres</Label>
              <textarea
                id="address"
                className="w-full min-h-[80px] p-3 rounded-lg border border-input bg-background text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Tam adresiniz"
                value={formData.address}
                onChange={(e) => updateForm('address', e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Şifre</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  icon={<Lock className="h-4 w-4" />}
                  value={formData.password}
                  onChange={(e) => updateForm('password', e.target.value)}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Şifre Tekrar</Label>
              <Input
                id="confirmPassword"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                icon={<Lock className="h-4 w-4" />}
                value={formData.confirmPassword}
                onChange={(e) => updateForm('confirmPassword', e.target.value)}
              />
            </div>

            <div className="flex gap-4">
              <Button variant="outline" onClick={() => setStep('role')}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Geri
              </Button>
              <Button className="flex-1" onClick={() => setStep('documents')}>
                Devam Et
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        );

      case 'documents':
        return (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Aşağıdaki belgeler isteğe bağlıdır ancak onay sürecinizi hızlandırır.
            </p>

            {(selectedRole === 'COURIER' || selectedRole === 'COOK_AND_COURIER') && (
              <div className="space-y-2">
                <Label>Ehliyet</Label>
                <div className="border-2 border-dashed rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                  <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                  <p className="text-sm text-muted-foreground">
                    Ehliyet fotoğrafınızı yükleyin
                  </p>
                  <input type="file" className="hidden" accept="image/*" />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label>Sertifikalar / Diplomalar</Label>
              <div className="border-2 border-dashed rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                <FileText className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground">
                  Yemek yapımı, hijyen vb. sertifikalarınızı yükleyin
                </p>
                <input type="file" className="hidden" accept="image/*,application/pdf" multiple />
              </div>
            </div>

            <div className="flex gap-4">
              <Button variant="outline" onClick={() => setStep('info')}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Geri
              </Button>
              <Button className="flex-1" onClick={() => setStep('tax')}>
                Devam Et
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        );

      case 'tax':
        return (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Vergi levhanız varsa bilgilerinizi girin. Bu alan isteğe bağlıdır.
            </p>

            <div className="space-y-2">
              <Label htmlFor="companyName">Firma İsmi</Label>
              <Input
                id="companyName"
                placeholder="Firma isminiz"
                icon={<Building className="h-4 w-4" />}
                value={formData.companyName}
                onChange={(e) => updateForm('companyName', e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="taxOffice">Vergi Dairesi</Label>
              <Input
                id="taxOffice"
                placeholder="Vergi dairesi"
                value={formData.taxOffice}
                onChange={(e) => updateForm('taxOffice', e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="taxNumber">Vergi Numarası</Label>
              <Input
                id="taxNumber"
                placeholder="Vergi numaranız"
                value={formData.taxNumber}
                onChange={(e) => updateForm('taxNumber', e.target.value)}
              />
            </div>

            <div className="flex gap-4">
              <Button variant="outline" onClick={() => setStep('documents')}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Geri
              </Button>
              <Button className="flex-1" onClick={() => setStep('profile')}>
                Devam Et
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        );

      case 'profile':
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Profil Fotoğrafı</Label>
              <div className="border-2 border-dashed rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground">
                  Profil fotoğrafınızı yükleyin
                </p>
                <input type="file" className="hidden" accept="image/*" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="biography">
                Hakkınızda (10-2000 karakter)
              </Label>
              <textarea
                id="biography"
                className="w-full min-h-[150px] p-3 rounded-lg border border-input bg-background text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Kendinizi tanıtın... Yemek yapma tutkunuzu, deneyimlerinizi ve özel tariflerinizi anlatın."
                value={formData.biography}
                onChange={(e) => updateForm('biography', e.target.value)}
              />
              <p className="text-xs text-muted-foreground text-right">
                {formData.biography.length}/2000
              </p>
            </div>

            <p className="text-sm text-muted-foreground">
              Profil videolarınızı kayıt olduktan sonra yükleyebilirsiniz.
            </p>

            <div className="flex gap-4">
              <Button variant="outline" onClick={() => setStep('tax')}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Geri
              </Button>
              <Button
                className="flex-1"
                onClick={handleSubmit}
                loading={isLoading}
              >
                Kaydı Tamamla
              </Button>
            </div>
          </div>
        );
    }
  };

  const steps: { key: Step; label: string }[] = [
    { key: 'role', label: 'Rol' },
    { key: 'info', label: 'Bilgiler' },
    { key: 'documents', label: 'Belgeler' },
    { key: 'tax', label: 'Vergi' },
    { key: 'profile', label: 'Profil' },
  ];

  const currentStepIndex = steps.findIndex((s) => s.key === step);

  return (
    <Card>
      <CardHeader className="text-center">
        <CardTitle className="text-2xl">Satıcı Kaydı</CardTitle>
        <CardDescription>
          Aşçısından platformuna katılın
        </CardDescription>
      </CardHeader>
      <CardContent>
        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            {steps.map((s, index) => (
              <div
                key={s.key}
                className={`flex-1 text-center text-xs ${
                  index <= currentStepIndex
                    ? 'text-primary'
                    : 'text-muted-foreground'
                }`}
              >
                {s.label}
              </div>
            ))}
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-300"
              style={{
                width: `${((currentStepIndex + 1) / steps.length) * 100}%`,
              }}
            />
          </div>
        </div>

        {renderStep()}

        <Separator className="my-6" />

        <div className="text-center text-sm">
          <span className="text-muted-foreground">Zaten hesabınız var mı? </span>
          <Link href="/giris" className="text-primary hover:underline">
            Giriş Yap
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
