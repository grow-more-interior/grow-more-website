import { pages } from "../data/rewrite";
import { createMetadata } from "../seo";

export const metadata = createMetadata({ ...pages["/gallery"], path: "/gallery" });

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
