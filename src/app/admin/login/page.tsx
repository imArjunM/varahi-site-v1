import { LoginForm } from "@/components/admin/LoginForm";
import { Wordmark } from "@/components/shared/Wordmark";
import { DEMO_ADMIN } from "@/data/mock-data";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return (
    <div className="grid min-h-dvh place-items-center px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <Wordmark size="lg" />
          <p className="mt-3 text-sm text-charcoal/60">Shop admin</p>
        </div>
        <LoginForm next={next} demo={DEMO_ADMIN} />
      </div>
    </div>
  );
}
