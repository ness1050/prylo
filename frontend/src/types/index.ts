export interface Item { id: string; title: string; description: string; category: string; location: string; price_ore: number; deposit_ore: number; images: string[]; created_at: string }
export interface Booking { id: string; item_id: string; start_date: string; end_date: string; total_ore: number; status: string }
export const categories = ['Tools', 'Cameras', 'Outdoor', 'Electronics', 'Garden', 'Other'];
