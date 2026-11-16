import { auth } from "@/lib/auth";
import { ReactNode } from "react";
import { redirect } from "next/navigation";

interface PrivateLayoutProps {
  children: ReactNode;
}

export default async function PrivateLayout({ children }: PrivateLayoutProps) {
  const session = await auth();

  if (!session || !session.user) {
    redirect("/sign-in");
  }

  return <div>{children}</div>;
}
