import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { CreditCard, Truck, MapPin, Check } from "lucide-react";
import Link from "next/link";

export default function CheckoutPage() {
  const cartItems = [
    { id: 1, title: "JavaScript: The Definitive Guide", price: 76.49, quantity: 1 },
    { id: 2, title: "CCNA 200-301 Official Cert Guide", price: 110.49, quantity: 1 },
  ];

  const subtotal = 186.98;
  const shipping = 0;
  const total = 186.98;

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-[#F8FAFC]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="font-heading text-3xl font-bold text-[#0047AB] mb-8">Поръчка</h1>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contact */}
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h2 className="font-semibold text-lg text-[#0047AB] mb-4">1. Контактна информация</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label>Име</Label>
                    <Input placeholder="Иван" />
                  </div>
                  <div>
                    <Label>Фамилия</Label>
                    <Input placeholder="Петров" />
                  </div>
                  <div>
                    <Label>Email</Label>
                    <Input type="email" placeholder="ivan@example.com" />
                  </div>
                  <div>
                    <Label>Телефон</Label>
                    <Input placeholder="0888 123 456" />
                  </div>
                </div>
              </div>

              {/* Shipping */}
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h2 className="font-semibold text-lg text-[#0047AB] mb-4">2. Адрес за доставка</h2>
                <div className="space-y-4">
                  <div>
                    <Label>Град</Label>
                    <Input placeholder="Варна" />
                  </div>
                  <div>
                    <Label>Адрес</Label>
                    <Input placeholder="ул. Примерна 123, ет. 2, ап. 5" />
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>Пощенски код</Label>
                      <Input placeholder="9000" />
                    </div>
                    <div>
                      <Label>Област</Label>
                      <Input placeholder="Варна" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Delivery Method */}
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h2 className="font-semibold text-lg text-[#0047AB] mb-4">3. Начин на доставка</h2>
                <RadioGroup defaultValue="econt" className="space-y-3">
                  <label className="flex items-center justify-between p-4 border rounded-lg cursor-pointer hover:border-[#0047AB]">
                    <div className="flex items-center gap-3">
                      <RadioGroupItem value="econt" />
                      <div>
                        <p className="font-medium">Econt</p>
                        <p className="text-sm text-muted-foreground">1-2 работни дни</p>
                      </div>
                    </div>
                    <span className="font-medium text-green-600">Безплатно</span>
                  </label>
                  <label className="flex items-center justify-between p-4 border rounded-lg cursor-pointer hover:border-[#0047AB]">
                    <div className="flex items-center gap-3">
                      <RadioGroupItem value="speedy" />
                      <div>
                        <p className="font-medium">Speedy</p>
                        <p className="text-sm text-muted-foreground">1-2 работни дни</p>
                      </div>
                    </div>
                    <span className="font-medium text-green-600">Безплатно</span>
                  </label>
                </RadioGroup>
              </div>

              {/* Payment */}
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h2 className="font-semibold text-lg text-[#0047AB] mb-4">4. Начин на плащане</h2>
                <RadioGroup defaultValue="cod" className="space-y-3">
                  <label className="flex items-center gap-3 p-4 border rounded-lg cursor-pointer hover:border-[#0047AB]">
                    <RadioGroupItem value="cod" />
                    <div>
                      <p className="font-medium">Наложен платеж</p>
                      <p className="text-sm text-muted-foreground">Плащане при получаване</p>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-4 border rounded-lg cursor-pointer hover:border-[#0047AB]">
                    <RadioGroupItem value="card" />
                    <div>
                      <p className="font-medium">Карта</p>
                      <p className="text-sm text-muted-foreground">ePay, BORICA</p>
                    </div>
                  </label>
                </RadioGroup>
              </div>

              <div className="flex items-center gap-2">
                <Checkbox id="terms" />
                <label htmlFor="terms" className="text-sm">
                  Съгласен съм с <Link href="/terms" className="text-[#0047AB] underline">общите условия</Link>
                </label>
              </div>

              <Button className="w-full bg-[#FFA500] hover:bg-[#FF8C00] text-black font-semibold h-12 text-lg">
                Завърши поръчката
              </Button>
            </div>

            {/* Order Summary */}
            <div className="bg-white rounded-xl p-6 shadow-sm h-fit">
              <h2 className="font-heading text-xl font-bold text-[#0047AB] mb-6">Вашата поръчка</h2>
              <div className="space-y-4 mb-6">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span>{item.title} x{item.quantity}</span>
                    <span className="font-medium">{item.price.toFixed(2)} лв</span>
                  </div>
                ))}
              </div>
              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Междинна сума</span>
                  <span>{subtotal.toFixed(2)} лв</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Доставка</span>
                  <span className="text-green-600">Безплатна</span>
                </div>
                <div className="border-t pt-3 mt-3">
                  <div className="flex justify-between font-bold text-xl">
                    <span>Общо</span>
                    <span className="text-[#0047AB]">{total.toFixed(2)} лв</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
