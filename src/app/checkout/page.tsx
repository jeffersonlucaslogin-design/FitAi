"use client"

import { useState, Suspense } from "react"
import { ArrowLeft, Check, CreditCard, Lock, Shield } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"
import { getStripe } from "@/lib/stripe"

function CheckoutContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const planParam = searchParams.get("plan") || "trimestral"
  const canceled = searchParams.get("canceled")

  const plans = {
    mensal: {
      name: "Mensal",
      price: "39,90",
      period: "/mês",
      total: "39,90"
    },
    trimestral: {
      name: "Trimestral",
      price: "69,90",
      period: "/3 meses",
      total: "69,90",
      savings: "Economize R$ 49,80"
    },
    anual: {
      name: "Anual",
      price: "219,90",
      period: "/ano",
      total: "219,90",
      savings: "Economize R$ 258,90"
    }
  }

  const selectedPlan = plans[planParam as keyof typeof plans] || plans.trimestral

  const [formData, setFormData] = useState({
    name: "",
    email: ""
  })

  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState("")

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    setError("")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)
    setError("")

    try {
      // Criar sessão de checkout no Stripe
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          plan: planParam,
          email: formData.email,
          name: formData.name
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Erro ao processar pagamento')
      }

      // Redirecionar para o Stripe Checkout
      const stripe = await getStripe()
      if (!stripe) {
        throw new Error('Erro ao carregar Stripe')
      }

      const { error: stripeError } = await stripe.redirectToCheckout({
        sessionId: data.sessionId,
      })

      if (stripeError) {
        throw new Error(stripeError.message)
      }
    } catch (err: any) {
      console.error('Erro no checkout:', err)
      setError(err.message || 'Erro ao processar pagamento. Tente novamente.')
      setIsProcessing(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => router.push("/")}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            Voltar
          </button>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">Finalizar Compra</h1>
          <p className="text-gray-600 mt-2">Complete seus dados para começar sua transformação</p>
        </div>

        {/* Alerta de Cancelamento */}
        {canceled && (
          <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-yellow-800 text-sm">
              ⚠️ Pagamento cancelado. Você pode tentar novamente quando quiser.
            </p>
          </div>
        )}

        {/* Alerta de Erro */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-800 text-sm">
              ❌ {error}
            </p>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Formulário */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-6 sm:p-8">
              {/* Dados Pessoais */}
              <div className="mb-8">
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <div className="bg-green-100 text-green-600 w-8 h-8 rounded-full flex items-center justify-center font-bold">
                    1
                  </div>
                  Dados Pessoais
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nome Completo
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                      placeholder="Seu nome completo"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      E-mail
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                      placeholder="seu@email.com"
                    />
                  </div>
                </div>
              </div>

              {/* Informação sobre Pagamento */}
              <div className="mb-8">
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <div className="bg-green-100 text-green-600 w-8 h-8 rounded-full flex items-center justify-center font-bold">
                    2
                  </div>
                  Pagamento Seguro
                </h2>
                <div className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
                  <div className="flex items-start gap-4">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <CreditCard className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">
                        Processamento via Stripe
                      </h3>
                      <p className="text-sm text-gray-700 mb-3">
                        Você será redirecionado para o Stripe, a plataforma de pagamentos mais segura do mundo, 
                        onde poderá inserir os dados do seu cartão com total segurança.
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <span className="text-xs bg-white px-3 py-1 rounded-full text-gray-700 border border-gray-200">
                          💳 Cartão de Crédito
                        </span>
                        <span className="text-xs bg-white px-3 py-1 rounded-full text-gray-700 border border-gray-200">
                          🔒 Criptografia SSL
                        </span>
                        <span className="text-xs bg-white px-3 py-1 rounded-full text-gray-700 border border-gray-200">
                          🛡️ PCI Compliant
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Segurança */}
              <div className="mb-6 p-4 bg-green-50 rounded-lg flex items-start gap-3">
                <Shield className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-green-800">
                  <p className="font-semibold mb-1">Pagamento 100% Seguro</p>
                  <p className="text-green-700">
                    Seus dados são criptografados e protegidos pelo Stripe. Não armazenamos informações do cartão.
                  </p>
                </div>
              </div>

              {/* Botão de Pagamento */}
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 rounded-full font-bold text-lg hover:shadow-xl transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Redirecionando para pagamento...
                  </>
                ) : (
                  <>
                    <Lock className="w-5 h-5" />
                    Ir para Pagamento Seguro
                  </>
                )}
              </button>

              <p className="text-xs text-center text-gray-500 mt-4">
                Ao continuar, você será redirecionado para o Stripe para completar o pagamento
              </p>
            </form>
          </div>

          {/* Resumo do Pedido */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Resumo do Pedido</h2>
              
              <div className="mb-6 p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-gray-900">{selectedPlan.name}</span>
                  <span className="text-sm text-gray-600">{selectedPlan.period}</span>
                </div>
                {selectedPlan.savings && (
                  <div className="text-sm text-green-600 font-semibold mb-2">
                    {selectedPlan.savings}
                  </div>
                )}
                <div className="text-3xl font-bold text-gray-900">
                  R$ {selectedPlan.price}
                </div>
              </div>

              <div className="space-y-3 mb-6 pb-6 border-b border-gray-200">
                <div className="flex items-start gap-2 text-sm text-gray-700">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <span>Plano personalizado com IA</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-gray-700">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <span>Cardápios e treinos adaptados</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-gray-700">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <span>Acompanhamento diário</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-gray-700">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <span>Suporte especializado</span>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal</span>
                  <span>R$ {selectedPlan.total}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Desconto</span>
                  <span className="text-green-600">R$ 0,00</span>
                </div>
                <div className="flex justify-between text-xl font-bold text-gray-900 pt-3 border-t border-gray-200">
                  <span>Total</span>
                  <span>R$ {selectedPlan.total}</span>
                </div>
              </div>

              <div className="space-y-2 text-xs text-gray-500">
                <p className="flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  Pagamento processado pelo Stripe
                </p>
                <p>• Cancele quando quiser, sem multas</p>
                <p>• Garantia de 7 dias ou seu dinheiro de volta</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Carregando checkout...</p>
        </div>
      </div>
    }>
      <CheckoutContent />
    </Suspense>
  )
}
