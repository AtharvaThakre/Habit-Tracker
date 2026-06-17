// import { auth } from "@/lib/auth";

// export default auth;

export const config = {
  matcher: ["/dashboard/:path*"],
};

// Skip auth for now per user request
export default function proxy() {
  return null;
}
