import { AuthForm } from "@/components/AuthForm";
import { PageHero } from "@/components/PageHero";
import { safeNextPath } from "@/lib/customers";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; email?: string }>;
}) {
  const { next, email } = await searchParams;
  const nextPath = safeNextPath(next);
  return (
    <>
      <PageHero title="LOG IN" subtitle="Use the email on your booking to pay, track the hire, and message us about problems." />
      <div className="mx-auto max-w-md px-4 py-12 sm:px-6">
        <AuthForm mode="login" nextPath={nextPath} defaultEmail={email} />
      </div>
    </>
  );
}
