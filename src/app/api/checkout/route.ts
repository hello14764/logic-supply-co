import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { supabase } from '@/lib/supabase'

interface CartItem {
  name: string
  description?: string
  unitPrice: number
  quantity: number
}

interface Service {
  slug: string
  name: string
  description?: string
  per_unit_fee: number
  fixed_setup_fee: number
}

interface Customer {
  name: string
  email: string
  phone?: string
}

export async function POST(req: NextRequest) {
  try {
    const { items, service, customer } = await req.json() as {
      items: CartItem[]
      service: Service | null
      customer: Customer
    }

    // Build line items
    const lineItems = items.map((item) => ({
      price_data: {
        currency: 'usd',
        product_data: {
          name: item.name,
          description: item.description || undefined,
        },
        unit_amount: Math.round(item.unitPrice * 100),
      },
      quantity: item.quantity,
    }))

    // Add Logic Box service fee if selected
    let serviceFee = 0
    if (service && service.slug !== 'standard-bulk') {
      const qty = items.reduce((sum, i) => sum + i.quantity, 0)
      serviceFee = service.per_unit_fee * qty + service.fixed_setup_fee
      lineItems.push({
        price_data: {
          currency: 'usd',
          product_data: {
            name: service.name,
            description: service.description || undefined,
          },
          unit_amount: Math.round(serviceFee * 100),
        },
        quantity: 1,
      })
    }

    // Calculate totals
    const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)
    const total = subtotal + serviceFee

    // Create checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${req.headers.get('origin')}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${req.headers.get('origin')}/checkout?canceled=true`,
      metadata: {
        customer_name: customer.name,
        customer_email: customer.email,
        service_slug: service?.slug || 'standard-bulk',
        service_name: service?.name || 'Standard Bulk',
        subtotal: subtotal.toString(),
        service_fee: serviceFee.toString(),
        total: total.toString(),
      },
    })

    // Save order to database immediately
    const { data: order, error } = await supabase
      .from('orders')
      .insert({
        stripe_session_id: session.id,
        customer_name: customer.name,
        customer_email: customer.email,
        customer_phone: customer.phone || null,
        status: 'pending',
        subtotal: subtotal,
        service_fee: serviceFee,
        service_name: service?.name || 'Standard Bulk',
        total: total,
      })
      .select()
      .single()

    if (error) {
      console.error('Order save error:', error)
    }

    return NextResponse.json({ sessionId: session.id, url: session.url, orderId: order?.id })
  } catch (error) {
    console.error('Checkout error:', error)
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    )
  }
}
