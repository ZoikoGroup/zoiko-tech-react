import {
  LocalHero,
  LocalCommerceSections,
  LocalCommerceStrip,
  CommerceSections,
} from "@/components/customer-local-commerce";

export default function CustomerLocalCommercePage() {
  return (
    <main>
      <LocalHero />
      <LocalCommerceSections />
      <LocalCommerceStrip />
      <CommerceSections />
    </main>
  );
}
