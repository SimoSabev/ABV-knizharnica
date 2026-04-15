"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Search, ShoppingCart, User, Menu, BookOpen, MapPin, Phone, 
  ChevronDown, Heart, LogOut, Settings, Package, BookMarked,
  Store, Info, Mail, Truck
} from "lucide-react";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

export default function Header() {
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Bar - ABV Blue with Yellow accent */}
      <div className="bg-[#0047AB] text-white py-2 text-sm relative overflow-hidden">
        {/* Yellow decorative element */}
        <div className="absolute right-0 top-0 w-64 h-full bg-gradient-to-l from-[#FFD700]/20 to-transparent" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between relative z-10">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Phone className="h-3 w-3 text-[#FFD700]" />
              0888 146 896
            </span>
            <span className="hidden sm:inline text-white/60">|</span>
            <span className="hidden sm:inline">
              <span className="text-[#FFD700] font-semibold">★</span> Безплатна доставка над 50 лв
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/stores" className="hover:text-[#FFD700] transition-colors flex items-center gap-1">
              <Store className="h-3 w-3 text-[#FFD700]" />
              <span className="hidden sm:inline">4 магазина във Варна</span>
            </Link>
          </div>
        </div>
      </div>
      
      {/* Yellow Accent Bar */}
      <div className="h-1 bg-gradient-to-r from-[#0047AB] via-[#FFD700] to-[#FFA500]" />

      {/* Main Header */}
      <div className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 gap-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 flex-shrink-0 group">
              <div className="bg-gradient-to-br from-[#0047AB] to-[#003380] text-white p-2.5 rounded-lg shadow-lg group-hover:shadow-[#FFD700]/50 transition-shadow border-2 border-transparent group-hover:border-[#FFD700]">
                <BookOpen className="h-7 w-7" />
              </div>
              <div>
                <h1 className="font-heading text-2xl font-bold bg-gradient-to-r from-[#0047AB] to-[#003380] bg-clip-text text-transparent leading-none">АБВ</h1>
                <p className="text-xs text-[#FFA500] font-bold tracking-wide">ТЕХНИЧЕСКА КНИЖАРНИЦА</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              <NavDropdown 
                title="Категории" 
                items={categoryItems}
              />
              <Link 
                href="/promotions" 
                className="px-4 py-2 text-sm font-medium text-foreground hover:text-[#0047AB] hover:bg-[#E8F0FE] rounded-md transition-colors"
              >
                Промоции
              </Link>
              <Link 
                href="/stores" 
                className="px-4 py-2 text-sm font-medium text-foreground hover:text-[#0047AB] hover:bg-[#E8F0FE] rounded-md transition-colors"
              >
                Магазини
              </Link>
              <Link 
                href="/about" 
                className="px-4 py-2 text-sm font-medium text-foreground hover:text-[#0047AB] hover:bg-[#E8F0FE] rounded-md transition-colors"
              >
                За нас
              </Link>
              <Link 
                href="/contact" 
                className="px-4 py-2 text-sm font-medium text-foreground hover:text-[#0047AB] hover:bg-[#E8F0FE] rounded-md transition-colors"
              >
                Контакти
              </Link>
            </nav>

            {/* Search Bar */}
            <div className="flex-1 max-w-lg hidden md:block">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Търсене по заглавие, автор, ISBN..."
                  className="pl-10 w-full border-[#0047AB]/20 focus:border-[#0047AB] focus:ring-[#0047AB]"
                />
                <Button 
                  size="sm" 
                  className="absolute right-1 top-1/2 -translate-y-1/2 bg-[#0047AB] hover:bg-[#003380] text-white font-semibold h-7"
                >
                  Търси
                </Button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="relative hidden sm:flex">
                <Heart className="h-5 w-5 text-[#0047AB]" />
              </Button>
              
              <DropdownMenu>
                <DropdownMenuTrigger>
                  <Button variant="ghost" size="icon" className="hidden sm:flex">
                    <User className="h-5 w-5 text-[#0047AB]" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem>
                    <Link href="/account" className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      Моят профил
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="/account/orders" className="flex items-center gap-2">
                      <Package className="h-4 w-4" />
                      Моите поръчки
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="/account/wishlist" className="flex items-center gap-2">
                      <Heart className="h-4 w-4" />
                      Любими
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="/account/settings" className="flex items-center gap-2">
                      <Settings className="h-4 w-4" />
                      Настройки
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-red-600">
                    <LogOut className="h-4 w-4 mr-2" />
                    Изход
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Link href="/cart">
                <Button variant="ghost" size="icon" className="relative group">
                  <ShoppingCart className="h-5 w-5 text-[#0047AB] group-hover:text-[#FFD700] transition-colors" />
                  {totalItems > 0 && (
                    <span className="absolute -top-1 -right-1 bg-[#FFD700] text-black text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-white animate-pulse">
                      {totalItems}
                    </span>
                  )}
                </Button>
              </Link>

              {/* Mobile Menu */}
              <Sheet>
                <SheetTrigger>
                  <Button variant="ghost" size="icon" className="lg:hidden">
                    <Menu className="h-5 w-5 text-[#0047AB]" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[320px] p-0">
                  {/* Header with Logo */}
                  <div className="bg-gradient-to-r from-[#0047AB] to-[#003380] p-6">
                    <Link href="/" className="flex items-center gap-3">
                      <div className="bg-white text-[#0047AB] p-2 rounded-lg shadow-lg">
                        <BookOpen className="h-6 w-6" />
                      </div>
                      <div>
                        <h1 className="font-heading text-xl font-bold text-white leading-none">АБВ</h1>
                        <p className="text-xs text-[#FFD700] font-bold tracking-wide">ТЕХНИЧЕСКА КНИЖАРНИЦА</p>
                      </div>
                    </Link>
                  </div>
                  
                  {/* Menu Content */}
                  <div className="flex flex-col gap-1 p-4">
                    <div className="text-xs font-semibold text-[#0047AB] uppercase tracking-wider mb-2 mt-2 px-2">Категории</div>
                    <Link 
                      href="/catalog" 
                      className="flex items-center gap-3 px-3 py-3 text-sm font-medium text-foreground hover:text-[#0047AB] hover:bg-[#E8F0FE] rounded-lg transition-colors"
                    >
                      <BookOpen className="h-4 w-4 text-[#0047AB]" />
                      Всички книги
                    </Link>
                    <Link 
                      href="/catalog?category=programming" 
                      className="flex items-center gap-3 px-3 py-2.5 text-sm text-muted-foreground hover:text-[#0047AB] hover:bg-[#E8F0FE] rounded-lg transition-colors pl-10"
                    >
                      Програмиране
                    </Link>
                    <Link 
                      href="/catalog?category=certifications" 
                      className="flex items-center gap-3 px-3 py-2.5 text-sm text-muted-foreground hover:text-[#0047AB] hover:bg-[#E8F0FE] rounded-lg transition-colors pl-10"
                    >
                      ИТ Сертификации
                    </Link>
                    <Link 
                      href="/catalog?category=textbooks" 
                      className="flex items-center gap-3 px-3 py-2.5 text-sm text-muted-foreground hover:text-[#0047AB] hover:bg-[#E8F0FE] rounded-lg transition-colors pl-10"
                    >
                      Учебници
                    </Link>

                    <div className="h-px bg-gray-200 my-3" />
                    
                    <div className="text-xs font-semibold text-[#0047AB] uppercase tracking-wider mb-2 px-2">Навигация</div>
                    <Link 
                      href="/promotions" 
                      className="flex items-center gap-3 px-3 py-3 text-sm font-medium text-foreground hover:text-[#0047AB] hover:bg-[#E8F0FE] rounded-lg transition-colors"
                    >
                      <span className="w-4 h-4 rounded-full bg-[#FFA500] flex items-center justify-center text-[8px] text-black font-bold">%</span>
                      Промоции
                    </Link>
                    <Link 
                      href="/stores" 
                      className="flex items-center gap-3 px-3 py-3 text-sm font-medium text-foreground hover:text-[#0047AB] hover:bg-[#E8F0FE] rounded-lg transition-colors"
                    >
                      <MapPin className="h-4 w-4 text-[#0047AB]" />
                      Магазини
                    </Link>
                    <Link 
                      href="/about" 
                      className="flex items-center gap-3 px-3 py-3 text-sm font-medium text-foreground hover:text-[#0047AB] hover:bg-[#E8F0FE] rounded-lg transition-colors"
                    >
                      <Info className="h-4 w-4 text-[#0047AB]" />
                      За нас
                    </Link>
                    <Link 
                      href="/contact" 
                      className="flex items-center gap-3 px-3 py-3 text-sm font-medium text-foreground hover:text-[#0047AB] hover:bg-[#E8F0FE] rounded-lg transition-colors"
                    >
                      <Mail className="h-4 w-4 text-[#0047AB]" />
                      Контакти
                    </Link>

                    <div className="h-px bg-gray-200 my-3" />
                    
                    <div className="text-xs font-semibold text-[#0047AB] uppercase tracking-wider mb-2 px-2">Профил</div>
                    <Link 
                      href="/account" 
                      className="flex items-center gap-3 px-3 py-3 text-sm font-medium text-foreground hover:text-[#0047AB] hover:bg-[#E8F0FE] rounded-lg transition-colors"
                    >
                      <User className="h-4 w-4 text-[#0047AB]" />
                      Моят профил
                    </Link>
                    <Link 
                      href="/account/orders" 
                      className="flex items-center gap-3 px-3 py-3 text-sm font-medium text-foreground hover:text-[#0047AB] hover:bg-[#E8F0FE] rounded-lg transition-colors"
                    >
                      <Package className="h-4 w-4 text-[#0047AB]" />
                      Моите поръчки
                    </Link>
                    <Link 
                      href="/cart" 
                      className="flex items-center gap-3 px-3 py-3 text-sm font-medium text-foreground hover:text-[#0047AB] hover:bg-[#E8F0FE] rounded-lg transition-colors"
                    >
                      <ShoppingCart className="h-4 w-4 text-[#0047AB]" />
                      Количка
                      {totalItems > 0 && (
                        <span className="ml-auto bg-[#FFA500] text-black text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                          {totalItems}
                        </span>
                      )}
                    </Link>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>

      {/* Category Bar with Yellow Accent */}
      <div className="bg-gradient-to-r from-[#E8F0FE] via-[#FFFBEB] to-[#E8F0FE] border-b-2 border-[#FFD700]/30 hidden lg:block">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6 py-2 text-sm">
            <Link href="/catalog?category=programming" className="text-[#0047AB] hover:text-[#003380] font-medium transition-colors hover:bg-[#FFD700]/20 px-2 py-1 rounded">
              Програмиране
            </Link>
            <Link href="/catalog?category=certifications" className="text-[#0047AB] hover:text-[#003380] font-medium transition-colors hover:bg-[#FFD700]/20 px-2 py-1 rounded">
              ИТ Сертификации
            </Link>
            <Link href="/catalog?category=textbooks" className="text-[#0047AB] hover:text-[#003380] font-medium transition-colors hover:bg-[#FFD700]/20 px-2 py-1 rounded">
              Учебници
            </Link>
            <Link href="/catalog?category=engineering" className="text-[#0047AB] hover:text-[#003380] font-medium transition-colors hover:bg-[#FFD700]/20 px-2 py-1 rounded">
              Инженерство
            </Link>
            <Link href="/catalog?category=electronics" className="text-[#0047AB] hover:text-[#003380] font-medium transition-colors hover:bg-[#FFD700]/20 px-2 py-1 rounded">
              Електроника
            </Link>
            <Link href="/catalog?category=business" className="text-[#0047AB] hover:text-[#003380] font-medium transition-colors hover:bg-[#FFD700]/20 px-2 py-1 rounded">
              Бизнес
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

function NavDropdown({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Button 
          variant="ghost" 
          className="flex items-center gap-1 text-sm font-medium text-foreground hover:text-[#0047AB] hover:bg-[#E8F0FE]"
        >
          {title}
          <ChevronDown className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-56">
        {items.map((item, index) => (
          <DropdownMenuItem key={index}>
            <Link href={item.href} className="cursor-pointer">
              {item.label}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

const categoryItems = [
  { label: "Всички категории", href: "/catalog" },
  { label: "Програмиране", href: "/catalog?category=programming" },
  { label: "ИТ Сертификации", href: "/catalog?category=certifications" },
  { label: "Учебници", href: "/catalog?category=textbooks" },
  { label: "Инженерство", href: "/catalog?category=engineering" },
  { label: "Електроника", href: "/catalog?category=electronics" },
  { label: "Бизнес", href: "/catalog?category=business" },
];
