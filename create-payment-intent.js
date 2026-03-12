// ═══════════════════════════════════════════════════════════════
//  STARK — API : Création de PaymentIntent Stripe
//  Compatible : Vercel Serverless Functions / Netlify Functions
// ═══════════════════════════════════════════════════════════════
//
//  📁 Placement :
//     → Vercel  : /api/create-payment-intent.js
//     → Netlify : /netlify/functions/create-payment-intent.js
//
//  📦 Installation :
//     npm install stripe
//
//  🔑 Variable d'environnement à définir sur votre plateforme :
//     STRIPE_SECRET_KEY = sk_live_... (ou sk_test_... pour les tests)
//
// ═══════════════════════════════════════════════════════════════

const Stripe = require('stripe');

// ── Vercel (export default) ──
module.exports = async (req, res) => {

  // CORS — à restreindre à votre domaine en production
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if(req.method === 'OPTIONS'){ return res.status(200).end(); }
  if(req.method !== 'POST'){
    return res.status(405).json({ error: 'Méthode non autorisée' });
  }

  const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

  try {
    const { amount, currency, description, metadata } = req.body;

    // Validation basique
    if(!amount || amount < 50){
      return res.status(400).json({ error: 'Montant invalide (minimum 0.50 €)' });
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount      : Math.round(amount),   // en centimes
      currency    : currency || 'eur',
      description : description || 'Projet STARK',
      metadata    : {
        studio : 'Stark Creative Studio',
        ...(metadata || {})
      },
      automatic_payment_methods: { enabled: true },
      receipt_email: metadata?.email || undefined,
    });

    return res.status(200).json({ clientSecret: paymentIntent.client_secret });

  } catch(err) {
    console.error('Stripe error:', err);
    return res.status(500).json({ error: err.message });
  }
};

/* ───────────────────────────────────────────────────────────────
   NETLIFY VERSION — décommentez et renommez si vous utilisez Netlify
   ───────────────────────────────────────────────────────────────

const Stripe = require('stripe');

exports.handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin' : '*',
    'Access-Control-Allow-Headers': 'Content-Type',
  };
  if(event.httpMethod === 'OPTIONS') return { statusCode: 200, headers, body: '' };

  const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
  const { amount, currency, description, metadata } = JSON.parse(event.body);

  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount, currency: currency||'eur', description, metadata,
      automatic_payment_methods:{ enabled:true },
      receipt_email: metadata?.email
    });
    return { statusCode:200, headers, body: JSON.stringify({ clientSecret: paymentIntent.client_secret }) };
  } catch(err) {
    return { statusCode:500, headers, body: JSON.stringify({ error: err.message }) };
  }
};
*/
