// DEMO DATA: the backend has no menu endpoint, so these items and prices are illustrative.
export const MENU = [
  { id: 'm1', name: 'Veg Biryani', price: 160, tag: 'Mains', emoji: '🍛' },
  { id: 'm2', name: 'Paneer Butter Masala + 2 Roti', price: 190, tag: 'Mains', emoji: '🧈' },
  { id: 'm3', name: 'Chicken Roll', price: 120, tag: 'Rolls', emoji: '🌯' },
  { id: 'm4', name: 'Masala Dosa', price: 90, tag: 'South Indian', emoji: '🥞' },
  { id: 'm5', name: 'Veg Burger', price: 99, tag: 'Fast food', emoji: '🍔' },
  { id: 'm6', name: 'Margherita Pizza (7")', price: 179, tag: 'Fast food', emoji: '🍕' },
  { id: 'm7', name: 'Hakka Noodles', price: 130, tag: 'Chinese', emoji: '🍜' },
  { id: 'm8', name: 'Samosa (2 pcs)', price: 40, tag: 'Snacks', emoji: '🥟' },
  { id: 'm9', name: 'French Fries', price: 89, tag: 'Snacks', emoji: '🍟' },
  { id: 'm10', name: 'Cold Coffee', price: 80, tag: 'Beverages', emoji: '🥤' },
  { id: 'm11', name: 'Masala Chai', price: 25, tag: 'Beverages', emoji: '☕' },
  { id: 'm12', name: 'Gulab Jamun (2 pcs)', price: 60, tag: 'Dessert', emoji: '🍮' },
]
export const inr = (n) => '₹' + Number(n || 0).toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 2 })
