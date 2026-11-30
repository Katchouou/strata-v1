import { StrataRoot } from "@/strata/root";

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <StrataRoot lang="en">{children}</StrataRoot>;
}
