"use client"

import { useState } from "react"
import { Check, Star, ArrowRight, Menu, X, ChevronDown, Zap, Target, TrendingDown, Users, Award, Heart, Scale, Apple, Dumbbell } from "lucide-react"
import Link from "next/link"

export default function FitAIPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [faqOpen, setFaqOpen] = useState<number | null>(null)

  const features = [
    {
      icon: <Target className="w-6 h-6" />,
      title: "Plano Personalizado",
      description: "IA cria seu plano de emagrecimento baseado no seu perfil e objetivos"
    },
    {
      icon: <Apple className="w-6 h-6" />,
      title: "Nutrição Inteligente",
      description: "Cardápios personalizados que se adaptam ao seu estilo de vida"
    },
    {
      icon: <Dumbbell className="w-6 h-6" />,
      title: "Treinos Eficientes",
      description: "Exercícios adaptados ao seu nível, sem precisar de academia"
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Acompanhamento Diário",
      description: "Monitore seu progresso e receba motivação todos os dias"
    }
  ]

  const testimonials = [
    {
      name: "Carla Mendes",
      role: "Perdeu 12kg em 3 meses",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
      text: "Incrível! Perdi 12kg sem passar fome. O app me guiou em cada passo e hoje me sinto outra pessoa!",
      rating: 5
    },
    {
      name: "Roberto Silva",
      role: "Perdeu 18kg em 4 meses",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
      text: "Tentei várias dietas antes, mas só com o FitAI consegui resultados reais. Recomendo demais!",
      rating: 5
    },
    {
      name: "Juliana Costa",
      role: "Perdeu 8kg em 2 meses",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
      text: "A IA entende minhas necessidades e se adapta à minha rotina. Nunca foi tão fácil emagrecer!",
      rating: 5
    }
  ]

  const plans = [
    {
      id: "mensal",
      name: "Mensal",
      price: "39,90",
      period: "/mês",
      features: [
        "Plano personalizado com IA",
        "Cardápios semanais",
        "Treinos em casa",
        "Acompanhamento diário",
        "Suporte por chat",
        "Receitas saudáveis"
      ],
      highlighted: false,
      savings: null
    },
    {
      id: "trimestral",
      name: "Trimestral",
      price: "69,90",
      period: "/3 meses",
      originalPrice: "119,70",
      features: [
        "Tudo do plano Mensal",
        "Economia de R$ 49,80",
        "Planos de longo prazo",
        "Desafios exclusivos",
        "Grupo VIP de suporte",
        "Consultoria nutricional"
      ],
      highlighted: true,
      badge: "MAIS POPULAR",
      savings: "Economize 42%"
    },
    {
      id: "anual",
      name: "Anual",
      price: "219,90",
      period: "/ano",
      originalPrice: "478,80",
      features: [
        "Tudo do plano Trimestral",
        "Economia de R$ 258,90",
        "Acompanhamento premium",
        "Acesso vitalício a conteúdos",
        "Suporte prioritário 24/7",
        "Certificado de conclusão"
      ],
      highlighted: false,
      savings: "Economize 54%"
    }
  ]

  const faqs = [
    {
      question: "Como funciona o FitAI?",
      answer: "O FitAI usa inteligência artificial para criar um plano personalizado de emagrecimento baseado no seu perfil, objetivos e rotina. Você recebe cardápios, treinos e acompanhamento diário adaptados especialmente para você."
    },
    {
      question: "Preciso ir à academia?",
      answer: "Não! Todos os treinos são pensados para serem feitos em casa, sem equipamentos especiais. Você pode se exercitar no conforto do seu lar, no seu próprio ritmo."
    },
    {
      question: "Quanto tempo leva para ver resultados?",
      answer: "A maioria dos nossos usuários começa a ver resultados visíveis nas primeiras 2-3 semanas. Resultados variam de acordo com dedicação e metabolismo individual."
    },
    {
      question: "Posso cancelar a qualquer momento?",
      answer: "Sim! Você tem total liberdade para cancelar quando quiser, sem multas ou taxas adicionais. Basta acessar as configurações do app."
    },
    {
      question: "O app funciona para vegetarianos/veganos?",
      answer: "Sim! O FitAI se adapta a qualquer restrição alimentar. Você pode configurar suas preferências e o app criará cardápios adequados ao seu estilo de vida."
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-2 rounded-lg">
                <Scale className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                FitAI
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
                Recursos
              </a>
              <a href="#testimonials" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
                Depoimentos
              </a>
              <a href="#pricing" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
                Preços
              </a>
              <a href="#faq" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
                FAQ
              </a>
              <Link
                href="/login"
                className="text-gray-700 hover:text-green-600 transition-colors font-medium"
              >
                Entrar
              </Link>
              <Link
                href="/cadastro"
                className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                Criar Conta
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-4 space-y-3">
              <a href="#features" className="block py-2 text-gray-700 hover:text-green-600 font-medium">
                Recursos
              </a>
              <a href="#testimonials" className="block py-2 text-gray-700 hover:text-green-600 font-medium">
                Depoimentos
              </a>
              <a href="#pricing" className="block py-2 text-gray-700 hover:text-green-600 font-medium">
                Preços
              </a>
              <a href="#faq" className="block py-2 text-gray-700 hover:text-green-600 font-medium">
                FAQ
              </a>
              <Link
                href="/login"
                className="block text-center border-2 border-green-600 text-green-600 px-6 py-3 rounded-full font-semibold"
              >
                Entrar
              </Link>
              <Link
                href="/cadastro"
                className="block text-center bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-full font-semibold"
              >
                Criar Conta
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                ✨ Mais de 50.000 pessoas transformadas
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Emagreça com{" "}
                <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  Inteligência Artificial
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                O FitAI cria seu plano personalizado de emagrecimento usando IA. Cardápios, treinos e acompanhamento diário adaptados para você alcançar seus objetivos.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <a
                  href="#pricing"
                  className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
                >
                  Começar Agora
                  <ArrowRight className="w-5 h-5" />
                </a>
                <a
                  href="#testimonials"
                  className="bg-white text-gray-800 px-8 py-4 rounded-full font-bold text-lg border-2 border-gray-200 hover:border-green-600 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Ver Resultados
                </a>
              </div>
              <div className="flex items-center gap-8 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-green-600" />
                  <span>Sem dietas radicais</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-green-600" />
                  <span>Resultados reais</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-3xl p-8 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=600&fit=crop"
                  alt="Pessoa saudável"
                  className="rounded-2xl shadow-xl w-full"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 p-3 rounded-full">
                    <TrendingDown className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">-12kg</p>
                    <p className="text-sm text-gray-600">Média em 3 meses</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Como o FitAI Funciona?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tecnologia de ponta para resultados reais no seu emagrecimento
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-gray-100 p-8 rounded-2xl hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-3 rounded-xl w-fit mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Histórias de Transformação
            </h2>
            <p className="text-xl text-gray-600">
              Mais de 50.000 pessoas já transformaram suas vidas
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-bold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Escolha Seu Plano
            </h2>
            <p className="text-xl text-gray-600">
              Comece sua transformação hoje mesmo
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative rounded-3xl p-8 ${
                  plan.highlighted
                    ? "bg-gradient-to-br from-green-500 to-emerald-600 text-white shadow-2xl scale-105"
                    : "bg-white border-2 border-gray-200"
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-400 text-gray-900 px-4 py-1 rounded-full text-sm font-bold">
                    {plan.badge}
                  </div>
                )}
                {plan.savings && (
                  <div className={`text-center mb-4 font-semibold ${plan.highlighted ? "text-green-100" : "text-green-600"}`}>
                    {plan.savings}
                  </div>
                )}
                <h3 className={`text-2xl font-bold mb-2 ${plan.highlighted ? "text-white" : "text-gray-900"}`}>
                  {plan.name}
                </h3>
                <div className="mb-2">
                  {plan.originalPrice && (
                    <span className={`text-lg line-through ${plan.highlighted ? "text-green-200" : "text-gray-400"}`}>
                      R$ {plan.originalPrice}
                    </span>
                  )}
                </div>
                <div className="mb-6">
                  <span className={`text-5xl font-bold ${plan.highlighted ? "text-white" : "text-gray-900"}`}>
                    R$ {plan.price}
                  </span>
                  <span className={`text-lg ${plan.highlighted ? "text-green-100" : "text-gray-600"}`}>
                    {plan.period}
                  </span>
                </div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className={`w-5 h-5 flex-shrink-0 mt-0.5 ${plan.highlighted ? "text-green-200" : "text-green-600"}`} />
                      <span className={plan.highlighted ? "text-green-50" : "text-gray-700"}>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/checkout?plan=${plan.id}`}
                  className={`block text-center w-full py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 ${
                    plan.highlighted
                      ? "bg-white text-green-600 hover:shadow-xl"
                      : "bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:shadow-xl"
                  }`}
                >
                  Começar Agora
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Perguntas Frequentes
            </h2>
            <p className="text-xl text-gray-600">
              Tire todas as suas dúvidas
            </p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-md overflow-hidden">
                <button
                  onClick={() => setFaqOpen(faqOpen === index ? null : index)}
                  className="w-full p-6 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="text-lg font-semibold text-gray-900 pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-6 h-6 text-gray-600 flex-shrink-0 transition-transform ${
                      faqOpen === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {faqOpen === index && (
                  <div className="px-6 pb-6">
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-green-500 to-emerald-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Pronto Para Sua Transformação?
          </h2>
          <p className="text-xl text-green-100 mb-8">
            Junte-se a mais de 50.000 pessoas que já transformaram suas vidas com o FitAI
          </p>
          <a
            href="#pricing"
            className="inline-flex items-center gap-3 bg-white text-green-600 px-10 py-5 rounded-full font-bold text-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
          >
            Começar Minha Jornada
            <ArrowRight className="w-6 h-6" />
          </a>
          <p className="text-green-100 mt-6 text-sm">
            ✓ Sem dietas radicais • ✓ Plano personalizado • ✓ Resultados reais
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-2 rounded-lg">
                  <Scale className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">FitAI</span>
              </div>
              <p className="text-sm text-gray-400">
                Transformando vidas com inteligência artificial
              </p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Produto</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#features" className="hover:text-white transition-colors">Recursos</a></li>
                <li><a href="#pricing" className="hover:text-white transition-colors">Preços</a></li>
                <li><a href="#testimonials" className="hover:text-white transition-colors">Depoimentos</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Empresa</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Sobre</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Carreiras</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Suporte</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contato</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Ajuda</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>© 2024 FitAI. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
