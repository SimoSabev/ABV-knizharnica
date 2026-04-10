import Link from "next/link";
import { BookOpen, MapPin, Phone, Mail, Facebook, Instagram, Clock, CreditCard, Truck, Shield } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0A1929] text-white mt-auto">
      {/* Top Features Bar */}
      <div className="border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex items-center gap-3">
              <div className="bg-[#0047AB] p-2 rounded-lg">
                <Truck className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-sm">Бърза доставка</p>
                <p className="text-xs text-white/60">1-3 работни дни</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-[#0047AB] p-2 rounded-lg">
                <Shield className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-sm">Гаранция</p>
                <p className="text-xs text-white/60">14 дни право на връщане</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-[#0047AB] p-2 rounded-lg">
                <CreditCard className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-sm">Сигурно плащане</p>
                <p className="text-xs text-white/60">ePay, BORICA, наложен</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-[#0047AB] p-2 rounded-lg">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-sm">50+ години</p>
                <p className="text-xs text-white/60">Опит от 1975</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-[#0047AB] text-white p-2 rounded-lg">
                <BookOpen className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-xl text-white">АБВ</h3>
                <p className="text-xs text-white/60 -mt-1">ТЕХНИЧЕСКА КНИЖАРНИЦА</p>
              </div>
            </div>
            <p className="text-sm text-white/70 mb-4">
              Техническа книжарница от 1975 г. Специализирана литература, учебници и професионални издания за всички.
            </p>
            <div className="flex gap-3">
              <a href="#" className="bg-white/10 hover:bg-[#0047AB] p-2 rounded-lg transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="bg-white/10 hover:bg-[#0047AB] p-2 rounded-lg transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold mb-4 text-[#FFA500]">Категории</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link href="/catalog?category=programming" className="hover:text-white transition-colors">Програмиране</Link></li>
              <li><Link href="/catalog?category=certifications" className="hover:text-white transition-colors">ИТ Сертификации</Link></li>
              <li><Link href="/catalog?category=textbooks" className="hover:text-white transition-colors">Учебници</Link></li>
              <li><Link href="/catalog?category=engineering" className="hover:text-white transition-colors">Инженерство</Link></li>
              <li><Link href="/catalog?category=electronics" className="hover:text-white transition-colors">Електроника</Link></li>
              <li><Link href="/catalog?category=business" className="hover:text-white transition-colors">Бизнес</Link></li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h4 className="font-semibold mb-4 text-[#FFA500]">Информация</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link href="/about" className="hover:text-white transition-colors">За нас</Link></li>
              <li><Link href="/stores" className="hover:text-white transition-colors">Нашите магазини</Link></li>
              <li><Link href="/delivery" className="hover:text-white transition-colors">Доставка и плащане</Link></li>
              <li><Link href="/returns" className="hover:text-white transition-colors">Връщане на стоки</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Общи условия</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">Политика за личните данни</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-[#FFA500]">Контакти</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-[#0047AB]" />
                <span>ул. "Сан Стефано" №12<br />9000 Варна, България</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#0047AB]" />
                <span>0888 146 896</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#0047AB]" />
                <span>info@abv-books.bg</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#0047AB]" />
                <span>Пон-Пет: 9:00-19:00<br />Съб: 10:00-16:00</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-white/60">
            &copy; 2026 АБВ Техническа книжарница. Всички права запазени.
          </p>
          <div className="flex items-center gap-4 text-sm text-white/60">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              Магазинът работи нормално
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
