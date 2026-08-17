import Stripe from 'stripe';

// Server-side catalog — amounts live ONLY here so clients cannot tamper with prices.
const PACKAGES: Record<string, { name: string; depositCad: number }> = {
  'local-reel': { name: 'Local Reel', depositCad: 100 },
  'tourism-essentials': { name: 'Tourism Essentials', depositCad: 200 },
  'premium-destination': { name: 'Premium Destination', depositCad: 500 },
  'mapping-real-estate': { name: 'Mapping & Real Estate', depositCad: 200 },
  'aerial-event': { name: 'Aerial Event Coverage', depositCad: 300 },
  'monthly-retainer': { name: 'Monthly Retainer (first month)', depositCad: 800 },
};

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string);

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { packageId, promoCode } = req.body ?? {};
  const pkg = typeof packageId === 'string' ? PACKAGES[packageId] : undefined;
  if (!pkg) {
    return res.status(400).json({ error: 'Unknown package' });
  }

  // Event promo: VANFEST drops the Local Reel deposit to $25 CAD.
  const promoApplied =
    packageId === 'local-reel' &&
    typeof promoCode === 'string' &&
    promoCode.trim().toUpperCase() === 'VANFEST';
  const amountCad = promoApplied ? 25 : pkg.depositCad;

  const origin =
    (req.headers.origin as string | undefined) ??
    `https://${req.headers.host}`;

  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      locale: 'en',
      line_items: [
        {
          price_data: {
            currency: 'cad',
            unit_amount: amountCad * 100,
            product_data: {
              name: `SkyRush — ${pkg.name} (booking deposit)${promoApplied ? ' — VANFEST promo' : ''}`,
              description:
                'Booking deposit for SkyRush Drone Studios. The remaining balance is quoted after a short call and invoiced separately.',
            },
          },
          quantity: 1,
        },
      ],
      success_url: `${origin}/?booked=1&package=${packageId}#packages`,
      cancel_url: `${origin}/#packages`,
    });

    return res.status(200).json({ url: session.url });
  } catch (err) {
    console.error('Stripe checkout session failed:', err);
    return res.status(500).json({ error: 'Could not create checkout session' });
  }
}
