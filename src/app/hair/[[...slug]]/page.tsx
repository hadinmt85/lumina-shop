import { CategoryView } from "@/components/catalog/CategoryView";

export default async function HairPage({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await params;
  return <CategoryView rootSlug="hair" slugs={slug} />;
}
