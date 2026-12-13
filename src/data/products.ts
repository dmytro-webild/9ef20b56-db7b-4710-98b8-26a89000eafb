export interface Product {
  id: string;
  title: string;
  category: string;
  price: string;
  description: string;
  fullDescription: string;
  details: string[];
  imageSrc: string;
  imageAlt: string;
  additionalImages?: string[];
  meta?: string;
  href: string;
}

export const productsData: Product[] = [
  {
    id: "tiarre-hawaii-flower-pattern-dress",
    title: "Tiarre Hawaii One Size Flower Pattern Dress",
    category: "Dresses & Tropical Wear",
    price: "$89.00",
    description: "Beautiful summer flower pattern dress with a relaxed, comfortable silhouette in vibrant floral print.",
    fullDescription: "Crafted for sun-soaked days and tropical getaways, this Tiarre Hawaii One Size Flower Pattern Dress offers effortless elegance and ultimate comfort. Featuring lightweight breathable fabric, dynamic watercolor floral patterns, and a flexible fit that gracefully flatters all body types.",
    details: [
      "One Size fits most (Small to Large)",
      "Lightweight, breathable 100% rayon fabric",
      "Hand wash cold & line dry",
      "Designed in Hawaii for resort and everyday wear",
      "Elasticized comfortable neckline & flattering silhouette"
    ],
    imageSrc: "https://img.b2bpic.net/free-vector/watercolor-hawaiian-shirt-pattern-design_23-2149504064.jpg",
    imageAlt: "Tiarre Hawaii One Size Flower Pattern Dress",
    additionalImages: [
      "https://img.b2bpic.net/free-vector/watercolor-hawaiian-shirt-pattern-design_23-2149504064.jpg",
      "https://img.b2bpic.net/free-vector/colorful-watercolor-tropical-pattern_23-2147886786.jpg"
    ],
    meta: "$89.00",
    href: "/product/tiarre-hawaii-flower-pattern-dress"
  },
  {
    id: "hombre-tye-dye-mini-tiarre-hawaii",
    title: "Hombre Tye Dye Mini One Size Tiarre Hawaii",
    category: "Mini Dresses",
    price: "$89.00",
    description: "Signature Tiarre Hawaii mini dress crafted with soft ombre tie-dye coloring.",
    fullDescription: "Turn heads with this signature Tiarre Hawaii mini dress featuring a soft ombre tie-dye pattern. Designed with a loose, playful silhouette that moves gracefully, it is a staple piece for summer days, beach outings, or evening resort wear.",
    details: [
      "Signature Ombre Tie-Dye gradient",
      "One Size easy-fit construction",
      "Soft-touch premium rayon blend",
      "Available in-store in Coral Springs & online",
      "Pair with gold-studded jelly sandals for a complete outfit"
    ],
    imageSrc: "https://jatemclothing.com/cdn/shop/files/IMG_9287_1512x.jpg?v=1732917849&_wi=1",
    imageAlt: "Hombre Tye Dye Mini One Size Tiarre Hawaii",
    additionalImages: [
      "https://jatemclothing.com/cdn/shop/files/IMG_9287_1512x.jpg?v=1732917849&_wi=1",
      "https://jatemclothing.com/cdn/shop/files/Jatem_Boutique_Womens_Fashion_Store_Coral_Springs_FL_530x530.png?v=1754578759"
    ],
    meta: "$89.00",
    href: "/product/hombre-tye-dye-mini-tiarre-hawaii"
  },
  {
    id: "tiarre-hawaii-ombre-pink-white-beige",
    title: "Tiarre Hawaii One Size Ombre Pink, White & Beige",
    category: "Maxi Dresses",
    price: "$129.00",
    description: "Elegant full-length Tiarre Hawaii dress featuring a gradient of soft pink, white, and beige tones.",
    fullDescription: "Radiate effortless glamour in this full-length Tiarre Hawaii maxi dress. Featuring a soothing blend of pink, white, and beige tones in a seamless ombre effect, this dress is crafted for romantic dinners, vacations, and sunset events.",
    details: [
      "Full-length maxi cut with delicate tiering",
      "Hand-dyed Ombre gradient in pink, white, & beige",
      "Elasticized strapless bust line",
      "One Size versatile fit",
      "Ultra-lightweight drape"
    ],
    imageSrc: "https://jatemclothing.com/cdn/shop/files/IMG_9287_1512x.jpg?v=1732917849&_wi=1",
    imageAlt: "Tiarre Hawaii One Size Ombre Pink, White & Beige Dress",
    additionalImages: [
      "https://jatemclothing.com/cdn/shop/files/IMG_9287_1512x.jpg?v=1732917849&_wi=1",
      "https://jatemclothing.com/cdn/shop/files/2015-12-19_18.55.24_1600x.jpg?v=1613663286"
    ],
    meta: "$129.00",
    href: "/product/tiarre-hawaii-ombre-pink-white-beige"
  },
  {
    id: "black-and-white-flower-pattern-set",
    title: "Black and White Flower Pattern Set",
    category: "Matching Sets",
    price: "$65.00",
    description: "Flowered pattern black and white matching top and bottom set (Small, Medium, Large).",
    fullDescription: "Elevate your daily style with this chic black and white floral matching set. Designed for coordinated elegance, the top and bottoms can be worn together for a high-impact statement or styled separately with your favorite wardrobe basics.",
    details: [
      "Includes matching top and tailored bottom",
      "Available in Small, Medium, and Large",
      "Soft stretch-cotton blend",
      "High-contrast monochrome floral print",
      "Breathable fabric suitable for any season"
    ],
    imageSrc: "https://img.b2bpic.net/free-vector/collection-simple-pattern-vectors-illustration_53876-61847.jpg",
    imageAlt: "Black and White Flower Pattern Set",
    additionalImages: [
      "https://img.b2bpic.net/free-vector/collection-simple-pattern-vectors-illustration_53876-61847.jpg"
    ],
    meta: "$65.00",
    href: "/product/black-and-white-flower-pattern-set"
  },
  {
    id: "jelly-sandals-black-and-nude",
    title: "Jelly Sandals - Black and Nude Colors",
    category: "Footwear",
    price: "$29.00",
    description: "Chic waterproof jelly sandals detailed with pyramid gold studs, available in black and nude.",
    fullDescription: "Combine practical waterproof design with high-end designer flair. These jelly sandals feature shiny pyramid gold studs along the straps, making them ideal for pool days, beach strolls, or pairing with your favorite Tiarre Hawaii dresses.",
    details: [
      "Waterproof & flexible jelly material",
      "Pyramid gold-tone stud accents",
      "Available in classic Black and subtle Nude",
      "Non-slip molded footbed",
      "True to size fit (Sizes 6-10)"
    ],
    imageSrc: "https://jatemclothing.com/cdn/shop/products/Jelly_Sandals_Gold_Studs_300x300.jpg?v=1754510694&_wi=1",
    imageAlt: "Jelly Sandals Gold Studs in Black and Nude",
    additionalImages: [
      "https://jatemclothing.com/cdn/shop/products/Jelly_Sandals_Gold_Studs_300x300.jpg?v=1754510694&_wi=1"
    ],
    meta: "$29.00",
    href: "/product/jelly-sandals-black-and-nude"
  },
  {
    id: "casual-wear-everyday-essentials",
    title: "Casual Wear & Everyday Essentials",
    category: "Casual Tops & Denim",
    price: "New Arrivals Weekly",
    description: "Weekly arrivals of casual tops, shorts, jeans, laid-back dresses, and comfortable daywear.",
    fullDescription: "Explore our curated collection of casual wear essentials. From buttery-soft everyday tees and tops to comfortable denim shorts and daywear dresses, Jatem Boutique brings fresh new arrivals every single week to keep your wardrobe stylish.",
    details: [
      "Fresh stock arriving every week",
      "Tops, bottoms, denim, and relaxed dresses",
      "Available in sizes XS through XL",
      "Casual chic styling for Coral Springs weather"
    ],
    imageSrc: "https://jatemclothing.com/cdn/shop/files/IMG_9287_1512x.jpg?v=1732917849",
    imageAlt: "Casual Wear & Everyday Essentials Collection",
    additionalImages: [
      "https://jatemclothing.com/cdn/shop/files/IMG_9287_1512x.jpg?v=1732917849"
    ],
    meta: "New Arrivals Weekly",
    href: "/product/casual-wear-everyday-essentials"
  },
  {
    id: "evening-wear-formal-dresses",
    title: "Evening Wear & Formal Dresses",
    category: "Evening Wear",
    price: "In-Store & Online",
    description: "Glamorous evening dresses, cocktail gowns, and special holiday event attire.",
    fullDescription: "Make an unforgettable entrance at your next special event. Our evening wear collection features elegant cocktail dresses, floor-length gowns, and seasonal holiday outfits styled to make you look and feel extraordinary.",
    details: [
      "Cocktail gowns, evening dresses, and formal sets",
      "Luxe fabrics, velvet touches, and subtle shimmer",
      "Personal in-store styling at Coral Springs store",
      "Perfect for galas, weddings, and party events"
    ],
    imageSrc: "https://jatemclothing.com/cdn/shop/files/2015-12-19_18.55.24_1600x.jpg?v=1613663286&_wi=2",
    imageAlt: "Evening Wear & Formal Dresses Collection",
    additionalImages: [
      "https://jatemclothing.com/cdn/shop/files/2015-12-19_18.55.24_1600x.jpg?v=1613663286&_wi=2"
    ],
    meta: "In-Store & Online",
    href: "/product/evening-wear-formal-dresses"
  },
  {
    id: "handbags-purses-clutches",
    title: "Handbags, Purses & Clutches",
    category: "Accessories & Bags",
    price: "Boutique Exclusive",
    description: "Trendy handbags, woven totes, chic clutches, and stylish purses to complete any look.",
    fullDescription: "Complete your outfit with our hand-selected boutique handbags. Whether you need a woven straw tote for a sunny afternoon or a chic clutch for evening dinners, we carry unique purses crafted to elevate any outfit.",
    details: [
      "Woven totes, structured crossbody bags, & metallic clutches",
      "High-quality zippers & gold accent hardware",
      "Curated boutique releases",
      "Matches all Jatem clothing collections"
    ],
    imageSrc: "https://jatemclothing.com/cdn/shop/files/Jatem_Boutique_Womens_Fashion_Store_Coral_Springs_FL_530x530.png?v=1754578759",
    imageAlt: "Handbags, Purses & Clutches Collection",
    additionalImages: [
      "https://jatemclothing.com/cdn/shop/files/Jatem_Boutique_Womens_Fashion_Store_Coral_Springs_FL_530x530.png?v=1754578759"
    ],
    meta: "Boutique Exclusive",
    href: "/product/handbags-purses-clutches"
  },
  {
    id: "jatem-store-gift-card",
    title: "Jatem Store Gift Card",
    category: "Gift Cards",
    price: "From $25.00",
    description: "The ideal gift for brick and mortar store shopping at our Coral Springs, FL retail location.",
    fullDescription: "Give the gift of fashion with a Jatem Boutique Gift Card. Perfect for birthdays, holidays, or special celebrations, allowing your loved ones to enjoy a personalized shopping experience in our Coral Springs boutique.",
    details: [
      "Selectable denominations: $25, $50, $100, $200",
      "Valid for all retail inventory at our Coral Springs location",
      "No expiration date",
      "Physical card available for in-store pickup or gift presentation"
    ],
    imageSrc: "https://img.b2bpic.net/free-photo/beautiful-gift-voucher-with-decoration_23-2149243853.jpg",
    imageAlt: "Beautiful gift voucher with decoration",
    additionalImages: [
      "https://jatemclothing.com/cdn/shop/files/File_Jun_14_3_29_31_PM_1200x1200.jpeg?v=1613695267"
    ],
    meta: "From $25.00",
    href: "/product/jatem-store-gift-card"
  },
  {
    id: "colorful-watercolor-tropical-pattern",
    title: "Colorful Watercolor Tropical Pattern Design",
    category: "Boutique Designs",
    price: "$95.00",
    description: "Vibrant watercolor tropical floral motif printed on lightweight luxury resort fabric.",
    fullDescription: "Expressive watercolor tropical botanical artwork rendered on luxurious resortwear fabric. This boutique design item captures the vibrant spirit of South Florida with rich greens, corals, and tropical florals.",
    details: [
      "Exclusive watercolor tropical art print",
      "Breathable luxury resort fabric",
      "Relaxed vacation fit",
      "Boutique showcase design"
    ],
    imageSrc: "https://img.b2bpic.net/free-vector/colorful-watercolor-tropical-pattern_23-2147886786.jpg",
    imageAlt: "Colorful watercolor tropical pattern design",
    additionalImages: [
      "https://img.b2bpic.net/free-vector/colorful-watercolor-tropical-pattern_23-2147886786.jpg"
    ],
    meta: "$95.00",
    href: "/product/colorful-watercolor-tropical-pattern"
  },
  {
    id: "jatem-boutique-coral-springs-store-display",
    title: "Jatem Boutique Coral Springs Store Display",
    category: "Boutique Showcase",
    price: "Visit In-Store",
    description: "Our physical retail display at 6240 Coral Ridge Drive #108, Coral Springs, FL.",
    fullDescription: "Experience the warm, homey, and welcoming atmosphere of Jatem Boutique in Coral Springs, FL. Browse our full physical inventory of dresses, sets, footwear, and accessories with assistance from our friendly boutique team.",
    details: [
      "Address: 6240 Coral Ridge Drive Ste #108, Coral Springs, FL 33076",
      "Store Hours: Mon-Sat 10am-8pm, Sun 11am-5pm",
      "Phone: 954.755.7375",
      "Personalized styling sessions and VIP shopping events"
    ],
    imageSrc: "https://jatemclothing.com/cdn/shop/files/IMG_9287_1512x.jpg?v=1732917849&_wi=2",
    imageAlt: "Jatem Boutique Coral Springs Store Display",
    additionalImages: [
      "https://jatemclothing.com/cdn/shop/files/IMG_9287_1512x.jpg?v=1732917849&_wi=2"
    ],
    meta: "Visit In-Store",
    href: "/product/jatem-boutique-coral-springs-store-display"
  }
];

export function getProductById(id: string): Product | undefined {
  return productsData.find((p) => p.id === id);
}
