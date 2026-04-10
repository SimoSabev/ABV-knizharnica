"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  LayoutDashboard, ShoppingBag, Users, BookOpen, 
  Settings, LogOut, Package, TrendingUp, DollarSign,
  ShoppingCart, ArrowUp, ArrowDown, Menu, X
} from "lucide-react";

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const stats = [
    { title: "Приходи днес", value: "2,450 лв", change: "+12%", icon: DollarSign, positive: true },
    { title: "Поръчки", value: "24", change: "+5", icon: ShoppingCart, positive: true },
    { title: "Нови клиенти", value: "8", change: "+3", icon: Users, positive: true },
    { title: "Продадени книги", value: "156", change: "-2%", icon: BookOpen, positive: false },
  ];

  const recentOrders = [
    { id: "#12345", customer: "Иван Петров", total: "186.98 лв", status: "Доставена", date: "15.03.2026" },
    { id: "#12344", customer: "Мария Иванова", total: "89.99 лв", status: "В обработка", date: "15.03.2026" },
    { id: "#12343", customer: "Георги Димитров", total: "245.50 лв", status: "Изпратена", date: "14.03.2026" },
    { id: "#12342", customer: "Анна Стоянова", total: "67.99 лв", status: "Доставена", date: "14.03.2026" },
    { id: "#12341", customer: "Петър Николов", total: "134.00 лв", status: "В обработка", date: "13.03.2026" },
  ];

  const lowStock = [
    { title: "JavaScript: The Definitive Guide", stock: 3, location: "Главен магазин" },
    { title: "CCNA 200-301 Official Cert Guide", stock: 2, location: "Главен магазин" },
    { title: "Python Crash Course", stock: 5, location: "Мичурин" },
  ];

  return (
    <div className="flex h-screen bg-[#F8FAFC]">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-[#0047AB] text-white transition-all duration-300 flex flex-col`}>
        <div className="p-4 flex items-center justify-between">
          {sidebarOpen && (
            <div className="flex items-center gap-2">
              <BookOpen className="h-8 w-8" />
              <span className="font-bold text-xl">АБВ Админ</span>
            </div>
          )}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-1 hover:bg-white/10 rounded">
            {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <Link href="/admin" className="flex items-center gap-3 p-3 rounded-lg bg-white/20">
            <LayoutDashboard className="h-5 w-5" />
            {sidebarOpen && <span>Табло</span>}
          </Link>
          <Link href="/admin/orders" className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/10">
            <ShoppingBag className="h-5 w-5" />
            {sidebarOpen && <span>Поръчки</span>}
          </Link>
          <Link href="/admin/customers" className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/10">
            <Users className="h-5 w-5" />
            {sidebarOpen && <span>Клиенти</span>}
          </Link>
          <Link href="/admin/products" className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/10">
            <BookOpen className="h-5 w-5" />
            {sidebarOpen && <span>Продукти</span>}
          </Link>
          <Link href="/admin/inventory" className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/10">
            <Package className="h-5 w-5" />
            {sidebarOpen && <span>Наличности</span>}
          </Link>
          <Link href="/admin/settings" className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/10">
            <Settings className="h-5 w-5" />
            {sidebarOpen && <span>Настройки</span>}
          </Link>
        </nav>

        <div className="p-4">
          <button className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 w-full">
            <LogOut className="h-5 w-5" />
            {sidebarOpen && <span>Изход</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {/* Header */}
        <header className="bg-white shadow-sm p-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-[#0047AB]">Табло за управление</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">Здравей, Админ</span>
            <div className="w-10 h-10 bg-[#0047AB] rounded-full flex items-center justify-center text-white font-bold">
              А
            </div>
          </div>
        </header>

        <div className="p-6 space-y-6">
          {/* Stats */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card key={index}>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </CardTitle>
                  <stat.icon className="h-4 w-4 text-[#0047AB]" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className={`flex items-center text-xs ${stat.positive ? 'text-green-600' : 'text-red-600'}`}>
                    {stat.positive ? <ArrowUp className="h-3 w-3 mr-1" /> : <ArrowDown className="h-3 w-3 mr-1" />}
                    {stat.change} от вчера
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Charts Row */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Recent Orders */}
            <Card>
              <CardHeader>
                <CardTitle className="text-[#0047AB]">Последни поръчки</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-3 bg-[#F8FAFC] rounded-lg">
                      <div>
                        <p className="font-medium">{order.id}</p>
                        <p className="text-sm text-muted-foreground">{order.customer}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-[#0047AB]">{order.total}</p>
                        <Badge variant={order.status === "Доставена" ? "default" : "secondary"}>
                          {order.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Low Stock Alert */}
            <Card>
              <CardHeader>
                <CardTitle className="text-[#0047AB]">Ниски наличности</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {lowStock.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-red-50 border border-red-100 rounded-lg">
                      <div>
                        <p className="font-medium">{item.title}</p>
                        <p className="text-sm text-muted-foreground">{item.location}</p>
                      </div>
                      <Badge variant="destructive">{item.stock} бр.</Badge>
                    </div>
                  ))}
                </div>
                <Button className="w-full mt-4 bg-[#0047AB]">
                  Управление на наличности
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-gradient-to-br from-[#0047AB] to-[#003380] text-white">
              <CardContent className="p-6">
                <ShoppingBag className="h-8 w-8 mb-4" />
                <h3 className="font-bold text-lg mb-2">Нова поръчка</h3>
                <p className="text-white/80 mb-4">Създайте нова поръчка за клиент</p>
                <Button variant="secondary" className="w-full">Създай</Button>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-[#FFA500] to-[#FF8C00] text-black">
              <CardContent className="p-6">
                <BookOpen className="h-8 w-8 mb-4" />
                <h3 className="font-bold text-lg mb-2">Добави книга</h3>
                <p className="text-black/70 mb-4">Добавете нова книга в каталога</p>
                <Button variant="secondary" className="w-full bg-white">Добави</Button>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
              <CardContent className="p-6">
                <TrendingUp className="h-8 w-8 mb-4" />
                <h3 className="font-bold text-lg mb-2">Отчети</h3>
                <p className="text-white/80 mb-4">Вижте детайлни отчети и анализи</p>
                <Button variant="secondary" className="w-full">Преглед</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
