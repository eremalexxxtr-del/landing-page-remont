'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { toast } from '@/hooks/use-toast'
import {
  Phone,
  Clock,
  Shield,
  Award,
  Wrench,
  CheckCircle2,
  Star,
  MessageCircle,
  Send,
  MapPin,
  Calendar,
  User,
  Settings,
  Zap,
  ArrowRight,
  ChevronRight,
  Loader2,
  X,
  WashingMachine,
  Refrigerator,
  Flame,
  UtensilsCrossed,
  Microwave
} from 'lucide-react'

// Contact information
const PHONE_NUMBER = "+380 (44) 123-45-67"
const PHONE_LINK = "tel:+380441234567"
const VIBER_LINK = "viber://chat?number=%2B380441234567"
const TELEGRAM_LINK = "https://t.me/remont_kyiv"

// Services data
const services = [
  {
    icon: WashingMachine,
    title: "Ремонт пральних машин",
    description: "Ремонт пральних машин усіх брендів: Bosch, LG, Samsung, Whirlpool, Indesit та інших",
    price: "від 400 грн"
  },
  {
    icon: Refrigerator,
    title: "Ремонт холодильників",
    description: "Усунення витоку фреону, заміна компресора, терморегулятора, усунення шуму",
    price: "від 500 грн"
  },
  {
    icon: Flame,
    title: "Ремонт бойлерів",
    description: "Заміна ТЕНа, термостата, магнієвого анода, очищення від накипу",
    price: "від 450 грн"
  },
  {
    icon: UtensilsCrossed,
    title: "Ремонт посудомийок",
    description: "Усунення протікань, заміна насоса, ремонт електроніки та механіки",
    price: "від 500 грн"
  },
  {
    icon: Microwave,
    title: "Ремонт духових шаф",
    description: "Заміна ТЕНа, термостата, вентилятора, ремонт системи управління",
    price: "від 450 грн"
  }
]

// Trust factors
const trustFactors = [
  {
    icon: Shield,
    title: "Без сюрпризів",
    description: "Озвучуємо точну ціну після діагностики до початку робіт. Ніяких прихованих платежів."
  },
  {
    icon: Award,
    title: "Офіційна гарантія",
    description: "Видаємо акт виконаних робіт та гарантію до 12 місяців на всі види ремонту."
  },
  {
    icon: User,
    title: "Кваліфікація",
    description: "Працюють лише профільні майстри з досвідом від 5 років у сфері ремонту побутової техніки."
  }
]

// Work steps
const workSteps = [
  {
    step: "01",
    title: "Заявка",
    description: "Ви залишаєте заявку на сайті або телефонуєте нам. Оператор фіксує вашу проблему та погоджує час візиту."
  },
  {
    step: "02",
    title: "Діагностика",
    description: "Майстер приїжджає у зручний для вас час та проводить безкоштовну діагностику техніки."
  },
  {
    step: "03",
    title: "Ремонт",
    description: "Ремонт на місці займає зазвичай 1-2 години. Використовуємо оригінальні запчастини."
  },
  {
    step: "04",
    title: "Гарантія",
    description: "Перевірка роботи техніки, оплата за результатом та видача гарантійного талона."
  }
]

// Reviews data
const reviews = [
  {
    name: "Олена К.",
    rating: 5,
    text: "Майстер приїхав через 40 хвилин після дзвінка! Пральну машину відремонтували за годину. Дуже задоволена сервісом та ціною. Рекомендую!",
    date: "15 березня 2024"
  },
  {
    name: "Андрій М.",
    rating: 5,
    text: "Холодильник перестав морозити в п'ятницю ввечері. Дякувати, що працюєте до пізнього! Майстер Дмитро швидко знайшов проблему та виправив. Гарантія 12 місяців.",
    date: "8 березня 2024"
  },
  {
    name: "Тетяна В.",
    rating: 5,
    text: "Вже вдруге користуюся послугами цього сервісу. Спочатку ремонтували бойлер, тепер посудомийку. Ціни адекватні, майстри професійні та охайні.",
    date: "2 березня 2024"
  },
  {
    name: "Сергій П.",
    rating: 5,
    text: "Викликав майстра для ремонту духової шафи. Приїхав вчасно, мав усі необхідні запчастини з собою. Роботу виконав якісно, дав гарантію.",
    date: "25 лютого 2024"
  }
]

// Districts
const districts = [
  "Шевченківський", "Солом'янський", "Святошинський", "Оболонський", "Подільський",
  "Печерський", "Дарницький", "Дніпровський", "Деснянський", "Голосіївський"
]

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    message: ''
  })
  const [showStickyCta, setShowStickyCta] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowStickyCta(window.scrollY > 300)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.name || !formData.phone) {
      toast({
        title: "Помилка",
        description: "Будь ласка, заповніть ім'я та телефон",
        variant: "destructive"
      })
      return
    }

    setIsLoading(true)

    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        toast({
          title: "Заявку відправлено!",
          description: "Ми передзвонимо вам протягом 2 хвилин"
        })
        setFormData({ name: '', phone: '', service: '', message: '' })
        setIsModalOpen(false)
        
        // Track conversion
        if (typeof window !== 'undefined' && (window as any).gtag) {
          (window as any).gtag('event', 'conversion', { 'send_to': 'AW-XXXXXXXXX/XXXXXXXXX' })
        }
      } else {
        throw new Error('Помилка відправки')
      }
    } catch {
      toast({
        title: "Помилка",
        description: "Не вдалося відправити заявку. Будь ласка, зателефонуйте нам.",
        variant: "destructive"
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handlePhoneClick = () => {
    // Track phone click
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'click_to_call', {
        'event_category': 'engagement',
        'event_label': 'phone_click'
      })
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header - Fixed for mobile */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-border shadow-sm">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Wrench className="w-5 h-5 text-primary" />
              </div>
              <div className="hidden sm:block">
                <span className="font-bold text-lg text-foreground">РемМайстер</span>
                <span className="text-xs text-muted-foreground block">Сервісний центр</span>
              </div>
            </div>
            
            <a 
              href={PHONE_LINK}
              onClick={handlePhoneClick}
              className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 rounded-full font-semibold phone-button"
            >
              <Phone className="w-4 h-4" />
              <span className="hidden sm:inline">{PHONE_NUMBER}</span>
              <span className="sm:hidden">Дзвонити</span>
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="hero-gradient py-12 md:py-20 lg:py-28">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6 animate-float">
                <Clock className="w-4 h-4" />
                <span>Працюємо щодня з 8:00 до 22:00</span>
              </div>

              {/* H1 Title */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                Терміновий ремонт побутової техніки в Києві з виїздом додому
              </h1>

              {/* Subtitle */}
              <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                Майстер буде у вас за <span className="text-primary font-semibold">45 хвилин</span>. Ремонтуємо за 1 візит — оригінальні запчастини вже із собою.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                  <DialogTrigger asChild>
                    <Button 
                      size="lg" 
                      className="w-full sm:w-auto text-lg px-8 py-6 phone-button animate-pulse-glow"
                    >
                      <Settings className="w-5 h-5 mr-2" />
                      Викликати майстра
                    </Button>
                  </DialogTrigger>
                </Dialog>
                
                <a 
                  href={PHONE_LINK}
                  onClick={handlePhoneClick}
                  className="w-full sm:w-auto"
                >
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="w-full text-lg px-8 py-6 border-2 border-primary text-primary hover:bg-primary/5"
                  >
                    <Phone className="w-5 h-5 mr-2" />
                    {PHONE_NUMBER}
                  </Button>
                </a>
              </div>

              {/* Trust Trigger */}
              <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-6 py-3 rounded-full border border-green-200">
                <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                <span className="font-medium">Безкоштовна діагностика у разі згоди на ремонт</span>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Section */}
        <section className="py-12 md:py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-6 md:gap-8">
              {trustFactors.map((factor, index) => (
                <div 
                  key={index} 
                  className="bg-card p-6 md:p-8 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <factor.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{factor.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{factor.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-10 md:mb-14">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
                Якщо техніка зламалася — ми допоможемо
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Ремонтуємо побутову техніку усіх відомих брендів. Майстри мають запчастини з собою для найпоширеніших поломок.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {services.map((service, index) => (
                <div 
                  key={index}
                  className="service-card bg-card p-6 rounded-2xl border border-border shadow-sm cursor-pointer group"
                  onClick={() => {
                    setFormData({ ...formData, service: service.title })
                    setIsModalOpen(true)
                  }}
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{service.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{service.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-primary font-semibold">{service.price}</span>
                    <span className="text-sm text-primary flex items-center gap-1 group-hover:gap-2 transition-all">
                      Дізнатися ціну <ChevronRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-12 md:py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-10 md:mb-14">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
                Як ми вирішуємо вашу проблему
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Від заявки до працюючої техніки — усього 4 простих кроки
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-4">
              {workSteps.map((step, index) => (
                <div key={index} className="relative">
                  {/* Connector line for desktop */}
                  {index < workSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-0.5 step-line" />
                  )}
                  
                  <div className="bg-card p-6 rounded-2xl border border-border shadow-sm h-full relative z-10">
                    <div className="text-4xl font-bold text-primary/20 mb-4">{step.step}</div>
                    <h3 className="text-xl font-bold text-foreground mb-3">{step.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick CTA */}
            <div className="mt-10 text-center">
              <Button 
                size="lg" 
                className="text-lg px-10 py-6 phone-button"
                onClick={() => setIsModalOpen(true)}
              >
                Залишити заявку <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-10 md:mb-14">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
                Що кажуть наші клієнти
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Реальні відгуки від людей, які вже скористалися нашими послугами
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {reviews.map((review, index) => (
                <div 
                  key={index}
                  className="review-card p-6 rounded-2xl border border-border shadow-sm"
                >
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">&ldquo;{review.text}&rdquo;</p>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-foreground">{review.name}</span>
                    <span className="text-xs text-muted-foreground">{review.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact/CTA Section */}
        <section className="py-12 md:py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6">
                Техніка зламалася? Не чекайте — дзвоніть зараз!
              </h2>
              <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                Майстер приїде до вас за 45 хвилин. Безкоштовна діагностика та гарантія до 12 місяців.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10">
                <a 
                  href={PHONE_LINK}
                  onClick={handlePhoneClick}
                  className="w-full sm:w-auto"
                >
                  <Button 
                    size="lg" 
                    variant="secondary" 
                    className="w-full text-lg px-10 py-6 bg-white text-primary hover:bg-white/90"
                  >
                    <Phone className="w-5 h-5 mr-2" />
                    {PHONE_NUMBER}
                  </Button>
                </a>
              </div>

              {/* Messenger buttons */}
              <div className="flex flex-wrap justify-center gap-4">
                <a 
                  href={VIBER_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-5 py-3 rounded-full transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span className="font-medium">Viber</span>
                </a>
                <a 
                  href={TELEGRAM_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-5 py-3 rounded-full transition-colors"
                >
                  <Send className="w-5 h-5" />
                  <span className="font-medium">Telegram</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-10 md:py-14 bg-card border-t border-border">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-8 md:gap-12">
              {/* Company Info */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Wrench className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <span className="font-bold text-lg text-foreground">РемМайстер</span>
                    <span className="text-xs text-muted-foreground block">Сервісний центр</span>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm mb-4">
                  Професійний ремонт побутової техніки в Києві з 2015 року. Понад 15 000 задоволених клієнтів.
                </p>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4 text-primary" />
                  <span>Працюємо щодня: 8:00 – 22:00</span>
                </div>
              </div>

              {/* Contact Info */}
              <div>
                <h4 className="font-bold text-foreground mb-4">Контакти</h4>
                <div className="space-y-3">
                  <a 
                    href={PHONE_LINK}
                    onClick={handlePhoneClick}
                    className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{PHONE_NUMBER}</span>
                  </a>
                  <a 
                    href={VIBER_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Viber</span>
                  </a>
                  <a 
                    href={TELEGRAM_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    <span>Telegram</span>
                  </a>
                </div>
              </div>

              {/* Service Area */}
              <div>
                <h4 className="font-bold text-foreground mb-4">Зона обслуговування</h4>
                <div className="flex items-start gap-2 mb-3">
                  <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground text-sm">Обслуговуємо всі райони Києва:</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {districts.map((district, index) => (
                    <span 
                      key={index}
                      className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded"
                    >
                      {district}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Copyright */}
            <div className="mt-10 pt-6 border-t border-border text-center text-sm text-muted-foreground">
              <p>© 2024 РемМайстер. Всі права захищено.</p>
            </div>
          </div>
        </footer>
      </main>

      {/* Sticky CTA for Mobile */}
      {showStickyCta && (
        <div className="sticky-cta md:hidden">
          <div className="flex gap-3">
            <a 
              href={PHONE_LINK}
              onClick={handlePhoneClick}
              className="flex-1"
            >
              <Button className="w-full phone-button" size="lg">
                <Phone className="w-4 h-4 mr-2" />
                Дзвонити
              </Button>
            </a>
            <Button 
              variant="outline"
              size="lg"
              onClick={() => setIsModalOpen(true)}
              className="flex-1 border-primary text-primary"
            >
              <Zap className="w-4 h-4 mr-2" />
              Заявка
            </Button>
          </div>
        </div>
      )}

      {/* Modal Form */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl">Викликати майстра</DialogTitle>
          </DialogHeader>
          
          <form onSubmit={handleSubmit} className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="name">Ваше ім&apos;я *</Label>
              <Input
                id="name"
                placeholder="Олександр"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="h-12"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="phone">Телефон *</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+380 (XX) XXX-XX-XX"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="h-12"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="service">Тип техніки</Label>
              <select
                id="service"
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                className="w-full h-12 px-3 rounded-md border border-input bg-background text-foreground"
              >
                <option value="">Оберіть тип техніки</option>
                {services.map((s, i) => (
                  <option key={i} value={s.title}>{s.title}</option>
                ))}
              </select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="message">Опишіть проблему</Label>
              <Textarea
                id="message"
                placeholder="Техніка не вмикається, робить дивні звуки..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={3}
              />
            </div>
            
            <div className="flex gap-3 pt-2">
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => setIsModalOpen(false)}
                className="flex-1"
              >
                <X className="w-4 h-4 mr-2" />
                Скасувати
              </Button>
              <Button 
                type="submit" 
                className="flex-1 phone-button"
                disabled={isLoading}
              >
                {isLoading ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <Send className="w-4 h-4 mr-2" />
                )}
                {isLoading ? 'Відправка...' : 'Відправити'}
              </Button>
            </div>
            
            <p className="text-xs text-muted-foreground text-center">
              Натискаючи кнопку, ви погоджуєтесь з обробкою персональних даних
            </p>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
