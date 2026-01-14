import ButtonAccount from "@/components/ButtonAccount";
import { auth } from "@/libs/next-auth";

export const dynamic = "force-dynamic";

export default async function Dashboard() {
  const session = await auth();

  return (
    <main className="min-h-screen p-8 pb-24 bg-base-100">
      <section className="max-w-xl mx-auto space-y-8">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-extrabold">Dashboard</h1>
          <ButtonAccount />
        </div>

        <div className="alert alert-success">
          <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          <span>Welcome back, {session?.user?.name || "User"}! You have full access to the product.</span>
        </div>

        <div className="card bg-base-200 p-6">
          <h2 className="text-xl font-bold mb-4">Your Product</h2>
          <p>This is where your protected content goes. Only paid users can see this.</p>
        </div>
      </section>
    </main>
  );
}
