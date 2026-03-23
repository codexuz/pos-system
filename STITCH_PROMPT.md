# Stitch UI Prompt — POS System for Carpet & Furniture Stores

Design a modern, clean, professional Point of Sale (POS) web application for carpet and furniture retail stores. The app is multi-tenant, supports multiple branches and staff, and works in 3 languages (English, Russian, Uzbek). Use a neutral color palette with blue accents, card-based layouts, and clean typography.

---

## Layout & Navigation

**Desktop (≥1024px):** Fixed left sidebar (280px) with user avatar + name + role at top, navigation links below, and a logout button at the bottom. Main content area fills the rest.

**Mobile/Tablet (<1024px):** No sidebar. Fixed bottom navigation bar with 5 items: Dashboard, Products, Sales, Clients, and a "More" button. Tapping "More" opens a bottom sheet overlay with remaining items: Inventory, Payments, Expenses, Reports, Settings, and Logout.

Navigation items with icons:
1. Dashboard (grid icon)
2. Products (box/cube icon)
3. Sales (shopping cart icon)
4. Clients (people icon)
5. Inventory (storefront icon)
6. Payments (money icon)
7. Expenses (list icon)
8. Reports (chart/statistics icon)
9. Settings (gear icon)

---

## Pages

### 1. Login Page
- Centered card on the page
- App logo/title "POS System" at top
- Phone number input field (placeholder: +998 90 123 45 67)
- Password input field (with show/hide toggle)
- "Sign In" primary button (full width)
- Link at bottom: "Don't have an account? Register"
- Language selector dropdown (English, Русский, O'zbek)

### 2. Register Page
- Centered card
- Fields: Full Name, Store Name, Phone Number, Password, Confirm Password
- Language selector dropdown
- "Create Account" primary button
- Link: "Already have an account? Sign In"

### 3. Dashboard
- Greeting: "Welcome back, {userName}!"
- Row of 5 stat cards in a responsive grid:
  - **Today's Sales** — count number (e.g. "12")
  - **Revenue** — dollar amount (e.g. "$4,580.00")
  - **Expenses** — dollar amount (e.g. "$320.00")
  - **Products** — total count (e.g. "156")
  - **Clients** — total count (e.g. "43")
- Each stat card has: small label on top, large title, value below
- Below cards: "Getting Started" section with numbered steps:
  1. Add your products in the Products section
  2. Set up your store branches in Settings
  3. Add your staff members to manage sales
  4. Start recording sales and tracking payments

### 4. Products Page
- Header row: "Products" title on left, "Add Product" button with plus icon on right
- Search bar below header (placeholder: "Search products...")
- Product cards in a responsive 2-3 column grid. Each card shows:
  - Product name (title)
  - Selling price (e.g. "$450.00")
  - SKU and/or barcode as caption text
- Empty state: Large box icon, "No products yet" title, "Add your first carpet or furniture product to get started" subtitle

**Add Product Modal (slide-up sheet on mobile):**
- Fields: Product Name (required), Description (textarea), Category (dropdown), Unit (dropdown, e.g. meter/piece/sq meter), SKU, Barcode, Cost Price, Selling Price (required)
- "Add Product" primary button

### 5. Sales Page (POS Interface)
- **Top section — "New Sale":**
  - Row: Product dropdown (searchable), Quantity input, "Add" button
  - Cart list below with items showing: name × quantity @ unit price, total on right, delete button
  - Separator line
  - Subtotal, Discount line (if applied, shown in red with minus), Total (bold, large)
  - Discount Amount input
  - Client dropdown (default: "Walk-in Customer")
  - Payment Method dropdown (Cash, Card, Transfer, Other)
  - Amount Paid input (defaults to total)
  - Notes text input
  - "Complete Sale — $X.XX" full-width primary button
  - Empty cart state: shopping cart icon, "Cart is empty. Select a product above."

- **Bottom section — "Recent Sales":**
  - List of sales, each row showing:
    - Sale #{short-id} — Client Name (or blank for walk-in)
    - Subtitle: item count · discount info · seller name · date/time
    - Right side: Final amount in bold, payment status below ("Paid" in green or "$X paid" in orange)

### 6. Clients Page
- Header: "Clients" title + "Add Client" button
- Search bar
- Client list: each row shows avatar (initial letter), full name, subtitle with phone · address
- Empty state: people icon, "No clients yet", "Add your first client to track their purchases"

**Add Client Modal:**
- Fields: Full Name (required), Phone, Address, Notes
- "Add Client" button

### 7. Inventory Page
- Header: "Inventory" title + "Update Stock" button
- Search bar
- Inventory list: each row shows product name, subtitle "Branch: {name} · Min: {qty}", quantity on right with a red badge if quantity ≤ minimum threshold
- Empty state: storefront icon, "No inventory", "Track stock levels for your products and branches"

**Update Inventory Modal:**
- Fields: Product (dropdown), Branch (dropdown), Quantity (number), Minimum Quantity/alert threshold (number)
- "Save" button

### 8. Payments Page
- Header: "Payments" title on left, "Total: $X.XX" on right
- "Payment History" section header
- Payment list: each row shows "Payment for Sale #{short-id}", subtitle "cash · optional notes · date/time", amount on right
- Empty state: money icon, "No payments", "Payments will appear here when sales are completed"

### 9. Expenses Page
- Header: "Expenses" title + "Add Expense" button
- "Total: $X.XX" subheader
- Expense list: each row shows description or category name, subtitle "category · date/time", amount on right
- Empty state: list icon, "No expenses", "Record your business expenses here"

**Add Expense Modal:**
- Fields: Amount (number, required), Category (dropdown), Description
- "Record Expense" button

### 10. Reports Page
- "Reports" title
- 3 stat cards in a row: Total Sales, Total Expenses, Total Income
- "Summary" section below with line items:
  - Total Sales — $X.XX
  - Total Expenses — $X.XX
  - Total Income — $X.XX
  - Net Profit — $X.XX (bold)

### 11. Settings Page
- "Settings" title
- **Profile section** (person icon header): Name, Phone, Role displayed as read-only info rows
- Separator
- **Language section** (globe icon header): Dropdown with English, Русский, O'zbek
- Separator
- **Store section** (storefront icon header): Subscription status (Trial/Active), Branches count, Staff Members count

---

## Design Requirements
- Clean, minimal, professional look suitable for a business app
- Card-based UI with subtle shadows and rounded corners
- Responsive grid layouts (cards wrap on smaller screens)
- Modals slide up from bottom on mobile as bottom sheets
- Primary action buttons are blue, full-width in forms
- Destructive actions (delete) use red/tertiary styling
- Status colors: green for "Paid", orange for "Partial", gray for "Pending"
- Empty states use large centered icons with helpful text
- Search bars have a subtle background
- Bottom navigation on mobile has active state indicator (blue highlight)
- Form fields have clear labels above them
- Numbers and currency are right-aligned in lists
- The sidebar user profile shows a circular avatar with the user's initial letter
