'use client';

import { useState } from 'react';
import {
  Plus,
  Edit,
  Trash2,
  Upload,
  Video,
  Image as ImageIcon,
  Clock,
  Users,
  Leaf,
} from 'lucide-react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Button,
  Badge,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  Input,
  Label,
  Separator,
} from '@ascisindan/ui';
import { formatPrice } from '@ascisindan/utils';

// Mock menu data
const mockMenuItems = [
  {
    id: '1',
    name: 'Karnıyarık',
    nameTr: 'Karnıyarık',
    description: 'Patlıcan içi kıymalı geleneksel Türk yemeği. Pilav ile servis edilir.',
    price: 85,
    preparationTime: 45,
    servingSize: '2 kişilik',
    isVegetarian: false,
    isVegan: false,
    isGlutenFree: true,
    isAvailable: true,
    imageUrl: null,
    videoUrl: null,
  },
  {
    id: '2',
    name: 'Mantı',
    nameTr: 'Mantı',
    description: 'El açması mantı, sarımsaklı yoğurt ve tereyağlı sos ile.',
    price: 95,
    preparationTime: 60,
    servingSize: '1 kişilik',
    isVegetarian: false,
    isVegan: false,
    isGlutenFree: false,
    isAvailable: true,
    imageUrl: null,
    videoUrl: null,
  },
  {
    id: '3',
    name: 'İmam Bayıldı',
    nameTr: 'İmam Bayıldı',
    description: 'Zeytinyağlı patlıcan yemeği, soğan ve domates ile.',
    price: 65,
    preparationTime: 40,
    servingSize: '2 kişilik',
    isVegetarian: true,
    isVegan: true,
    isGlutenFree: true,
    isAvailable: true,
    imageUrl: null,
    videoUrl: null,
  },
  {
    id: '4',
    name: 'Mercimek Çorbası',
    nameTr: 'Mercimek Çorbası',
    description: 'Geleneksel kırmızı mercimek çorbası, limon ve kruton ile.',
    price: 35,
    preparationTime: 20,
    servingSize: '1 kişilik',
    isVegetarian: true,
    isVegan: true,
    isGlutenFree: false,
    isAvailable: false,
    imageUrl: null,
    videoUrl: null,
  },
];

export default function MenuPage() {
  const [menuItems, setMenuItems] = useState(mockMenuItems);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [editingItem, setEditingItem] = useState<(typeof mockMenuItems)[0] | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    preparationTime: '',
    servingSize: '',
    isVegetarian: false,
    isVegan: false,
    isGlutenFree: false,
  });

  const handleToggleAvailability = (id: string) => {
    setMenuItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, isAvailable: !item.isAvailable } : item
      )
    );
  };

  const handleDelete = (id: string) => {
    if (confirm('Bu yemeği silmek istediğinizden emin misiniz?')) {
      setMenuItems((items) => items.filter((item) => item.id !== id));
    }
  };

  const handleSave = () => {
    // TODO: Save logic
    setShowAddDialog(false);
    setEditingItem(null);
  };

  const openEditDialog = (item: typeof mockMenuItems[0]) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      description: item.description,
      price: item.price.toString(),
      preparationTime: item.preparationTime.toString(),
      servingSize: item.servingSize,
      isVegetarian: item.isVegetarian,
      isVegan: item.isVegan,
      isGlutenFree: item.isGlutenFree,
    });
    setShowAddDialog(true);
  };

  const openAddDialog = () => {
    setEditingItem(null);
    setFormData({
      name: '',
      description: '',
      price: '',
      preparationTime: '',
      servingSize: '',
      isVegetarian: false,
      isVegan: false,
      isGlutenFree: false,
    });
    setShowAddDialog(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Menü</h1>
          <p className="text-muted-foreground">Yemeklerinizi yönetin</p>
        </div>
        <Button onClick={openAddDialog}>
          <Plus className="h-4 w-4 mr-2" />
          Yeni Yemek Ekle
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {menuItems.map((item) => (
          <Card key={item.id} className={!item.isAvailable ? 'opacity-60' : ''}>
            <CardContent className="p-0">
              <div className="flex">
                {/* Image/Video placeholder */}
                <div className="w-32 h-32 bg-muted shrink-0 flex items-center justify-center relative">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <ImageIcon className="h-8 w-8 text-muted-foreground" />
                  )}
                  {item.videoUrl && (
                    <div className="absolute bottom-1 right-1 bg-black/70 rounded p-1">
                      <Video className="h-3 w-3 text-white" />
                    </div>
                  )}
                </div>

                <div className="flex-1 p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="text-lg font-bold text-primary">
                        {formatPrice(item.price, 'TRY')}
                      </p>
                    </div>
                    <Badge variant={item.isAvailable ? 'success' : 'secondary'}>
                      {item.isAvailable ? 'Aktif' : 'Pasif'}
                    </Badge>
                  </div>

                  <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-3">
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Clock className="h-3 w-3 mr-1" />
                      {item.preparationTime} dk
                    </div>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Users className="h-3 w-3 mr-1" />
                      {item.servingSize}
                    </div>
                    {item.isVegetarian && (
                      <Badge variant="success" className="text-xs py-0">
                        <Leaf className="h-3 w-3 mr-1" />
                        Vejetaryen
                      </Badge>
                    )}
                    {item.isVegan && (
                      <Badge variant="success" className="text-xs py-0">
                        Vegan
                      </Badge>
                    )}
                    {item.isGlutenFree && (
                      <Badge variant="outline" className="text-xs py-0">
                        Glutensiz
                      </Badge>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => openEditDialog(item)}
                    >
                      <Edit className="h-4 w-4 mr-1" />
                      Düzenle
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleToggleAvailability(item.id)}
                    >
                      {item.isAvailable ? 'Pasife Al' : 'Aktif Et'}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-destructive hover:text-destructive"
                      onClick={() => handleDelete(item.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Add/Edit Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingItem ? 'Yemeği Düzenle' : 'Yeni Yemek Ekle'}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Yemek Adı</Label>
              <Input
                value={formData.name}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, name: e.target.value }))
                }
                placeholder="Örn: Karnıyarık"
              />
            </div>

            <div className="space-y-2">
              <Label>Açıklama</Label>
              <textarea
                className="w-full min-h-[80px] p-3 rounded-lg border border-input bg-background text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                value={formData.description}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, description: e.target.value }))
                }
                placeholder="Yemeğinizi tanımlayın..."
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Fiyat (₺)</Label>
                <Input
                  type="number"
                  value={formData.price}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, price: e.target.value }))
                  }
                  placeholder="85"
                />
              </div>
              <div className="space-y-2">
                <Label>Hazırlık Süresi (dk)</Label>
                <Input
                  type="number"
                  value={formData.preparationTime}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      preparationTime: e.target.value,
                    }))
                  }
                  placeholder="45"
                />
              </div>
              <div className="space-y-2">
                <Label>Porsiyon</Label>
                <Input
                  value={formData.servingSize}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, servingSize: e.target.value }))
                  }
                  placeholder="2 kişilik"
                />
              </div>
            </div>

            <Separator />

            <div className="space-y-2">
              <Label>Fotoğraf</Label>
              <div className="border-2 border-dashed rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground">
                  Yemek fotoğrafı yükleyin
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Video (İsteğe Bağlı)</Label>
              <div className="border-2 border-dashed rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                <Video className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground">
                  Yemek yapım videosu yükleyin
                </p>
              </div>
            </div>

            <Separator />

            <div className="space-y-2">
              <Label>Özellikler</Label>
              <div className="flex flex-wrap gap-4">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.isVegetarian}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        isVegetarian: e.target.checked,
                      }))
                    }
                    className="rounded"
                  />
                  Vejetaryen
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.isVegan}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, isVegan: e.target.checked }))
                    }
                    className="rounded"
                  />
                  Vegan
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.isGlutenFree}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        isGlutenFree: e.target.checked,
                      }))
                    }
                    className="rounded"
                  />
                  Glutensiz
                </label>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddDialog(false)}>
              İptal
            </Button>
            <Button onClick={handleSave}>Kaydet</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
