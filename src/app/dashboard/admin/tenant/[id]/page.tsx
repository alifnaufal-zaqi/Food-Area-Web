import { DetailTenant } from "./_components/detail-tenant";

export default async function DetailTenantPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <DetailTenant id={id} />;
}
