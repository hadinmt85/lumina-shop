import { CategoryView } from "@/components/catalog/CategoryView";

export default async function CosmeticPage({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await params;
  return <CategoryView rootSlug="cosmetic" slugs={slug} />;
}
