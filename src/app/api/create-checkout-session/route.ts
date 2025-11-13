import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'

export async function POST(req: NextRequest) {
  try {
    // Inicializar Stripe apenas quando a rota for chamada (não durante o build)
    const stripeSecretKey = process.env.STRIPE_SECRET_KEY

    if (!stripeSecretKey) {
      return NextResponse.json(
        { error: 'Stripe não configurado. Configure a variável STRIPE_SECRET_KEY.' },
        { status: 500 }
      )
    }

    const stripe = new Stripe(stripeSecretKey, {
      apiVersion: '2024-12-18.acacia'
    })

    const { plan, email, name } = await req.json()

    // Definir preços e produtos baseados no plano
    const planDetails = {
      mensal: {
        price: 190, // R$ 1,90 em centavos
        name: 'FitAI - Plano Mensal',
        interval: 'month' as const
      },
      trimestral: {
        price: 5990, // R$ 59,90 em centavos
        name: 'FitAI - Plano Trimestral (3 meses)',
        interval: 'month' as const,
        interval_count: 3
      },
      anual: {
        price: 20990, // R$ 209,90 em centavos
        name: 'FitAI - Plano Anual',
        interval: 'year' as const
      }
    }

    const selectedPlan = planDetails[plan as keyof typeof planDetails] || planDetails.trimestral

    // Criar sessão de checkout do Stripe
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'subscription',
      customer_email: email,
      line_items: [
        {
          price_data: {
            currency: 'brl',
            product_data: {
              name: selectedPlan.name,
              description: 'Plano personalizado com IA, cardápios e treinos adaptados',
              images: ['https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=400&fit=crop']
            },
            unit_amount: selectedPlan.price,
            recurring: {
              interval: selectedPlan.interval,
              interval_count: (selectedPlan as any).interval_count || 1
            }
          },
          quantity: 1
        }
      ],
      metadata: {
        plan,
        customer_name: name
      },
      success_url: `${req.nextUrl.origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${req.nextUrl.origin}/checkout?plan=${plan}&canceled=true`,
      allow_promotion_codes: true,
      billing_address_collection: 'required',
      locale: 'pt-BR'
    })

    return NextResponse.json({ sessionId: session.id, url: session.url })
  } catch (error: any) {
    console.error('Erro ao criar sessão de checkout:', error)
    return NextResponse.json(
      { error: error.message || 'Erro ao processar pagamento' },
      { status: 500 }
    )
  }
}
