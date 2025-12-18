import { headers } from "next/headers";
import { NextResponse } from "next/server";
import Stripe from "stripe";
import { stripe } from "@/lib/stripe";
import { supabaseAdmin } from "@/lib/supabase";

export async function POST(req: Request) {
  const body = await req.text();
  const signature = headers().get("Stripe-Signature") as string;

  let event: Stripe.Event;

  try {
    // 1. Vérification de la signature (Sécurité critique)
    // Cela empêche les hackers de simuler des paiements
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (error: any) {
    console.error("Erreur de signature Webhook:", error.message);
    return new NextResponse(`Webhook Error: ${error.message}`, { status: 400 });
  }

  // 2. Gestion des événements
  switch (event.type) {
    case "checkout.session.completed":
      const session = event.data.object as Stripe.Checkout.Session;
      
      console.log("💰 Paiement réussi pour:", session.customer_details?.email);

      // --- C'EST ICI QUE LA MAGIE OPÈRE ---
      // C'est ici que tu dois débloquer l'accès dans ta base de données Supabase
      // Exemple : Si tu as mis l'ID du user dans les metadata lors du checkout
      
      const userId = session.metadata?.userId;
      const tier = session.metadata?.tier;
      const calculatorResultId = session.metadata?.calculator_result_id;
      
      if (userId) {
        // Exemple : Mettre à jour le statut du user en "premium"
        /*
        await supabaseAdmin
          .from('users')
          .update({ has_access: true, plan: 'diagnostic' })
          .eq('id', userId)
        */
        console.log("Accès débloqué pour l'utilisateur ID:", userId);
      }

      // Gestion des assessments pour Genesis Lab
      if (session.customer_details?.email && tier) {
        const customerEmail = session.customer_details.email;
        const firstName = session.customer_details.first_name || 'Client';
        const lastName = session.customer_details.last_name || '';
        const paymentIntentId = typeof session.payment_intent === 'string' 
          ? session.payment_intent 
          : session.payment_intent?.id;

        // Créer ou mettre à jour l'assessment dans Supabase
        const { data: assessment, error } = await supabaseAdmin
          .from('assessments')
          .upsert({
            email: customerEmail,
            first_name: firstName,
            last_name: lastName,
            tier: tier as 'tier1' | 'tier2' | 'tier3',
            payment_status: 'completed',
            stripe_payment_intent_id: paymentIntentId,
            amount_paid: session.amount_total || 0,
            currency: session.currency || 'eur',
            calculator_result_id: calculatorResultId || null,
            updated_at: new Date().toISOString(),
          }, {
            onConflict: 'stripe_payment_intent_id',
            ignoreDuplicates: false,
          })
          .select()
          .single();

        if (error) {
          console.error("Erreur lors de la création de l'assessment:", error);
        } else {
          console.log("✅ Assessment créé/mis à jour:", assessment?.id);
        }
      }
      
      break;

    default:
      console.log(`Événement non géré: ${event.type}`);
  }

  return new NextResponse(null, { status: 200 });
}

