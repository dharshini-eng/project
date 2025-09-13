export interface User {
  id: string;
  email: string;
  college_id?: string;
  mobile?: string;
  role: 'student' | 'staff';
  name: string;
  created_at: string;
}

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  image_url: string;
  is_available: boolean;
  created_at: string;
}

export interface CartItem {
  menu_item: MenuItem;
  quantity: number;
}

export interface Order {
  id: string;
  user_id: string;
  queue_number: number;
  total_amount: number;
  payment_method: 'upi' | 'wallet' | 'cod';
  payment_status: 'pending' | 'completed' | 'failed';
  order_status: 'placed' | 'preparing' | 'ready' | 'completed' | 'cancelled';
  delivery_charges: number;
  items: OrderItem[];
  created_at: string;
  updated_at: string;
  user?: {
    name: string;
    college_id: string;
    mobile: string;
  };
}

export interface OrderItem {
  id: string;
  order_id: string;
  menu_item_id: string;
  quantity: number;
  price: number;
  menu_item?: MenuItem;
}

export interface QueueSettings {
  id: string;
  is_paused: boolean;
  current_serving: number;
  estimated_wait_time: number;
}