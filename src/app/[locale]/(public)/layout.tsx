import { Footer, PublicHeader } from "@/features/shell";

export default function PublicLayout({ children }: LayoutProps<"/[locale]">) {
  return (
    <>
      <PublicHeader />
      {children}
      <Footer />
    </>
  );
}
