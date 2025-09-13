import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://your-project.supabase.co';
const supabaseKey = 'your-anon-key';

export const supabase = createClient(supabaseUrl, supabaseKey);

// Mock data for demonstration
export const mockMenuItems = [
  {
    id: '1',
    name: 'Chicken Burger',
    price: 150,
    description: 'Juicy chicken patty with fresh vegetables',
    category: 'Burgers',
    image_url: 'https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg',
    is_available: true,
    created_at: new Date().toISOString()
  },
  {
    id: '2',
    name: 'Margherita Pizza',
    price: 200,
    description: 'Classic pizza with tomato sauce, mozzarella and basil',
    category: 'Pizza',
    image_url: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg',
    is_available: true,
    created_at: new Date().toISOString()
  },
  {
    id: '3',
    name: 'Chicken Biryani',
    price: 180,
    description: 'Aromatic basmati rice with tender chicken pieces',
    category: 'Rice',
    image_url: 'https://images.pexels.com/photos/11220209/pexels-photo-11220209.jpeg',
    is_available: true,
    created_at: new Date().toISOString()
  },
  {
    id: '4',
    name: 'Cold Coffee',
    price: 80,
    description: 'Refreshing iced coffee with whipped cream',
    category: 'Beverages',
    image_url: 'https://images.pexels.com/photos/302896/pexels-photo-302896.jpeg',
    is_available: true,
    created_at: new Date().toISOString()
  },
  {
    id: '5',
    name: 'Veg Sandwich',
    price: 90,
    description: 'Grilled sandwich with fresh vegetables and cheese',
    category: 'Sandwiches',
    image_url: 'https://images.pexels.com/photos/1095550/pexels-photo-1095550.jpeg',
    is_available: true,
    created_at: new Date().toISOString()
  },
  {
    id: '6',
    name: 'Chocolate Shake',
    price: 120,
    description: 'Rich chocolate milkshake with ice cream',
    category: 'Beverages',
    image_url: 'https://images.pexels.com/photos/103566/pexels-photo-103566.jpeg',
    is_available: false,
    created_at: new Date().toISOString()
  }
];

export const mockOrders: any[] = [];
export const mockUsers: any[] = [];