import { AuthForm } from "@/components/AuthForm";
import { PageHero } from "@/components/PageHero";
import { safeNextPath } from "@/lib/customers";

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; email?: string }>;
}) {
  const { next, email } = await searchParams;
  const nextPath = safeNextPath(next);
  return (
    <>
      <PageHero
        title="CREATE ACCOUNT"
        subtitle="We only take payment from a logged-in account so we can verify the payer, stop fraud, and follow up if something goes wrong."
      />
      <div className="mx-auto max-w-md px-4 py-12 sm:px-6">
        <AuthForm mode="register" nextPath={nextPath} defaultEmail={email} />
      </div>
    </>
  );
}
