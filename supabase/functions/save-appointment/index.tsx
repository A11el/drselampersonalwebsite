// supabase/functions/save-appointment/index.ts
import { serve } from "https://deno.land/x/sift/mod.ts";

serve(async (req) => {
  try {
    const body = await req.json();
    const RESEND_API_KEY = Deno.env.get("re_7i4p26ED_MQ2293Uy4NUTD86EefoF9God");

    if (!RESEND_API_KEY) {
      return new Response(JSON.stringify({ error: "Missing Resend API key" }), { status: 500 });
    }

    // Send email via Resend
    const resp = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "no-reply@1stspineclinics.com",
        to: ["yourgmail@gmail.com"], // <-- Your Gmail here
        subject: `New Appointment Request from ${body.name}`,
        html: `
          <h2>New Appointment Request</h2>
          <p><strong>Name:</strong> ${body.name}</p>
          <p><strong>Email:</strong> ${body.email}</p>
          <p><strong>Phone:</strong> ${body.phone}</p>
          <p><strong>Service:</strong> ${body.service}</p>
          <p><strong>Message:</strong> ${body.message}</p>
        `
      }),
    });

    if (!resp.ok) {
      const text = await resp.text();
      console.error("Resend API error:", text);
      return new Response(JSON.stringify({ error: "Failed to send email" }), { status: 500 });
    }

    return new Response(JSON.stringify({ success: true }), { status: 200 });

  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
});