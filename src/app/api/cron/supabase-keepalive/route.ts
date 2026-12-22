import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret) {
    return NextResponse.json({ error: "CRON_SECRET is not configured." }, { status: 503 });
  }

  if (request.headers.get("authorization") !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!supabaseUrl || !supabaseAnonKey) {
    return NextResponse.json(
      { error: "Supabase environment variables are not configured." },
      { status: 503 },
    );
  }

  const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  try {
    const { error } = await supabase.from("guestbook_entries").select("id").limit(1);
    if (error) {
      console.error("Supabase keepalive query failed.", error);
      return NextResponse.json({ error: "Supabase keepalive query failed." }, { status: 502 });
    }
  } catch (error) {
    console.error("Unable to reach Supabase for keepalive.", error);
    return NextResponse.json({ error: "Unable to reach Supabase." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
