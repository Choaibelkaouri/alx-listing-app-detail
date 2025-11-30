import { PropertyProps } from "@/interfaces/index";
import BookingSection from "@/components/property/BookingSection";
import ReviewSection from "@/components/property/ReviewSection";
import { useState } from "react";

type TabKey = "offer" | "reviews" | "host";

const PropertyDetail: React.FC<{ property: PropertyProps }> = ({ property }) => {
  const [activeTab, setActiveTab] = useState<TabKey>("offer");

  const renderTabContent = () => {
    switch (activeTab) {
      case "offer":
        return (
          <p className="text-gray-700 leading-relaxed">
            {property.description}
          </p>
        );
      case "reviews":
        return <ReviewSection reviews={property.reviews} />;
      case "host":
        return (
          <p className="text-gray-700 leading-relaxed">
            Your host is an experienced superhost who is dedicated to making
            your stay as smooth and enjoyable as possible. They are available
            throughout your stay for any questions or local tips you may need.
          </p>
        );
      default:
        return null;
    }
  };

  return (
    <div className="container mx-auto px-4 py-6 lg:py-10">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
          {property.name}
        </h1>
        <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600">
          <span className="inline-flex items-center gap-1">
            <span className="text-yellow-500 text-base">★</span>
            <span className="font-semibold">{property.rating.toFixed(1)}</span>
          </span>
          <span>•</span>
          <span>
            {property.address.city}, {property.address.country}
          </span>
        </div>
      </div>

      {/* Image Grid */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-3 md:gap-4">
        <div className="md:col-span-2 row-span-2">
          <img
            src={property.images?.[0] || property.image}
            alt={property.name}
            className="w-full h-64 md:h-full object-cover rounded-xl"
          />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-2 gap-3 md:gap-4 md:col-span-2">
          {property.images?.slice(1, 5).map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`${property.name} image ${index + 2}`}
              className="w-full h-32 md:h-40 object-cover rounded-xl"
            />
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {/* Tabs */}
          <div className="border-b border-gray-200 mb-4">
            <nav className="-mb-px flex gap-6">
              <button
                onClick={() => setActiveTab("offer")}
                className={`py-2 text-sm font-medium border-b-2 ${
                  activeTab === "offer"
                    ? "border-gray-900 text-gray-900"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                What we offer
              </button>
              <button
                onClick={() => setActiveTab("reviews")}
                className={`py-2 text-sm font-medium border-b-2 ${
                  activeTab === "reviews"
                    ? "border-gray-900 text-gray-900"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                Reviews
              </button>
              <button
                onClick={() => setActiveTab("host")}
                className={`py-2 text-sm font-medium border-b-2 ${
                  activeTab === "host"
                    ? "border-gray-900 text-gray-900"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                About host
              </button>
            </nav>
          </div>

          {/* Tab Content */}
          <div className="mt-4">{renderTabContent()}</div>

          {/* Amenities */}
          <div className="mt-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-3">
              What this place offers
            </h2>
            <ul className="flex flex-wrap gap-3">
              {property.category.map((amenity, index) => (
                <li
                  key={index}
                  className="inline-flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-full text-sm text-gray-700"
                >
                  <span className="text-gray-500">•</span>
                  <span>{amenity}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Booking Section (sticky on desktop) */}
        <div className="lg:col-span-1">
          <div className="lg:sticky lg:top-24">
            <BookingSection price={property.price} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;
