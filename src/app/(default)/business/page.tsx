import { Business, businessMetadata } from "./Business";

export const metadata = businessMetadata();

export default function Page() {
  return <Business />;
}
