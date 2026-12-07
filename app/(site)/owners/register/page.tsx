import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { OwnerAuthForm } from "@/components/OwnerAuthForm";

export default async function OwnerRegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  const nextPath = next?.startsWith("/") ? next : "/owners";

  return (
    <>
      <PageHero
        title="REGISTER AS AN OWNER"
        subtitle="Create a partner account, then submit your vehicle for Kumusha agent review before it goes live."
      />
      <div className="mx-auto max-w-md px-4 py-12 sm:px-6">
        <OwnerAuthForm mode="register" nextPath={nextPath} />
        <p className="mt-6 text-center text-sm text-muted">
          Prefer to browse hire cars?{" "}
          <Link href="/vehicles" className="font-semibold text-navy underline">
            View fleet
          </Link>
        </p>
      </div>
    </>
  );
}
