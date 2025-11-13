import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2024-12-18.acacia'
})

export async function POST(req: NextRequest) {
  try {
    const { plan, email, name } = await req.json()

    // Definir preços e produtos baseados no plano
    const planDetails = {
      mensal: {
        price: 3990, // R$ 39,90 em centavos
        name: 'FitAI - Plano Mensal',
        interval: 'month' as const
      },
      trimestral: {
        price: 6990, // R$ 69,90 em centavos
        name: 'FitAI - Plano Trimestral (3 meses)',
        interval: 'month' as const,
        interval_count: 3
      },
      anual: {
        price: 21990, // R$ 219,90 em centavos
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
