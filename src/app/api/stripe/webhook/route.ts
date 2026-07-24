import Stripe from "stripe";
import { headers } from "next/headers";
import { createClient } from "@supabase/supabase-js";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-06-24.dahlia",
});

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: Request) {
  const body = await req.text();
  const sig = headers().get("stripe-signature")!;

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    return new Response("Erro webhook", { status: 400 });
  }

  // 💰 PAGAMENTO CONFIRMADO
  if (event.type === "checkout.session.completed") {
    const session: any = event.data.object;

    const userId = session.metadata.userId;

    await supabase
      .from("profiles")
      .update({ is_pro: true })
      .eq("id", userId);
  }

  return new Response("ok");
}