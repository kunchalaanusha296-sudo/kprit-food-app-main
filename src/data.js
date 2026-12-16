
export const dishes = [
  // Vegetarian dishes
  { id: 1, name: 'Paneer Butter Masala', price: 189, category: 'veg', tag: 'Bestseller', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800' },
  { id: 2, name: 'Veg Biryani', price: 159, category: 'veg', tag: 'Popular', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=800' },
  { id: 3, name: 'Masala Dosa', price: 99, category: 'veg', tag: 'South Indian', image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=800' },
  { id: 4, name: 'Margherita Pizza', price: 229, category: 'veg', tag: 'Cheesy', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800' },
  { id: 9, name: 'Chole Bhature', price: 139, category: 'veg', tag: 'North Indian', image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=800' },
  { id: 10, name: 'Paneer Tikka', price: 199, category: 'veg', tag: 'Tandoori', image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=800' },
  { id: 11, name: 'Aloo Paratha', price: 89, category: 'veg', tag: 'Comfort food', image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=800' },
  { id: 12, name: 'Idli Sambar', price: 79, category: 'veg', tag: 'South Indian', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800' },
  { id: 13, name: 'Pav Bhaji', price: 119, category: 'veg', tag: 'Mumbai special', image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=800' },
  { id: 14, name: 'Veg Fried Rice', price: 149, category: 'veg', tag: 'Indo-Chinese', image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800' },
  { id: 15, name: 'Veg Hakka Noodles', price: 139, category: 'veg', tag: 'Indo-Chinese', image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=800' },
  { id: 16, name: 'Mushroom Masala', price: 179, category: 'veg', tag: 'Chef special', image: 'https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?w=800' },

  // Non-vegetarian dishes
  { id: 5, name: 'Chicken Biryani', price: 229, category: 'nonveg', tag: 'Bestseller', image: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=800' },
  { id: 6, name: 'Chicken 65', price: 199, category: 'nonveg', tag: 'Spicy', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800' },
  { id: 7, name: 'Grilled Chicken', price: 279, category: 'nonveg', tag: 'Chef special', image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=800' },
  { id: 8, name: 'Fish Fry', price: 249, category: 'nonveg', tag: 'Coastal', image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800' },
  { id: 17, name: 'Mutton Biryani', price: 299, category: 'nonveg', tag: 'Royal favourite', image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800' },
  { id: 18, name: 'Butter Chicken', price: 259, category: 'nonveg', tag: 'Creamy special', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800' },
  { id: 19, name: 'Chicken Tikka', price: 229, category: 'nonveg', tag: 'Tandoori', image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800' },
  { id: 20, name: 'Egg Curry', price: 149, category: 'nonveg', tag: 'Homestyle', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800' },
  { id: 21, name: 'Prawn Fry', price: 279, category: 'nonveg', tag: 'Coastal special', image: 'https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?w=800' },
  { id: 22, name: 'Fish Curry', price: 229, category: 'nonveg', tag: 'Traditional', image: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=800' },
  { id: 23, name: 'Chicken Seekh Kebab', price: 239, category: 'nonveg', tag: 'Grilled', image: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?w=800' },
  { id: 24, name: 'Chicken Fried Rice', price: 179, category: 'nonveg', tag: 'Indo-Chinese', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800' },

  // Desserts
  { id: 25, name: 'Gulab Jamun', price: 89, category: 'dessert', tag: 'Bestseller', image: 'https://upload.wikimedia.org/wikipedia/commons/a/ab/Gulab_jamun_dessert.jpg' },
  { id: 26, name: 'Rasmalai', price: 109, category: 'dessert', tag: 'Popular', image: 'https://upload.wikimedia.org/wikipedia/commons/9/92/Rasmalai_Dessert.jpg' },
  { id: 27, name: 'Chocolate Brownie', price: 129, category: 'dessert', tag: 'Chocolate special', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800' },
  { id: 28, name: 'Ice Cream', price: 79, category: 'dessert', tag: 'Cold favourite', image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800' },
  { id: 29, name: 'Cheesecake', price: 149, category: 'dessert', tag: 'Chef special', image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=800' },
  { id: 30, name: 'Chocolate Cake', price: 119, category: 'dessert', tag: 'Sweet treat', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800' },

  // Drinks
  { id: 31, name: 'Strawberry Milkshake', price: 99, category: 'drink', tag: 'Popular', image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800' },
  { id: 32, name: 'Chocolate Milkshake', price: 109, category: 'drink', tag: 'Bestseller', image: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?w=800' },
  { id: 33, name: 'Cold Coffee', price: 89, category: 'drink', tag: 'Refreshing', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800' },
  { id: 34, name: 'Fresh Orange Juice', price: 79, category: 'drink', tag: 'Fresh', image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=800' },
  { id: 35, name: 'Mango Milkshake', price: 99, category: 'drink', tag: 'Seasonal', image: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=800' },
  { id: 36, name: 'Lemon Juice', price: 49, category: 'drink', tag: 'Refreshing', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=800' },
];

