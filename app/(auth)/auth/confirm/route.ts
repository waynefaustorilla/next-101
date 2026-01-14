import { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { client } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type");
  const next = searchParams.get("next") ?? "/";
  const redirectTo = request.nextUrl.clone();

  redirectTo.pathname = next;

  redirectTo.searchParams.delete("token_hash");
  redirectTo.searchParams.delete("type");

  if (!tokenHash || !type) {
    redirectTo.pathname = "/error";
    return NextResponse.redirect(redirectTo);
  }

  const { error } = await client.auth.verifyOtp({ token_hash: tokenHash, type: type as "signup" | "magiclink" | "recovery" });

  if (error) {
    redirectTo.pathname = "/error";
    return NextResponse.redirect(redirectTo);
  }

  // Add message for UI to display after successful authentication
  redirectTo.searchParams.delete("next");
  redirectTo.searchParams.set("message", "check-email");
  return NextResponse.redirect(redirectTo);
}