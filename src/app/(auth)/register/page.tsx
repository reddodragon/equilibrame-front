import { AuthForm } from "@/components/auth/auth-form";

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ for?: string }>;
}) {
  const params = await searchParams;
  return (
    <AuthForm audience={params.for === "reseller" ? "reseller" : undefined} mode="register" />
  );
}
