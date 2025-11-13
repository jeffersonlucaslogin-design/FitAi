"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { CheckCircle, Sparkles, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function SuccessPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const sessionId = searchParams.get("session_id")
  const [countdown, setCountdown] = useState(10)

  useEffect(() => {
    if (!sessionId) {
      router.push("/")
      return
    }

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          router.push("/")
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [sessionId, router])

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center px-4">
      <div className="max-w-2xl w-full">
        {/* Card de Sucesso */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-12 text-center">
          {/* Ícone de Sucesso Animado */}
          <div className="relative inline-block mb-6">
            <div className="absolute inset-0 bg-green-400 rounded-full blur-2xl opacity-30 animate-pulse" />
            <div className="relative bg-gradient-to-br from-green-400 to-emerald-500 rounded-full p-6">
              <CheckCircle className="w-16 h-16 text-white" strokeWidth={2.5} />
            </div>
          </div>

          {/* Título */}
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Pagamento Confirmado! 🎉
          </h1>

          {/* Descrição */}
          <p className="text-lg text-gray-600 mb-8">
            Bem-vindo ao <span className="font-bold text-green-600">FitAI</span>! 
            Sua jornada de transformação começa agora.
          </p>

          {/* Benefícios */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 mb-8 text-left">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-green-600" />
              <h2 className="font-bold text-gray-900">O que você vai receber:</h2>
            </div>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span>Plano personalizado criado por IA baseado no seu perfil</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span>Cardápios semanais adaptados às suas preferências</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span>Treinos personalizados para seu nível e objetivos</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span>Acompanhamento diário e suporte especializado</span>
              </li>
            </ul>
          </div>

          {/* Próximos Passos */}
          <div className="bg-blue-50 rounded-2xl p-6 mb-8 text-left">
            <h3 className="font-bold text-gray-900 mb-3">📧 Próximos Passos:</h3>
            <ol className="space-y-2 text-gray-700 text-sm">
              <li><strong>1.</strong> Verifique seu e-mail para confirmar o pagamento</li>
              <li><strong>2.</strong> Acesse sua conta para configurar seu perfil</li>
              <li><strong>3.</strong> Comece sua jornada de transformação hoje mesmo!</li>
            </ol>
          </div>

          {/* Botão de Ação */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            Começar Agora
            <ArrowRight className="w-5 h-5" />
          </Link>

          {/* Contador de Redirecionamento */}
          <p className="text-sm text-gray-500 mt-6">
            Redirecionando automaticamente em {countdown} segundos...
          </p>

          {/* Informações Adicionais */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-500">
              ID da Sessão: <span className="font-mono">{sessionId?.slice(0, 20)}...</span>
            </p>
            <p className="text-xs text-gray-500 mt-2">
              Dúvidas? Entre em contato: <a href="mailto:suporte@fitai.com" className="text-green-600 hover:underline">suporte@fitai.com</a>
            </p>
          </div>
        </div>

        {/* Garantia */}
        <div className="text-center mt-6 text-sm text-gray-600">
          <p>🛡️ Garantia de 7 dias ou seu dinheiro de volta</p>
        </div>
      </div>
    </div>
  )
}
