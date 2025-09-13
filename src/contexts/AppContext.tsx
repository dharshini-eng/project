import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { User, MenuItem, Order, CartItem } from '../types';
import { mockMenuItems, mockOrders, mockUsers } from '../utils/supabase';

interface AppState {
  user: User | null;
  menuItems: MenuItem[];
  cart: CartItem[];
  orders: Order[];
  currentQueueNumber: number;
  queueSettings: {
    isPaused: boolean;
    currentServing: number;
    estimatedWaitTime: number;
  };
}

type AppAction = 
  | { type: 'SET_USER'; payload: User | null }
  | { type: 'SET_MENU_ITEMS'; payload: MenuItem[] }
  | { type: 'ADD_TO_CART'; payload: CartItem }
  | { type: 'REMOVE_FROM_CART'; payload: string }
  | { type: 'UPDATE_CART_QUANTITY'; payload: { id: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'ADD_ORDER'; payload: Order }
  | { type: 'UPDATE_ORDER_STATUS'; payload: { id: string; status: Order['order_status'] } }
  | { type: 'SET_ORDERS'; payload: Order[] }
  | { type: 'UPDATE_QUEUE_SETTINGS'; payload: Partial<AppState['queueSettings']> }
  | { type: 'INCREMENT_QUEUE_NUMBER' };

const initialState: AppState = {
  user: null,
  menuItems: mockMenuItems,
  cart: [],
  orders: mockOrders,
  currentQueueNumber: 1,
  queueSettings: {
    isPaused: false,
    currentServing: 1,
    estimatedWaitTime: 15
  }
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'SET_MENU_ITEMS':
      return { ...state, menuItems: action.payload };
    case 'ADD_TO_CART':
      const existingItemIndex = state.cart.findIndex(
        item => item.menu_item.id === action.payload.menu_item.id
      );
      if (existingItemIndex >= 0) {
        const updatedCart = [...state.cart];
        updatedCart[existingItemIndex].quantity += action.payload.quantity;
        return { ...state, cart: updatedCart };
      }
      return { ...state, cart: [...state.cart, action.payload] };
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter(item => item.menu_item.id !== action.payload)
      };
    case 'UPDATE_CART_QUANTITY':
      return {
        ...state,
        cart: state.cart.map(item =>
          item.menu_item.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item
        ).filter(item => item.quantity > 0)
      };
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    case 'ADD_ORDER':
      return {
        ...state,
        orders: [...state.orders, action.payload],
        currentQueueNumber: state.currentQueueNumber + 1
      };
    case 'UPDATE_ORDER_STATUS':
      return {
        ...state,
        orders: state.orders.map(order =>
          order.id === action.payload.id
            ? { ...order, order_status: action.payload.status, updated_at: new Date().toISOString() }
            : order
        )
      };
    case 'SET_ORDERS':
      return { ...state, orders: action.payload };
    case 'UPDATE_QUEUE_SETTINGS':
      return {
        ...state,
        queueSettings: { ...state.queueSettings, ...action.payload }
      };
    case 'INCREMENT_QUEUE_NUMBER':
      return { ...state, currentQueueNumber: state.currentQueueNumber + 1 };
    default:
      return state;
  }
}

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}