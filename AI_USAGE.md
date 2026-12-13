## Muhammad Lutfi Nadzmi 2419127 Favourites

- Tool(s): Claude
- What I asked for:
  Week 9: Asked AI to explain the group Git workflow (branch, pull request, merge order) and why no shops showed up locally (Firestore is empty until the Setup lead seeds it). AI explained the steps and the vendors.json conflict handling.
  Week 10: Asked AI for step-by-step help building my Favourites feature (feature 9). AI gave a starting version of the useFavourites hook, FavouriteButton, FavouritesPage and the Firestore rule for users/{uid}/favourites.
- What I kept, changed or rejected, and why: I pasted my own repo files so the code matched them, then I changed it to use my useAuth and useCart hooks, react-router and the vendor/:id route, passed shopId into MenuItemCard, added the route in App.jsx and the nav link in Header.jsx.
- One thing the AI got wrong and how I fixed it: I fixed a duplicate-import error in MenuList.jsx myself.

## 2413929 Opening hours and sold out

What you asked: I ask Claude to assist me develop open hours and sold out features.
What AI gave: Claude give me the codes and tell me where to update on main files.
What you changed: I change unnecessary feature such as double table and text because of redundancy

## 2415531 Vendor insights

- Tool(s): Copilot in VS Code
- What I asked for: Guide how to build vendor insights feature while keeping the current code.
- What I kept, changed or rejected, and why: Add new files in src/features/vendor-insights and changed some of the codes in orders.js, VendorOrders.jsx and DashboardPage.jsx.
- One thing the AI got wrong and how I fixed it: AI changed the variable's name with other name. I keep the current variable's name.

## 2414181 Ratings & Review

- Tool(s): Deepseek
- What I asked for: Guide me on how to build the Ratings & Reviews feature while keeping the existing code.
- What I kept, changed or rejected, and why:Added new files in src/features/ratings-reviews and modified the necessary existing codes to integrate the Ratings & Reviews feature into CampusEats.
- One thing the AI got wrong and how I fixed it: DeepSeek initially suggested changes that affected existing code. I reviewed the suggestions and modified them to avoid breaking the current vendor and order functionality because it is getting heavier and more complex.