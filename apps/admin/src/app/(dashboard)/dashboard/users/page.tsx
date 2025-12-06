'use client';

import { useState } from 'react';
import {
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  Ban,
  CheckCircle,
  Mail,
  Phone,
} from 'lucide-react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Button,
  Input,
  Badge,
  Avatar,
  AvatarFallback,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@ascisindan/ui';
import { formatDateTime } from '@ascisindan/utils';

// Mock users data
const mockUsers = [
  {
    id: '1',
    firstName: 'Mehmet',
    lastName: 'Kaya',
    email: 'mehmet@email.com',
    phone: '0532 XXX XX XX',
    status: 'ACTIVE',
    totalOrders: 24,
    totalSpent: 4250,
    createdAt: '2023-08-15T10:00:00Z',
  },
  {
    id: '2',
    firstName: 'Zeynep',
    lastName: 'Arslan',
    email: 'zeynep@email.com',
    phone: '0535 XXX XX XX',
    status: 'ACTIVE',
    totalOrders: 18,
    totalSpent: 3120,
    createdAt: '2023-09-20T14:30:00Z',
  },
  {
    id: '3',
    firstName: 'Ali',
    lastName: 'Bulut',
    email: 'ali@email.com',
    phone: '0544 XXX XX XX',
    status: 'BLOCKED',
    totalOrders: 5,
    totalSpent: 890,
    createdAt: '2024-01-05T09:15:00Z',
  },
  {
    id: '4',
    firstName: 'Selin',
    lastName: 'Tekin',
    email: 'selin@email.com',
    phone: '0542 XXX XX XX',
    status: 'ACTIVE',
    totalOrders: 31,
    totalSpent: 5680,
    createdAt: '2023-06-10T16:45:00Z',
  },
  {
    id: '5',
    firstName: 'Emre',
    lastName: 'Yıldız',
    email: 'emre@email.com',
    phone: '0555 XXX XX XX',
    status: 'PENDING',
    totalOrders: 0,
    totalSpent: 0,
    createdAt: '2024-01-20T11:00:00Z',
  },
];

const statusConfig: Record<
  string,
  { label: string; variant: 'default' | 'success' | 'destructive' | 'warning' }
> = {
  ACTIVE: { label: 'Aktif', variant: 'success' },
  BLOCKED: { label: 'Engelli', variant: 'destructive' },
  PENDING: { label: 'Onay Bekliyor', variant: 'warning' },
  SUSPENDED: { label: 'Askıda', variant: 'warning' },
};

export default function UsersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredUsers = mockUsers.filter((user) => {
    const matchesSearch =
      user.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleBlock = (userId: string) => {
    console.log('Block user:', userId);
  };

  const handleActivate = (userId: string) => {
    console.log('Activate user:', userId);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Müşteriler</h1>
        <p className="text-muted-foreground">Tüm müşterileri yönetin</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Input
            placeholder="İsim veya e-posta ile ara..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            icon={<Search className="h-4 w-4" />}
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Durum" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tüm Durumlar</SelectItem>
            <SelectItem value="ACTIVE">Aktif</SelectItem>
            <SelectItem value="BLOCKED">Engelli</SelectItem>
            <SelectItem value="PENDING">Onay Bekliyor</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-2xl font-bold">{mockUsers.length}</p>
            <p className="text-sm text-muted-foreground">Toplam Müşteri</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-green-600">
              {mockUsers.filter((u) => u.status === 'ACTIVE').length}
            </p>
            <p className="text-sm text-muted-foreground">Aktif</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-red-600">
              {mockUsers.filter((u) => u.status === 'BLOCKED').length}
            </p>
            <p className="text-sm text-muted-foreground">Engelli</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-yellow-600">
              {mockUsers.filter((u) => u.status === 'PENDING').length}
            </p>
            <p className="text-sm text-muted-foreground">Bekleyen</p>
          </CardContent>
        </Card>
      </div>

      {/* Users Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="text-left p-4 font-medium">Müşteri</th>
                  <th className="text-left p-4 font-medium">İletişim</th>
                  <th className="text-left p-4 font-medium">Durum</th>
                  <th className="text-left p-4 font-medium">Siparişler</th>
                  <th className="text-left p-4 font-medium">Harcama</th>
                  <th className="text-left p-4 font-medium">Kayıt Tarihi</th>
                  <th className="text-right p-4 font-medium">İşlemler</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="border-b hover:bg-muted/30">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback className="bg-primary/10 text-primary">
                            {user.firstName.charAt(0)}
                            {user.lastName.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">
                            {user.firstName} {user.lastName}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="space-y-1">
                        <p className="text-sm flex items-center gap-1">
                          <Mail className="h-3 w-3" />
                          {user.email}
                        </p>
                        <p className="text-sm text-muted-foreground flex items-center gap-1">
                          <Phone className="h-3 w-3" />
                          {user.phone}
                        </p>
                      </div>
                    </td>
                    <td className="p-4">
                      <Badge variant={statusConfig[user.status]?.variant}>
                        {statusConfig[user.status]?.label}
                      </Badge>
                    </td>
                    <td className="p-4">{user.totalOrders}</td>
                    <td className="p-4">₺{user.totalSpent.toLocaleString()}</td>
                    <td className="p-4 text-sm text-muted-foreground">
                      {formatDateTime(user.createdAt, 'tr')}
                    </td>
                    <td className="p-4 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Eye className="h-4 w-4 mr-2" />
                            Detayları Gör
                          </DropdownMenuItem>
                          {user.status === 'ACTIVE' ? (
                            <DropdownMenuItem
                              className="text-destructive"
                              onClick={() => handleBlock(user.id)}
                            >
                              <Ban className="h-4 w-4 mr-2" />
                              Engelle
                            </DropdownMenuItem>
                          ) : (
                            <DropdownMenuItem
                              className="text-green-600"
                              onClick={() => handleActivate(user.id)}
                            >
                              <CheckCircle className="h-4 w-4 mr-2" />
                              Aktif Et
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
