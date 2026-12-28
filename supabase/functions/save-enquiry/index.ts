import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": Deno.env.get("ALLOWED_ORIGIN") ?? "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return new Response(JSON.stringify({ success:false, error:"Method not allowed" }), { status:405, headers:{...corsHeaders,"Content-Type":"application/json"} });

  try {
    const body = await req.json();
    const { name, email, phone, interest, message, captchaToken } = body ?? {};
    if (![name,email,phone,interest,message,captchaToken].every(v => typeof v === "string" && v.trim())) {
      return new Response(JSON.stringify({success:false,error:"Please complete all fields and security verification."}), {status:400,headers:{...corsHeaders,"Content-Type":"application/json"}});
    }

    const secret = Deno.env.get("TURNSTILE_SECRET_KEY");
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!secret || !supabaseUrl || !serviceKey) throw new Error("Server configuration is incomplete.");

    const verify = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method:"POST",
      headers:{"Content-Type":"application/x-www-form-urlencoded"},
      body:new URLSearchParams({secret, response:captchaToken})
    });
    const captcha = await verify.json();
    if (!captcha.success) return new Response(JSON.stringify({success:false,error:"Security verification failed. Please try again."}), {status:400,headers:{...corsHeaders,"Content-Type":"application/json"}});

    const admin = createClient(supabaseUrl, serviceKey);
    const { error } = await admin.from("enquiries").insert({
      name:name.trim(), email:email.trim(), phone:phone.trim(),
      interest:interest.trim(), message:message.trim(), status:"New"
    });
    if (error) throw error;
    return new Response(JSON.stringify({success:true}), {status:200,headers:{...corsHeaders,"Content-Type":"application/json"}});
  } catch (err) {
    console.error("save-enquiry:", err);
    return new Response(JSON.stringify({success:false,error:"Unable to save enquiry right now."}), {status:500,headers:{...corsHeaders,"Content-Type":"application/json"}});
  }
});
