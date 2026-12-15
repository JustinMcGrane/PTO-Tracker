import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

const OLD_HOST = "pto-tracker-wheat.vercel.app";
const NEW_HOST = "www.easytimeoff.com";

export async function proxy(request: NextRequest) {
  const host = request.headers.get("host");
  if (host === OLD_HOST) {
    const url = new URL(request.url);
    url.protocol = "https:";
    url.host = NEW_HOST;
    return NextResponse.redirect(url, 308);
  }

  return updateSession(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
