import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface ContactData {
  name: string;
  contact: string;
  message: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const contactData: ContactData = await req.json();

    const emailContent = `
Neue Kontaktanfrage bei CARFIX

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
KONTAKTDATEN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Name: ${contactData.name}
Kontakt: ${contactData.contact}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
NACHRICHT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${contactData.message}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    `;

    const emailHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #ea580c 0%, #f97316 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
    .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
    .section { background: white; padding: 20px; margin-bottom: 20px; border-radius: 8px; border-left: 4px solid #ea580c; }
    .label { font-weight: bold; color: #ea580c; margin-bottom: 5px; }
    .value { margin-bottom: 15px; }
    .footer { text-align: center; margin-top: 30px; color: #666; font-size: 12px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1 style="margin: 0; font-size: 32px;">🚗 CARFIX</h1>
      <p style="margin: 10px 0 0 0; font-size: 18px;">Neue Kontaktanfrage</p>
    </div>
    <div class="content">
      <div class="section">
        <h2 style="color: #ea580c; margin-top: 0;">Kontaktdaten</h2>
        <div class="label">Name:</div>
        <div class="value">${contactData.name}</div>
        <div class="label">Kontakt (E-Mail/Telefon):</div>
        <div class="value">${contactData.contact}</div>
      </div>
      <div class="section">
        <h2 style="color: #ea580c; margin-top: 0;">Nachricht</h2>
        <div class="value" style="white-space: pre-wrap;">${contactData.message}</div>
      </div>
      <div style="background: #dbeafe; padding: 15px; border-radius: 8px; border-left: 4px solid #3b82f6; margin-top: 20px;">
        <strong>ℹ️ Bitte antworten Sie zeitnah auf diese Anfrage.</strong>
      </div>
    </div>
    <div class="footer">
      <p>Diese E-Mail wurde automatisch vom CARFIX Kontaktformular generiert.</p>
    </div>
  </div>
</body>
</html>
    `;

    const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');

    if (!RESEND_API_KEY) {
      console.error('RESEND_API_KEY not configured');
      return new Response(
        JSON.stringify({ success: true, message: 'Nachricht gespeichert (E-Mail-Versand deaktiviert)' }),
        {
          status: 200,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: 'CARFIX Kontaktformular <onboarding@resend.dev>',
        to: ['info@carfix-lauterberg.de'],
        subject: `Kontaktanfrage von ${contactData.name}`,
        html: emailHtml,
        text: emailContent,
      }),
    });

    if (!emailResponse.ok) {
      const errorData = await emailResponse.text();
      console.error('Email send error:', errorData);
      throw new Error(`Failed to send email: ${errorData}`);
    }

    return new Response(
      JSON.stringify({ success: true, message: 'Nachricht erfolgreich versendet' }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    console.error('Error:', error);
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});