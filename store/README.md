# Redux Store - Shopping Cart

## Overview
The shopping cart uses **Redux Toolkit** for state management with **localStorage persistence**. This means cart data is automatically saved and restored across page refreshes.

## Architecture

```
store/
├── slices/
│   └── cartSlice.js        # Cart state, actions, reducers, and localStorage
├── store.js                # Redux store configuration
├── ReduxProvider.jsx       # Provider wrapper for Next.js
└── README.md              # This file
```

## Cart Persistence (localStorage)

### How it Works

1. **On Load**: Cart state is initialized from localStorage
2. **On Every Change**: Cart is automatically saved to localStorage
3. **On Refresh**: Cart is restored from localStorage

### localStorage Key
- **Key**: `nexera_cart`
- **Stored Data**:
  ```json
  {
    "items": [...],
    "totalItems": 5,
    "subtotal": 1234.50
  }
  ```

### Where Data is Saved

Cart data is saved in the browser's localStorage:
- **Location**: Browser localStorage (F12 → Application → Local Storage)
- **Persistence**: Survives page refresh, browser restart
- **Cleared**: Only when user clears browser data or explicitly clears cart

### Implementation Details

```javascript
// Load on app start (cartSlice.js)
const loadCartFromLocalStorage = () => {
  const serializedCart = localStorage.getItem('nexera_cart');
  return JSON.parse(serializedCart);
};

// Save after every cart action
const saveCartToLocalStorage = (state) => {
  localStorage.setItem('nexera_cart', JSON.stringify({
    items: state.items,
    totalItems: state.totalItems,
    subtotal: state.subtotal,
  }));
};
```

### Actions that Trigger Save

All cart mutations automatically save to localStorage:
- ✅ `addToCart` - Add/update items
- ✅ `removeFromCart` - Remove items
- ✅ `updateQuantity` - Change quantities
- ✅ `clearCart` - Empty cart

## Cart State Structure

```javascript
{
  items: [
    {
      id: "product-123-5mg-30",      // Unique: productId-strength-quantity
      productId: "product-123",
      name: "Semaglutide",
      image: "/assets/products/...",
      price: 42.90,                   // Per unit
      quantity: 30,                   // Total units
      strength: "5mg",
      category: "weight-management",
      stockStatus: "In stock",
      sku: "product-123"
    }
  ],
  totalItems: 1,                      // Number of different items
  subtotal: 1287.00,                  // Total price
  shippingCost: 27.00,
  freeShippingThreshold: 2000
}
```

## Available Actions

### Add to Cart
```javascript
import { addToCart } from '@/store/slices/cartSlice';

dispatch(addToCart({
  productId: product.id,
  name: product.name,
  image: product.image,
  price: product.price,
  quantity: 30,
  strength: "5mg",
  category: product.category,
  stockStatus: product.stockStatus,
  sku: product.id,
}));
```

### Remove from Cart
```javascript
import { removeFromCart } from '@/store/slices/cartSlice';

dispatch(removeFromCart(itemId));
```

### Update Quantity
```javascript
import { updateQuantity } from '@/store/slices/cartSlice';

dispatch(updateQuantity({ itemId, quantity: 60 }));
```

### Clear Cart
```javascript
import { clearCart } from '@/store/slices/cartSlice';

dispatch(clearCart());
```

## Selectors (Reading Cart Data)

```javascript
import { useSelector } from 'react-redux';
import {
  selectCartItems,
  selectTotalItems,
  selectSubtotal,
  selectTotal,
  selectHasFreeShipping,
  selectRemainingForFreeShipping,
  selectShippingProgress
} from '@/store/slices/cartSlice';

// In your component
const items = useSelector(selectCartItems);
const totalItems = useSelector(selectTotalItems);
const subtotal = useSelector(selectSubtotal);
const total = useSelector(selectTotal);
const hasFreeShipping = useSelector(selectHasFreeShipping);
```

## Testing localStorage

### View Cart Data
1. Open DevTools (F12)
2. Go to **Application** → **Local Storage**
3. Find `nexera_cart` key
4. View JSON data

### Clear Cart Data
```javascript
// In browser console
localStorage.removeItem('nexera_cart');
// Or clear all
localStorage.clear();
```

### Manually Set Cart Data
```javascript
// In browser console
localStorage.setItem('nexera_cart', JSON.stringify({
  items: [...],
  totalItems: 3,
  subtotal: 500.00
}));
// Refresh page to load
```

## Error Handling

- ✅ SSR-safe: Checks `typeof window !== 'undefined'`
- ✅ Graceful failure: Try-catch blocks prevent crashes
- ✅ Validation: Returns null if data is corrupted
- ✅ Console logging: Errors logged for debugging

## Future Enhancements

### Planned Features
- [ ] Cart expiration (30 days)
- [ ] Sync across devices (backend API)
- [ ] Cart analytics (items added/removed)
- [ ] Cart recovery emails
- [ ] Multiple carts (saved for later)

### Migration to Backend
When ready to move to server-side cart storage:
1. Keep localStorage as backup/sync
2. Add API calls to cart actions
3. Implement user authentication
4. Sync on login/logout

## Browser Compatibility

localStorage is supported in:
- ✅ Chrome, Edge, Safari, Firefox (all modern versions)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)
- ⚠️ Private/Incognito mode (limited storage)
- ❌ Cookies disabled (localStorage may be blocked)

## Security Notes

- localStorage is **not encrypted**
- Don't store sensitive data (passwords, credit cards)
- Cart items are safe (product data only)
- Clear cart on logout (if implementing authentication)

## Support

For questions or issues:
1. Check browser console for errors
2. Verify localStorage is enabled
3. Test in different browsers
4. Clear cache and retry
