import RewritePage, { rewriteMetadata } from "@/app/components/RewritePage";

export const metadata = rewriteMetadata("/projects/3bhk-apartment-kathmandu");
export default function Page() { return <RewritePage path="/projects/3bhk-apartment-kathmandu" />; }
