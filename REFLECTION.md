# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?
    building a UI imperatively change the UI step-by-step while building UI declaratively handles the update automatically and tell react how the final UI should look like.
2. Why must a component name start with a capital letter?
    Signal React that the name represents a custom component rather than a standard HTML element.
3. What does a fragment <>...</> do, and why not just use a <div>?
    Fragment group elements together without adding extra nodes to DOM that prevent unnecessary wrapper element from breaking CSS layouts.
4. Name one benefit of splitting the UI into small components.
    It increase code reusability across the application.

## Week 6

### M2 Prep Questions

1. Explain, step by step, what happens from the moment you click Place order until the new order appears on your Orders page.Name the functions   in your own code that run, and say why you never call setOrders yourself.
    -Clicking Place order calls `placeOrders(user, cart, details)` in `src/services/orders.js`, which uses `writeBatch(db)` to write new documents directly into the top-level `orders` collection in Cloud Firestore. 
    -`OrdersPage.jsx` does not hold local order state but instead, it reads from `useMyOrders()`, which opens a real-time `onSnapshot` listener (`subscribeToMyOrders`) filtered by `where('studentUid', '==', uid)`. 
    -Whenever Firestore commits the new order document, `onSnapshot` fires automatically and passes the updated snapshot array to `setOrders(data)` inside the hook, updating `/orders` live without manual state syncing.

2. Why is orders a top-level collection, and why does each order copy vendorName and each item’s name and price instead of storing only IDs?
    -Storing `orders` at the top level allows a single `where('studentUid', '==', uid)` query to retrieve all of a student's orders across every vendor at once, rather than querying inside each vendor's subcollection separately. 
    -Copying `vendorName`, item `name`, and item `price` into each order document preserves an accurate historical receipt—if a vendor later edits a menu price or renames an item in Firestore, past orders still reflect the exact price the student paid at checkout.

3. Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it? Paste that line.
   - Firestore path & fields Saved inside each order document at `orders/{orderId}` within the `items` array (`items[].note`, alongside `itemId`, `name`, `price`, and `qty`).
   - In `src/pages/OrdersPage.jsx`, inside `order.items?.map((i) => ...)`:
     ```jsx
     {i.note && <p className="muted">Note: &ldquo;{i.note}&rdquo;</p>}
     ```

### What I Built & Debugged as of week 6
- Migrated vendors, menus, and orders from static JSON and `localStorage` to Cloud Firestore (`asia-southeast1`) with live `onSnapshot` subscriptions, `updateDoc` for changing pickup times while `status === 'Received'`, and `deleteDoc` for order cancellation.
- Seeded my own shop (`2419467-nasi-kukus` — Nasi Kukus) and verified real-time price updates in the browser when editing menu documents in the Firebase Console.
- Fixed a Vite import error when wiring `OrdersPage.jsx` before creating `OrderActions.jsx`, and resolved a syntax error caused by pasting `.status-steps` CSS rules into `OrderStatus.jsx` instead of `src/index.css`.

## Week 7

### M2 Prep Questions

1. Copy one rule from your `firestore.rules` (the order or the menu rule) and explain it line by line: who is allowed, and which condition stops everyone else.

   ```javascript
   match /menu/{itemId} {
     allow read: if true;
     allow write: if signedIn()
       && get(/databases/$(database)/documents/vendors/$(vendorId)).data.ownerUid == request.auth.uid;
   }
   ```

   - `match /menu/{itemId}` targets every dish inside a stall's `menu` subcollection (e.g., `/vendors/2419467-nasi-kukus/menu/2419467-nk-1`), while `allow read: if true;` lets anyone, even unauthenticated visitors, browse the menu.

   - `allow write:` governs creating, updating, and deleting dishes, first checking `signedIn()` (`request.auth != null`) to reject signed-out requests.

   - The `get(...)` condition fetches the parent `/vendors/$(vendorId)` document and requires its `ownerUid` to match `request.auth.uid` (`zdGJFJ5MA9MLdU3WiDsIS0OVJVy1` on `2419467-nasi-kukus`), blocking every student, admin, or rival vendor at the database level.

2. For `users`, `vendors`, `menu` and `orders`: who can read and who can write each one, according to your rules?

   - `users`: Users read only their own profile (`request.auth.uid == uid`), while admins read all profiles; users can create their own profile only with `role == 'student'`, and updates are limited to admins (for role promotion) or the user themselves without changing `role`.

   - `vendors`: Anyone reads approved shops (`approved == true`), while admins and the applicant (`ownerUid == request.auth.uid`) also read pending shops; students create applications only with `ownerUid == request.auth.uid` and `approved == false`, and only admins (to approve) or the owner (editing stall info/status without touching `approved` or `ownerUid`) can update.
   -  `menu`: Public (`if true`) for reading; writable only by the signed-in user whose UID matches the parent vendor document's `ownerUid`.

   -  `orders`:** Readable only by `studentUid`, `vendorOwnerUid`, or an admin; students can create 
   (`studentUid == request.auth.uid`, `status == 'Received'`), update only `pickupTime` while `status == 'Received'` (locking item notes post-checkout), or delete while `status == 'Received'`, while `vendorOwnerUid` can update only `status`.

3. Why is hiding the vendor buttons in React not enough to stop a student changing a menu price? What actually stops it?

   - Hiding links in `Header.jsx` or wrapping `/dashboard` in `<RoleRoute>` only runs in the client browser, which a user fully controls via DevTools or custom Firebase SDK calls using the public project config and their student auth token.

   - Because front-end code cannot stop direct calls to Firestore's REST/SDK endpoints, only the server-side `allow write` rule in `firestore.rules` actually blocks the price edit by rejecting any write where `get(.../vendors/$(vendorId)).data.ownerUid != request.auth.uid`.

## Week 8

### M2 Prep Questions

1. List your tests (at least 3). For each: what it checks, and what bug it would catch.

   - `src/__tests__/validation.test.js` (3 tests): Verifies `validateCheckout` returns no errors for a complete, valid order (`Aisyah`, `Aminah`, `12:30`), reports every missing field (`name`, `mahallah`, `pickupTime`), and rejects a pickup time outside opening hours (`23:15`)—catching regressions where incomplete or after-hours orders slip through checkout.
   - `src/__tests__/ProtectedRoute.test.jsx` (2 tests): Confirms signed-out users are redirected to `/login` while signed-in users can view protected children—catching auth-guard bugs that could expose private pages like `/orders`.

   - `src/__tests__/MenuItemCard.test.jsx` (3 tests): Checks that dish name, price (`RM 6.50`), and description render properly, clicking **Add** fires `onAdd` once with the dish object, and out-of-stock dishes disable the button—catching broken click handlers or accidental ordering of sold-out items.

   - `src/__tests__/features.test.js` (3 tests, Feature 7): Validates that `saveItemNote` trims whitespace, caps notes at 100 characters, updates only the targeted cart item without mutating the cart array, and safely clears empty notes—catching state mutation bugs or oversized notes leaking into Firestore orders.

2. Your deployment: the steps you ran, your live URL, and one problem you hit (e.g. 404 on refresh) with its fix.

   - I ran `firebase login` and `firebase init hosting` in `C:\reactdev\campuseats`, selected my existing `campuseats-2419467` project, set `dist` as the public directory, enabled the single-page app rewrite (`"**" -> "/index.html"`), added `"deploy": "npm run build && firebase deploy --only hosting"` to `package.json`, and deployed via `npm run deploy`.

   - My live Hosting URL is `https://campuseats-2419467.web.app`.

   - Before deploying, I hit a test-suite failure (`Failed to resolve import "../features.js"`) because `features.test.js` was created before `src/features.js` existed, and configuring the SPA rewrite in `firebase.json` prevented 404 errors when hard-refreshing (`Ctrl+Shift+R`) directly on `/orders`.

3. One decision from Weeks 5–8 you would make differently now, and why.

   - Earlier in Weeks 5–6, I kept pure helper logic (like order-note formatting and cart updates) coupled inside React context/components instead of extracting pure functions into dedicated modules like `src/features.js` and `src/validation.js` from the start. Separating pure business logic early makes writing fast Vitest unit tests much cleaner without needing to mock Firebase or React context providers, and also avoids unnecessary component re-renders.