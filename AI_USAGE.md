# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s): gemini
- What I asked for: 
    their perspective for reflection 
- What I kept, changed or rejected, and why:
     i kept the fundamental response it gave me, and after understand the context i change the way to express it in my own understanding and in more simpler language 
- One thing the AI got wrong and how I fixed it:
    it gave me a line of coding rather than a direct answer on what the question ask as it is not considered wrong, it just that it did not give me direct explanation but it explain the question to me in the form of code. I dont consider this as fix but i just open informative website like https://react.dev/reference/react/Fragment to get a more clearer answer.

## Week 2
- Tool(s): None
- What I asked for: None
- What I kept, changed or rejected, and why: None
- One thing the AI got wrong and how I fixed it: None

## Week 3
- Tool(s): gemini
- What I asked for: 
    -refactoring cart logic to { item, qty }, fetching data via useEffect, implementing view switching, and adding checkout validation.
    -help me with todo task not all task
- What I kept, changed or rejected, and why: Kept all state, fetch, and validation code because it followed the lab instructions.
- One thing the AI got wrong and how I fixed it: The AI generated code with a missing closing brace } in App.jsx, which I fixed by adding the brace before export default App.

## Week 4

- AI Tools Used: Gemini
- What I asked: 
  - Guidance on refactoring state management to `CartProvider` and extracting custom hooks (`useLocalStorage`, `useVendors`, `useCart`).
  - Assistance setting up React Router v8 route configuration (`Layout`, dynamic `vendor/:id` routing, `useNavigate`).
- What I kept or changed: 
  - Kept the centralized `CartProvider` and `useCart` hook structure.
  - Adjusted `OrdersPage.jsx` rendering to support Feature 7 item notes.
- One thing the AI got wrong: 
  - The AI initially suggested `react_router` with an underscore in an import statement, which caused a Vite module resolution error until fixed to `react-router`.

## Week 5

- AI Tools Used: Gemini
- What I asked: 
  - Help completing the TODOs in `AuthProvider.jsx` and verifying my Lab 5 Firebase Authentication and `ProtectedRoute` checklist.
  - Guidance on updating `CartProvider.jsx` and `CartItem.jsx` to store cart items and per-item order notes per `user.uid` for Feature 7.
- What I kept or changed: 
  - Kept the `AuthProvider`, `useAuth`, and `ProtectedRoute` pattern from the lab sheet.
  - Adapted `CartProvider.jsx` to use `ce-cart-<uid>` and `ce-orders-<uid>` keys when signed in while keeping my existing Week 4 state handlers (`addToCart`, `changeQty`, `removeFromCart`, `updateNote`, `placeOrder`).
  - Updated `CartItem.jsx` to show `"Log in to add notes"` for guests and the editable `<textarea>` for signed-in users.
- One thing the AI got wrong: 
  - Initially provided a `CartProvider` example using generic property names (`items`, `updateQty`) instead of my existing Week 4 names (`cart`, `changeQty`), which I adjusted to match my codebase.

## Week 6

- AI Tool used: Gemini
- What I asked:
  - Help structuring the Firestore service functions (`vendors.js` and `orders.js`) and connecting per-item order notes (Digit 7) into `placeOrders` and `OrdersPage.jsx`.
  - Troubleshooting ESLint warnings in `useVendors.js`, a CSS-in-JSX syntax error in `OrderStatus.jsx`, and a missing module import error for `OrderActions.jsx`.
  - Understanding why `OrderActions` disappears once an order's `status` changes from `'Received'` to `'Preparing'`.
- What I kept or changed:
  - Kept the `writeBatch` order-splitting logic per vendor and updated `placeOrders` to store each cart line's `note` field inside the `items` array in Firestore.
  - Updated `OrdersPage.jsx` to read flat item properties (`i.itemId`, `i.name`, `i.price`, `i.note`) from Firestore instead of the nested `line.item` shape used in Week 4 `localStorage`.
  - Kept the standard `useVendors.js` hook structure from the lab sheet after confirming the ESLint `set-state-in-effect` squiggle was only a linter style warning and not a runtime error.
- One thing the AI got wrong:
  - During the B5 walkthrough, the AI jumped straight to building `OrderActions.jsx` and `OrdersPage.jsx` before explicitly confirming that `changePickupTime` (`updateDoc`) and `cancelOrder` (`deleteDoc`) were saved at the bottom of `src/services/orders.js`, so I verified and added both exports to `orders.js` before testing.

# Week 7 — Roles, Vendor Dashboard, Security & Personal Feature (M2)

- AI Tool Used : Gemini

- What I asked

  - Role-Based Access & Admin Approval (B1–B2): Reviewed `AuthProvider.jsx`, `RoleRoute.jsx`, and `Header.jsx` so Firestore roles (`student`, `vendor`, `admin`) resolve before route guards run, and verified atomic `writeBatch` approval in `approveVendor` (`src/services/vendors.js`).

  - Vendor Dashboard & Multi-Vendor Order Splitting (B3): Updated `placeOrders` (`src/services/orders.js`) to split carts by vendor with `vendorOwnerUid`, and wired `DashboardPage.jsx`, `VendorOrders.jsx`, and `MenuManager.jsx` into `src/App.jsx` for live shop toggles, order status progression (`Received` → `Preparing` → `Ready` → `Collected`), and menu management.

  - Dish Photos & Fallback Handling (B4): Updated `MenuItemCard.jsx` to render optional `photoUrl` images with an `onError` fallback to the default initial-letter thumbnail.

  - Firestore Security Rules & Rules Playground Verification (B5): Authored and verified `firestore.rules` across `/users`, `/vendors`, `/vendors/{vendorId}/menu`, and `/orders`, confirming student role-escalation and menu-edit denials alongside vendor menu-edit approval in the Firebase Rules Playground.

  - Personal Feature — Locked Per-Item Order Notes (B6, Matric `2419467`): Verified that per-item preparation notes entered at checkout persist in `orders/{orderId}.items[].note`, render inline on `VendorOrders.jsx`, and remain locked post-checkout via `affectedKeys().hasOnly(['pickupTime'])` in `firestore.rules`.

- One thing the AI got wrong:
  - Rules Playground Path & UID Setup: The AI initially left placeholder brackets in the location path (`/users/<bbb-3PlXfZASTWTDXiTUglppfm6i9lr1>`) without explicitly instructing me to populate the Firebase UID field under `Authenticated`, causing a `malformed path` error when `get()` evaluated an empty `request.auth.uid`. Stripping the brackets to `/users/3PlXfZASTWTDXiTUglppfm6i9lr1` and entering the same UID in Firebase UID fixed the simulation and produced Simulated write denied.

  # Week 8 – Performance Optimization, Testing & Firebase Hosting (M2)

- AI Tool Used : Gemini

- What I asked
  - Performance Optimization (B1): Audited `MenuItemCard.jsx`, `VendorPage.jsx`, and `App.jsx` with React DevTools Profiler; wrapped `MenuItemCard` in `React.memo`, stabilized `handleAdd` with `useCallback`, and lazy-loaded `SeedPage`, `AdminPage`, and `DashboardPage` using `React.lazy` and `Suspense`.

  - Automated Testing (B2 & B4): Set up Vitest (`jsdom` environment and `src/test/setup.js`) and wrote 11 unit tests across `validation.test.js`, `ProtectedRoute.test.jsx`, `MenuItemCard.test.jsx`, and `features.test.js` (covering Feature 7 per-item order note trimming, 100-character limit, and immutability).
  
  - Firebase Hosting Deployment (B3): Configured `firebase.json` with `dist` as the public folder and SPA URL rewrites, added the `npm run deploy` script, and verified live routing at `https://campuseats-2419467.web.app`.

- What I kept or changed
  - Kept the `React.memo` + `useCallback` optimization, lazy-loaded routes, `firebase.json` SPA rewrite, and all 11 Vitest unit tests, and separated the Feature 7 commit from the Lab 8 optimization/testing commit for a cleaner Git history.

- One thing the AI got wrong:
  - Missing Helper Module in Test Instructions: The AI initially provided `src/__tests__/features.test.js` importing `saveItemNote` and `MAX_NOTE_LENGTH` from `../features.js` before guiding me to create `src/features.js`, causing Vitest to fail with `Failed to resolve import "../features.js"` until I created the helper module and re-ran `npm run test:run`.