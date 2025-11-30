import { PropertyProps } from "@/interfaces/index";

export const PROPERTYLISTINGSAMPLE: PropertyProps[] = [
  {
    id: "Modern Loft in City Center",
    name: "Modern Loft in City Center",
    rating: 4.8,
    address: {
      city: "Casablanca",
      country: "Morocco",
      line1: "Boulevard d'Anfa",
    },
    image: "/images/properties/loft-1-main.jpg",
    images: [
      "/images/properties/loft-1-main.jpg",
      "/images/properties/loft-1-2.jpg",
      "/images/properties/loft-1-3.jpg",
      "/images/properties/loft-1-4.jpg",
    ],
    description:
      "A bright and modern loft in the heart of the city, perfect for digital nomads and weekend getaways.",
    category: [
      "Wi‑Fi",
      "Air conditioning",
      "Kitchen",
      "Free parking",
      "Washer",
      "Workspace",
    ],
    price: 90,
    reviews: [
      {
        id: 1,
        name: "Sarah M.",
        avatar: "/images/avatars/user-1.jpg",
        rating: 5,
        comment:
          "Amazing place! Super clean and close to everything. The host was very responsive.",
        date: "2025-05-12",
      },
      {
        id: 2,
        name: "Omar K.",
        avatar: "/images/avatars/user-2.jpg",
        rating: 4,
        comment:
          "Great location and stylish loft. It can be a bit noisy at night but overall a good stay.",
        date: "2025-04-03",
      },
    ],
  },
  {
    id: "Beachfront Apartment",
    name: "Beachfront Apartment",
    rating: 4.6,
    address: {
      city: "Agadir",
      country: "Morocco",
      line1: "Corniche Seaside",
    },
    image: "/images/properties/beach-1-main.jpg",
    images: [
      "/images/properties/beach-1-main.jpg",
      "/images/properties/beach-1-2.jpg",
      "/images/properties/beach-1-3.jpg",
      "/images/properties/beach-1-4.jpg",
    ],
    description:
      "Wake up to the sound of waves in this cozy beachfront apartment, ideal for couples and families.",
    category: [
      "Sea view",
      "Balcony",
      "Wi‑Fi",
      "Free parking",
      "Kitchen",
      "Pool access",
    ],
    price: 120,
    reviews: [
      {
        id: 1,
        name: "Leila B.",
        avatar: "/images/avatars/user-3.jpg",
        rating: 5,
        comment:
          "The view is incredible! We really enjoyed our mornings on the balcony.",
        date: "2025-03-21",
      },
      {
        id: 2,
        name: "James T.",
        avatar: "/images/avatars/user-4.jpg",
        rating: 4,
        comment:
          "Nice apartment and very close to the beach. Could use a few more kitchen tools.",
        date: "2025-02-10",
      },
    ],
  },
];
