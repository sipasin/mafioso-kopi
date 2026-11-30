/**
 * Mafioso Kopi - Full Stack REST API Client
 * Enterprise-grade client connecting Next.js with Laravel Sanctum API
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

export interface CategoryItem {
  id: number;
  name: string;
  description?: string;
  type: string;
  products_count?: number;
}

export interface ProductOptionValue {
  id: number;
  name: string;
  price_adjustment: number;
}

export interface ProductOption {
  id: number;
  name: string;
  values: ProductOptionValue[];
}

export interface ReviewItem {
  id: number;
  user_id: number;
  rating: number;
  comment?: string;
  created_at: string;
  user?: {
    id: number;
    name: string;
  };
}

export interface ProductItem {
  id: number;
  category_id?: number;
  name: string;
  description: string;
  price: number;
  image: string;
  is_available: boolean;
  category?: CategoryItem;
  options?: ProductOption[];
  reviews?: ReviewItem[];
}

export interface OrderItemData {
  product_id: number;
  quantity: number;
  price?: number;
  total_price?: number;
  product?: ProductItem;
}

export interface OrderDelivery {
  id: number;
  order_id: number;
  delivery_type: string;
  customer_name: string;
  phone?: string;
  address?: string;
  delivery_fee: number;
  status: string;
}

export interface OrderPayment {
  id: number;
  order_id: number;
  amount: number;
  status: string;
  reference_no?: string;
  payment_method?: {
    id: number;
    name: string;
    type: string;
  };
}

export interface OrderStatusLog {
  id: number;
  order_id: number;
  status: string;
  note?: string;
  changed_at: string;
}

export interface OrderData {
  id: number;
  order_code: string;
  order_type: string;
  status: string;
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  payment_status: string;
  created_at: string;
  items?: OrderItemData[];
  deliveries?: OrderDelivery[];
  payments?: OrderPayment[];
  status_logs?: OrderStatusLog[];
  user?: {
    id: number;
    name: string;
    email: string;
  };
}

export interface CreateOrderPayload {
  items: { product_id: number; quantity: number }[];
  customer_name: string;
  customer_email?: string;
  customer_phone: string;
  shipping_address: string;
  courier_name?: string;
  shipping_fee?: number;
  payment_method_code?: string;
  discount_amount?: number;
  notes?: string;
  order_type?: string;
}

function getAuthHeaders(token?: string | null): HeadersInit {
  const headers: HeadersInit = {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
  };

  const authToken = token || (typeof window !== 'undefined' ? localStorage.getItem('mafioso_token') : null);
  if (authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
  }

  return headers;
}

// -----------------------------------------------------------------------------
// PUBLIC CATALOG
// -----------------------------------------------------------------------------

export async function fetchMenuProducts(params?: { category_id?: number; search?: string; sort?: string }): Promise<ProductItem[]> {
  try {
    const searchParams = new URLSearchParams();
    if (params?.category_id) searchParams.append('category_id', params.category_id.toString());
    if (params?.search) searchParams.append('search', params.search);
    if (params?.sort) searchParams.append('sort', params.sort);

    const query = searchParams.toString();
    const url = `${API_BASE_URL}/products${query ? `?${query}` : ''}`;

    const res = await fetch(url, {
      headers: { 'Accept': 'application/json' },
      cache: 'no-store',
    });

    if (!res.ok) throw new Error(`Failed to fetch products (${res.status})`);
    const json = await res.json();
    return json.data || [];
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
}

export async function fetchProductById(id: number | string): Promise<ProductItem | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/products/${id}`, {
      headers: { 'Accept': 'application/json' },
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json.data || null;
  } catch (error) {
    console.error('Error fetching product by ID:', error);
    return null;
  }
}

export async function fetchProductBySlug(slug: string): Promise<ProductItem | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/products/slug/${encodeURIComponent(slug)}`, {
      headers: { 'Accept': 'application/json' },
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json.data || null;
  } catch (error) {
    console.error('Error fetching product by slug:', error);
    return null;
  }
}

export async function fetchCategories(): Promise<CategoryItem[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/categories`, {
      headers: { 'Accept': 'application/json' },
      cache: 'no-store',
    });
    if (!res.ok) return [];
    const json = await res.json();
    return json.data || [];
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
}

// -----------------------------------------------------------------------------
// ORDERS & TRACKING
// -----------------------------------------------------------------------------

export async function createOrder(payload: CreateOrderPayload, token?: string): Promise<{ status: string; data?: OrderData; message?: string }> {
  try {
    const res = await fetch(`${API_BASE_URL}/orders`, {
      method: 'POST',
      headers: getAuthHeaders(token),
      body: JSON.stringify(payload),
    });

    const json = await res.json();
    if (!res.ok) {
      return { status: 'error', message: json.message || 'Failed to place order.' };
    }
    return { status: 'success', data: json.data, message: json.message };
  } catch (error) {
    console.error('Error placing order:', error);
    return { status: 'error', message: 'Network error occurred while processing order.' };
  }
}

export async function trackOrder(orderCode: string): Promise<{ status: string; data?: OrderData; message?: string }> {
  try {
    const res = await fetch(`${API_BASE_URL}/orders/track/${encodeURIComponent(orderCode)}`, {
      headers: { 'Accept': 'application/json' },
      cache: 'no-store',
    });
    const json = await res.json();
    if (!res.ok) {
      return { status: 'error', message: json.message || 'Order not found.' };
    }
    return { status: 'success', data: json.data };
  } catch (error) {
    return { status: 'error', message: 'Failed to track order.' };
  }
}

export async function fetchCustomerOrders(token?: string): Promise<OrderData[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/orders`, {
      headers: getAuthHeaders(token),
      cache: 'no-store',
    });
    if (!res.ok) return [];
    const json = await res.json();
    return json.data || [];
  } catch (error) {
    console.error('Error fetching orders:', error);
    return [];
  }
}

// -----------------------------------------------------------------------------
// PROMOTIONS, INQUIRIES & REVIEWS
// -----------------------------------------------------------------------------

export async function validatePromoCode(code: string, subtotal: number): Promise<{ status: string; data?: { code: string; discount_amount: number; description: string }; message?: string }> {
  try {
    const res = await fetch(`${API_BASE_URL}/promotions/validate`, {
      method: 'POST',
      headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, subtotal }),
    });
    const json = await res.json();
    if (!res.ok) {
      return { status: 'error', message: json.message || 'Invalid promo code.' };
    }
    return { status: 'success', data: json.data, message: json.message };
  } catch (error) {
    return { status: 'error', message: 'Network error validating promotion.' };
  }
}

export async function submitWholesaleInquiry(data: {
  business_name: string;
  contact_name: string;
  email: string;
  phone: string;
  city?: string;
  monthly_volume?: string;
  preferred_origins?: string[];
  message?: string;
}): Promise<{ status: string; message: string }> {
  try {
    const res = await fetch(`${API_BASE_URL}/wholesale/inquiry`, {
      method: 'POST',
      headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    return { status: res.ok ? 'success' : 'error', message: json.message || 'Inquiry processed.' };
  } catch (error) {
    return { status: 'error', message: 'Failed to submit inquiry.' };
  }
}

export async function submitContactMessage(data: {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}): Promise<{ status: string; message: string }> {
  try {
    const res = await fetch(`${API_BASE_URL}/contact`, {
      method: 'POST',
      headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    return { status: res.ok ? 'success' : 'error', message: json.message || 'Message sent.' };
  } catch (error) {
    return { status: 'error', message: 'Failed to send message.' };
  }
}

export async function submitReview(data: { product_id: number; rating: number; comment?: string }, token?: string): Promise<{ status: string; message?: string }> {
  try {
    const res = await fetch(`${API_BASE_URL}/reviews`, {
      method: 'POST',
      headers: getAuthHeaders(token),
      body: JSON.stringify(data),
    });
    const json = await res.json();
    return { status: res.ok ? 'success' : 'error', message: json.message };
  } catch (error) {
    return { status: 'error', message: 'Failed to submit review.' };
  }
}

// -----------------------------------------------------------------------------
// USER PROFILE & DASHBOARD
// -----------------------------------------------------------------------------

export async function fetchCustomerDashboard(token?: string): Promise<any> {
  try {
    const res = await fetch(`${API_BASE_URL}/customer/dashboard`, {
      headers: getAuthHeaders(token),
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json.data || null;
  } catch (error) {
    console.error('Error fetching customer dashboard:', error);
    return null;
  }
}

export async function updateCustomerProfile(data: { name?: string; phone?: string; address?: string }, token?: string): Promise<{ status: string; message?: string; data?: any }> {
  try {
    const res = await fetch(`${API_BASE_URL}/user/profile`, {
      method: 'PUT',
      headers: getAuthHeaders(token),
      body: JSON.stringify(data),
    });
    const json = await res.json();
    return { status: res.ok ? 'success' : 'error', message: json.message, data: json.data };
  } catch (error) {
    return { status: 'error', message: 'Failed to update profile.' };
  }
}

// -----------------------------------------------------------------------------
// ADMIN MANAGEMENT
// -----------------------------------------------------------------------------

export async function fetchAdminDashboard(token?: string): Promise<any> {
  try {
    const res = await fetch(`${API_BASE_URL}/admin/dashboard`, {
      headers: getAuthHeaders(token),
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json.data || null;
  } catch (error) {
    console.error('Error fetching admin dashboard:', error);
    return null;
  }
}

export async function fetchAdminOrders(token?: string, status?: string, search?: string): Promise<OrderData[]> {
  try {
    const searchParams = new URLSearchParams();
    if (status) searchParams.append('status', status);
    if (search) searchParams.append('search', search);

    const query = searchParams.toString();
    const url = `${API_BASE_URL}/admin/orders${query ? `?${query}` : ''}`;

    const res = await fetch(url, {
      headers: getAuthHeaders(token),
      cache: 'no-store',
    });
    if (!res.ok) return [];
    const json = await res.json();
    return json.data || [];
  } catch (error) {
    console.error('Error fetching admin orders:', error);
    return [];
  }
}

export async function updateAdminOrderStatus(id: number | string, status: string, note?: string, token?: string): Promise<{ status: string; message?: string; data?: OrderData }> {
  try {
    const res = await fetch(`${API_BASE_URL}/admin/orders/${id}/status`, {
      method: 'PATCH',
      headers: getAuthHeaders(token),
      body: JSON.stringify({ status, note }),
    });
    const json = await res.json();
    return { status: res.ok ? 'success' : 'error', message: json.message, data: json.data };
  } catch (error) {
    return { status: 'error', message: 'Failed to update order status.' };
  }
}

export async function createAdminProduct(productData: {
  category_id: number;
  name: string;
  description?: string;
  price: number;
  image?: string;
  is_available?: boolean;
}, token?: string): Promise<{ status: string; message?: string; data?: ProductItem }> {
  try {
    const res = await fetch(`${API_BASE_URL}/admin/products`, {
      method: 'POST',
      headers: getAuthHeaders(token),
      body: JSON.stringify(productData),
    });
    const json = await res.json();
    return { status: res.ok ? 'success' : 'error', message: json.message, data: json.data };
  } catch (error) {
    return { status: 'error', message: 'Failed to register green bean specimen.' };
  }
}

export async function updateAdminProduct(id: number | string, productData: Partial<ProductItem>, token?: string): Promise<{ status: string; message?: string }> {
  try {
    const res = await fetch(`${API_BASE_URL}/admin/products/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(token),
      body: JSON.stringify(productData),
    });
    const json = await res.json();
    return { status: res.ok ? 'success' : 'error', message: json.message };
  } catch (error) {
    return { status: 'error', message: 'Failed to update product.' };
  }
}

export async function deleteAdminProduct(id: number | string, token?: string): Promise<{ status: string; message?: string }> {
  try {
    const res = await fetch(`${API_BASE_URL}/admin/products/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(token),
    });
    const json = await res.json();
    return { status: res.ok ? 'success' : 'error', message: json.message };
  } catch (error) {
    return { status: 'error', message: 'Failed to delete product.' };
  }
}
