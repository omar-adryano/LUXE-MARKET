export const BRAND_STORES = [
  { name: 'Apple', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg' },
  { name: 'Samsung', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg' },
  { name: 'Xiaomi', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/29/Xiaomi_logo.svg' },
  { name: 'Lenovo', logo: 'https://upload.wikimedia.org/wikipedia/commons/b/b8/Lenovo_logo_2015.svg' },
  { name: 'ASUS', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2e/ASUS_Logo.svg' },
  { name: 'Logitech', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a2/Logitech_logo.svg' },
  { name: 'Nike', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg' },
  { name: 'Adidas', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/20/Adidas_Logo.svg' },
];

export const FEATURED_BRANDS_BLACK = [
  { name: 'Sony', image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&q=80' },
  { name: 'LG', image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&q=80' },
  { name: 'Dell', image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=400&q=80' },
  { name: 'HP', image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&q=80' },
  { name: 'Canon', image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&q=80' },
];

export const ROTATING_BANNERS_2 = [
  { id: 1, image: 'https://images.unsplash.com/photo-1607083206869-4c7672072395?auto=format&fit=crop&w=2400&q=80', title: 'Clearance Sale', subtitle: 'Up to 70% Off' },
  { id: 2, image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=2400&q=80', title: 'New Store Launch', subtitle: 'Explore top brands' },
  { id: 3, image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=2400&q=80', title: 'Exclusive Deals', subtitle: 'Members only prices' }
];

export const DETAILED_SECTIONS = [
  {
    id: 'electronics',
    title: 'Electronics',
    banner: 'https://images.unsplash.com/photo-1550009158-9fffc49a4e19?w=1200&h=300&fit=crop&q=80',
    tiles: [
      { name: 'Mobiles', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=200&q=80' },
      { name: 'Laptops', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200&q=80' },
      { name: 'Smart Watches', image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=200&q=80' },
      { name: 'Headphones', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&q=80' },
      { name: 'Gaming', image: 'https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?w=200&q=80' },
      { name: 'Cameras', image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=200&q=80' },
    ],
    keywords: ['phone', 'laptop', 'smart', 'watch', 'gaming', 'headphone', 'camera', 'electronic']
  },
  {
    id: 'mens-fashion',
    title: "Men's Fashion",
    banner: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1200&h=300&fit=crop&q=80',
    largeCards: true,
    tiles: [
      { name: 'Clothing', image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=400&q=80' },
      { name: 'Shoes', image: 'https://images.unsplash.com/photo-1614252339460-e1e40ee8be58?w=400&q=80' },
      { name: 'Watches', image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&q=80' },
      { name: 'Accessories', image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&q=80' }
    ],
    keywords: ['men fashion', 'men shirt', 'men shoe', 'men watch', 'men clothing']
  },
  {
    id: 'womens-fashion',
    title: "Women's Fashion",
    banner: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&h=300&fit=crop&q=80',
    largeCards: true,
    tiles: [
      { name: 'Clothing', image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400&q=80' },
      { name: 'Shoes', image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&q=80' },
      { name: 'Bags', image: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=400&q=80' },
      { name: 'Jewelry', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&q=80' }
    ],
    keywords: ['women fashion', 'women dress', 'women shoe', 'bag', 'jewelry']
  },
  {
    id: 'baby',
    title: 'Baby',
    banner: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=1200&h=300&fit=crop&q=80',
    tiles: [
      { name: 'Diapering', image: 'https://images.unsplash.com/photo-1522771930-78848d9293e8?w=200&q=80' },
      { name: 'Feeding', image: 'https://images.unsplash.com/photo-1570445300063-e38006e890cd?w=200&q=80' },
      { name: 'Strollers', image: 'https://images.unsplash.com/photo-1510166089176-b57564a5f7ee?w=200&q=80' },
      { name: 'Toys', image: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=200&q=80' }
    ],
    keywords: ['baby', 'diaper', 'stroller', 'infant']
  },
  {
    id: 'home-appliances',
    title: 'Home Appliances',
    banner: 'https://images.unsplash.com/photo-1558550186-50db5da1e2db?w=1200&h=300&fit=crop&q=80',
    tiles: [
      { name: 'Refrigerators', image: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=200&q=80' },
      { name: 'Washers', image: 'https://images.unsplash.com/photo-1626806787426-5910811b6325?w=200&q=80' },
      { name: 'Microwaves', image: 'https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=200&q=80' },
      { name: 'Vacuums', image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=200&q=80' }
    ],
    keywords: ['appliance', 'fridge', 'washer', 'vacuum', 'microwave']
  },
  {
    id: 'home-decor',
    title: 'Home Decor',
    banner: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1200&h=300&fit=crop&q=80',
    tiles: [
      { name: 'Lighting', image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=200&q=80' },
      { name: 'Wall Decor', image: 'https://images.unsplash.com/photo-1534349762230-e0cadf78f5da?w=200&q=80' },
      { name: 'Cushions', image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e6?w=200&q=80' },
      { name: 'Rugs', image: 'https://images.unsplash.com/photo-1536882240095-0379873feb4e?w=200&q=80' }
    ],
    keywords: ['decor', 'lamp', 'rug', 'cushion', 'wall']
  },
  {
    id: 'furniture',
    title: 'Furniture',
    banner: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&h=300&fit=crop&q=80',
    tiles: [
      { name: 'Sofas', image: 'https://images.unsplash.com/photo-1540574163026-643ea20d25b5?w=200&q=80' },
      { name: 'Beds', image: 'https://images.unsplash.com/photo-1505693314120-0d443867891c?w=200&q=80' },
      { name: 'Dining', image: 'https://images.unsplash.com/photo-1604578762246-41134e37f9cc?w=200&q=80' },
      { name: 'Storage', image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=200&q=80' }
    ],
    keywords: ['furniture', 'sofa', 'bed', 'chair', 'table']
  },
  {
    id: 'toys-games',
    title: 'Toys & Games',
    banner: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=1200&h=300&fit=crop&q=80',
    tiles: [
      { name: 'Action Figures', image: 'https://images.unsplash.com/photo-1593345474344-93ff5651c6ac?w=200&q=80' },
      { name: 'Board Games', image: 'https://images.unsplash.com/photo-1611891487122-2075bc951dda?w=200&q=80' },
      { name: 'Building', image: 'https://images.unsplash.com/photo-1585366119957-e9730b6d0f60?w=200&q=80' },
      { name: 'Educational', image: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=200&q=80' }
    ],
    keywords: ['toy', 'game', 'puzzle', 'lego', 'action figure']
  },
  {
    id: 'sports-outdoors',
    title: 'Sports & Outdoors',
    banner: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1200&h=300&fit=crop&q=80',
    tiles: [
      { name: 'Exercise', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=200&q=80' },
      { name: 'Cycling', image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=200&q=80' },
      { name: 'Camping', image: 'https://images.unsplash.com/photo-1504280390227-331ef290d140?w=200&q=80' },
      { name: 'Team Sports', image: 'https://images.unsplash.com/photo-1518605368461-1e1e38ced8f6?w=200&q=80' }
    ],
    keywords: ['sport', 'fitness', 'outdoor', 'bike', 'camp', 'gym']
  },
  {
    id: 'health-medical',
    title: 'Health & Nutrition / Medical Supplies',
    banner: 'https://images.unsplash.com/photo-1583324113626-70df0f4deaab?w=1200&h=300&fit=crop&q=80',
    tiles: [
      { name: 'Vitamins', image: 'https://images.unsplash.com/photo-1550572017-edb79ebdb336?w=200&q=80' },
      { name: 'Nutrition', image: 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=200&q=80' },
      { name: 'Monitors', image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=200&q=80' },
      { name: 'First Aid', image: 'https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=200&q=80' }
    ],
    keywords: ['medical', 'health', 'vitamin', 'protein', 'nutrition']
  },
  {
    id: 'automotive',
    title: 'Automotive',
    banner: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=1200&h=300&fit=crop&q=80',
    tiles: [
      { name: 'Car Care', image: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?w=200&q=80' },
      { name: 'Accessories', image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=200&q=80' },
      { name: 'Tools', image: 'https://images.unsplash.com/photo-1530906358829-e84b2769270f?w=200&q=80' },
      { name: 'Parts', image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=200&q=80' }
    ],
    keywords: ['car', 'auto', 'vehicle', 'motor']
  }
];
