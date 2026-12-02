import { CategoryView } from "@/components/catalog/CategoryView";

export default async function SkinPage({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await params;
  return <CategoryView rootSlug="skin" slugs={slug} />;
}
