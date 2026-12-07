import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { OwnerAuthForm } from "@/components/OwnerAuthForm";

export default async function OwnerLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  const nextPath = next?.startsWith("/") ? next : "/owners";

  return (
    <>
      <PageHero
        title="OWNER LOGIN"
        subtitle="Partners who register cars with Kumusha Drive manage submissions and hire activity here."
      />
      <div className="mx-auto max-w-md px-4 py-12 sm:px-6">
        <OwnerAuthForm mode="login" nextPath={nextPath} />
        <p className="mt-6 text-center text-sm text-muted">
          Looking to hire a car instead?{" "}
          <Link href="/account/login" className="font-semibold text-navy underline">
            Customer login
          </Link>
        </p>
      </div>
    </>
  );
}
