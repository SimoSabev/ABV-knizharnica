import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Users, Award, Clock, Target, Heart } from "lucide-react";

export default function AboutPage() {
  const milestones = [
    { year: "1975", title: "Основаване", description: "Основана е Техническа книжарница АБВ във Варна" },
    { year: "1991", title: "Разширяване", description: "Отваряне на втори магазин в града" },
    { year: "2000", title: "Ново лого", description: "Въвеждане на новото лого и обновяване на магазините" },
    { year: "2010", title: "4 магазина", description: "Разширяване до 4 локации във Варна" },
    { year: "2026", title: "Онлайн магазин", description: "Стартиране на модерен онлайн магазин с CRM система" },
  ];

  const values = [
    {
      icon: BookOpen,
      title: "Качество",
      description: "Предлагаме само проверени и качествени издания от водещи издателства",
      color: "bg-[#0047AB]",
    },
    {
      icon: Users,
      title: "Експертност",
      description: "Нашият екип от 50+ години помага на клиенти да намерят правилните книги",
      color: "bg-[#FFA500]",
    },
    {
      icon: Heart,
      title: "Грижа",
      description: "Всяка поръчка е важна за нас и я обработваме с внимание и професионализъм",
      color: "bg-[#0047AB]",
    },
    {
      icon: Target,
      title: "Точност",
      description: "Бърза доставка и точна информация за наличности в реално време",
      color: "bg-[#FFA500]",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-[#F8FAFC]">
        {/* Hero */}
        <section className="bg-gradient-to-br from-[#0047AB] via-[#003380] to-[#0047AB] py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
            <Badge className="bg-[#FFA500] text-black mb-4">50+ ГОДИНИ ИСТОРИЯ</Badge>
            <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6">
              За АБВ Техническа книжарница
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              От 1975 година сме вашият доверен партньор в света на техническата литература, 
              учебниците и професионалните издания.
            </p>
          </div>
        </section>

        {/* Stats */}
        <section className="py-12 -mt-8">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-2xl shadow-xl p-8 grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-[#0047AB]">50+</div>
                <div className="text-muted-foreground">години опит</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-[#FFA500]">4</div>
                <div className="text-muted-foreground">магазина</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-[#0047AB]">10,000+</div>
                <div className="text-muted-foreground">заглавия</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-[#FFA500]">100,000+</div>
                <div className="text-muted-foreground">доволни клиенти</div>
              </div>
            </div>
          </div>
        </section>

        {/* Story */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-heading text-3xl font-bold text-[#0047AB] mb-6">
                  Нашата история
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    През 1949 г. е създадена ДФ Книгоразпространение и до 1991 г. е единствения разпространител 
                    на територията на Варна на книги и книжарски стоки с мрежа на дребно.
                  </p>
                  <p>
                    През 2000 г. книжарниците приемат новото лого <strong className="text-[#0047AB]">АБВ маркет</strong> от 
                    верига книжарници АБВ. АБВ Маркет променя представите на клиентите за модерна книжарница 
                    и налага висок стандарт на обслужване в търговските обекти.
                  </p>
                  <p>
                    Книжарниците от веригата <strong className="text-[#FFA500]">АБВ маркет</strong> предлагат широк асортимент 
                    от ученически пособия, книги, учебници, образователни игри, канцеларски материали, 
                    офис консумативи и играчки.
                  </p>
                  <p>
                    Благодарение на дългогодишния опит в търговията с книги, офис консумативи и канцеларски 
                    материали и играчки, името на <strong className="text-[#0047AB]">АБВ Маркет</strong> е синоним за коректен и точен 
                    партньор сред производители, вносители и търговци на едро.
                  </p>
                </div>
              </div>
              <div className="bg-gradient-to-br from-[#E8F0FE] to-[#D4E4F7] rounded-2xl p-8 h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 bg-[#0047AB] rounded-full flex items-center justify-center mx-auto mb-6">
                    <BookOpen className="h-16 w-16 text-white" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-[#0047AB] mb-2">АБВ Техническа книжарница</h3>
                  <p className="text-muted-foreground">Основана 1975 г.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-3xl font-bold text-[#0047AB] mb-12 text-center">
              Нашата еволюция
            </h2>
            <div className="max-w-4xl mx-auto">
              {milestones.map((milestone, index) => (
                <div key={index} className="flex gap-6 mb-8 last:mb-0">
                  <div className="flex-shrink-0 w-24 text-right">
                    <span className="text-2xl font-bold text-[#FFA500]">{milestone.year}</span>
                  </div>
                  <div className="flex-shrink-0 relative">
                    <div className="w-4 h-4 bg-[#0047AB] rounded-full mt-2" />
                    {index < milestones.length - 1 && (
                      <div className="absolute top-6 left-1.5 w-0.5 h-16 bg-[#E8F0FE]" />
                    )}
                  </div>
                  <div className="pb-8">
                    <h3 className="font-bold text-lg text-[#0047AB]">{milestone.title}</h3>
                    <p className="text-muted-foreground">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-3xl font-bold text-[#0047AB] mb-12 text-center">
              Нашите ценности
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all text-center group">
                  <div className={`w-16 h-16 ${value.color} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                    <value.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-bold text-xl text-[#0047AB] mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="py-16 bg-gradient-to-br from-[#FFA500] to-[#FFD700]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-black">
            <h2 className="font-heading text-3xl font-bold mb-6">Нашата мисия</h2>
            <p className="text-xl max-w-3xl mx-auto mb-8">
              Да бъдем първият избор на всеки, който търси качествена техническа литература, 
              учебници и професионални издания във Варна и цяла България.
            </p>
            <div className="flex justify-center gap-4">
              <div className="bg-white/90 backdrop-blur px-6 py-3 rounded-xl">
                <span className="font-bold text-[#0047AB]">✓ Качество</span>
              </div>
              <div className="bg-white/90 backdrop-blur px-6 py-3 rounded-xl">
                <span className="font-bold text-[#0047AB]">✓ Достъпност</span>
              </div>
              <div className="bg-white/90 backdrop-blur px-6 py-3 rounded-xl">
                <span className="font-bold text-[#0047AB]">✓ Инoвации</span>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
