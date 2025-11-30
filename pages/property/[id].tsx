import { PROPERTYLISTINGSAMPLE } from "@/constants/index";
import PropertyDetail from "@/components/property/PropertyDetail";
import { useRouter } from "next/router";

export default function PropertyPage() {
  const router = useRouter();
  const { id } = router.query;

  if (!id) {
    return <p className="p-6">Loading...</p>;
  }

  const property = PROPERTYLISTINGSAMPLE.find(
    (item) => item.name === id || item.id === id
  );

  if (!property) {
    return <p className="p-6">Property not found</p>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <PropertyDetail property={property} />
    </div>
  );
}
