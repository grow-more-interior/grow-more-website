import { pages } from "../data/rewrite";
import { createMetadata } from "../seo";

export const metadata = createMetadata({ ...pages["/projects"], path: "/projects" });

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
