import { NextRequest, NextResponse } from 'next/server';
import { stripe, PRICE_IDS } from '@/lib/stripe';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { tier, priceId, email, first_name, last_name, calculator_result_id } = body;

    console.log('[STRIPE CHECKOUT] Request received:', {
      tier,
      priceId,
      hasStripeKey: !!process.env.STRIPE_SECRET_KEY,
      stripeKeyPrefix: process.env.STRIPE_SECRET_KEY?.substring(0, 10),
    });

    if (!tier || !priceId) {
      console.error('[STRIPE CHECKOUT] Missing required fields:', { tier, priceId });
      return NextResponse.json(
        { success: false, error: 'Missing tier or priceId' },
        { status: 400 }
      );
    }

    // Validate priceId format
    if (!priceId.startsWith('price_')) {
      console.error('[STRIPE CHECKOUT] Invalid priceId format:', priceId);
      return NextResponse.json(
        { success: false, error: 'Invalid priceId format' },
        { status: 400 }
      );
    }

    // Get the base URL
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

    console.log('[STRIPE CHECKOUT] Creating session with:', {
      priceId,
      tier,
      baseUrl,
    });

    // Verify price exists and get its type
    let priceType: 'one_time' | 'recurring' = 'one_time';
    try {
      const price = await stripe.prices.retrieve(priceId);
      console.log('[STRIPE CHECKOUT] Price verified:', {
        id: price.id,
        active: price.active,
        currency: price.currency,
        unit_amount: price.unit_amount,
        type: price.type,
        recurring: price.recurring,
      });
      
      if (!price.active) {
        throw new Error(`Price ${priceId} is not active`);
      }

      // Determine if it's a recurring price
      priceType = price.type === 'recurring' ? 'recurring' : 'one_time';
    } catch (priceError: any) {
      console.error('[STRIPE CHECKOUT] Price verification failed:', priceError);
      return NextResponse.json(
        {
          success: false,
          error: `Price ID not found or invalid: ${priceId}. Please check your Stripe dashboard and ensure the Price ID is correct.`,
          details: process.env.NODE_ENV === 'development' ? priceError.message : undefined,
        },
        { status: 400 }
      );
    }

    // Determine checkout mode based on price type
    const checkoutMode = priceType === 'recurring' ? 'subscription' : 'payment';
    console.log('[STRIPE CHECKOUT] Using mode:', checkoutMode, 'for price type:', priceType);

    // Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: checkoutMode,
      success_url: `${baseUrl}/pricing/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/pricing`,
      metadata: {
        tier,
        ...(calculator_result_id && { calculator_result_id }),
      },
      ...(email && {
        customer_email: email,
      }),
    });

    console.log('[STRIPE CHECKOUT] Session created successfully:', session.id);

    return NextResponse.json({
      success: true,
      data: {
        checkout_url: session.url,
      },
    });
  } catch (error: any) {
    console.error('[STRIPE CHECKOUT] Error details:', {
      message: error.message,
      type: error.type,
      code: error.code,
      statusCode: error.statusCode,
      raw: error.raw,
    });
    
    // Return more detailed error message
    let errorMessage = 'Failed to create checkout session';
    if (error.message) {
      errorMessage = error.message;
    } else if (error.type === 'StripeInvalidRequestError') {
      errorMessage = `Invalid request: ${error.message || 'Please check your Stripe configuration'}`;
    } else if (error.type === 'StripeAuthenticationError') {
      errorMessage = 'Stripe authentication failed. Please check your API keys.';
    }

    return NextResponse.json(
      {
        success: false,
        error: errorMessage,
        details: process.env.NODE_ENV === 'development' ? error.message : undefined,
      },
      { status: 500 }
    );
  }
}

