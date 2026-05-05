import {
  constructStripeWebhookEvent,
  reconcileStripeCheckoutSession,
} from "@/lib/payments/stripe-provider";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const signature = request.headers.get("stripe-signature");

  if (!signature) {
    return Response.json(
      { error: "Missing Stripe signature." },
      { status: 400 },
    );
  }

  try {
    const event = constructStripeWebhookEvent(await request.text(), signature);

    if (event.type === "checkout.session.completed") {
      await reconcileStripeCheckoutSession(event.data.object.id);
    }

    return Response.json({ received: true });
  } catch {
    return Response.json({ error: "Invalid Stripe webhook." }, { status: 400 });
  }
}
