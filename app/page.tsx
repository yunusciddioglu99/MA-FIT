import { getCurrentUserProfile } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function HomePage() {
  const profile = await getCurrentUserProfile();

  if (!profile) {
    redirect("/login");
  }

  redirect("/dashboard");
}
