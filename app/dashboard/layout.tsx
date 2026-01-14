import { ReactNode } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/libs/next-auth";
import config from "@/config";
import User from "@/models/User";
import connectMongo from "@/libs/mongoose";

export default async function LayoutPrivate({
  children,
}: {
  children: ReactNode;
}) {
  const session = await auth();

  if (!session) {
    redirect(config.auth.loginUrl);
  }

  // Check for access permission
  await connectMongo();
  const user = await User.findById(session.user.id);

  if (process.env.NODE_ENV !== "development" && !user?.hasAccess) {
    // In production, require payment
    // You could redirect to a specific "upgrade" page, or back to pricing with a query param
    redirect("/#pricing");
  }

  return <>{children}</>;
}
