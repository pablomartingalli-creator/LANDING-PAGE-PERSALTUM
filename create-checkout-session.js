// /api/create-checkout-session.js
// Serverless function for Vercel. Requires STRIPE_SECRET_KEY env var and PRICE IDs (or dynamic amounts).
import Stripe from 'stripe';

export default async function handler(req, res){
  if(req.method !== 'POST'){ return res.status(405).json({error:'Method not allowed'})}
  try{
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2024-06-20' });
    const { plan, addons=[] } = req.body || {};

    // Map your Stripe Price IDs (or dynamic amounts via payment links).
    const PLAN_PRICES = {
      starter: process.env.PRICE_STARTER_ID, // e.g. price_123
      pro: process.env.PRICE_PRO_ID,         // e.g. price_456
      premium: process.env.PRICE_PREMIUM_ID  // e.g. price_789
    };

    const line_items = [];
    if(!PLAN_PRICES[plan]){
      return res.status(400).json({error:'Invalid plan'});
    }
    line_items.push({ price: PLAN_PRICES[plan], quantity: 1 });

    // Add-ons as one-time prices (create prices in Stripe and map by name or create dynamic amounts)
    const ADDON_PRICE_BY_NAME = {
      'Libro': process.env.PRICE_ADDON_LIBRO_ID,
      'Plantillas': process.env.PRICE_ADDON_PLANTILLAS_ID,
      'Recursos IA': process.env.PRICE_ADDON_IA_ID
    };
    for(const a of addons){
      const priceId = ADDON_PRICE_BY_NAME[a.name];
      if(priceId){ line_items.push({ price: priceId, quantity: 1 }); }
    }

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items,
      success_url: `${process.env.PUBLIC_URL || 'http://localhost:3000'}/gracias.html?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.PUBLIC_URL || 'http://localhost:3000'}/#checkout`,
      automatic_tax: { enabled: false },
      allow_promotion_codes: true,
      metadata: { plan }
    });
    return res.status(200).json({ id: session.id });
  }catch(err){
    console.error(err);
    return res.status(500).json({error:'Stripe error'});
  }
}
