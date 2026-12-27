# AI usage log

## 2413929 Opening hours and sold out

- Tool(s): Claude
- What I asked for: I ask Claude to assist me develop open hours and sold out features.
  New fix week 11: I ask AI why my updating open hours features is not displaying in the vendors properly and tell me what is the problems that needs to be fixed

- What AI gave: Claude give me the codes and tell me where to update on main files. New fix week 11: Claude points me there is a problem on openHours string where the old data on vendors.json is used to display instead on firestore database

- What I kept, changed or rejected, and why: I change unnecessary feature such as double table and text because of redundancy
  New fix week 11: I updating the the features file of hours-service.js to change the format of saving the opening hours data and add new rules on firestore using the same data format so the data will use on new one instead the static data.

- One thing the AI got wrong and how I fixed it: AI give me a code where the menu items for available and sold out list on seperate tables and I fix it by combining the 2 items on same list

## 241193 Queue Estimator

- Tool(s): ChatGPT
- What I asked for: Help improve the vendor dashboard layout, separate the shop status and preparation time settings, and place the Save Changes button beside the preparation time input.
- What I kept, changed or rejected, and why: I kept the suggested React layout and CSS changes. I adjusted the card widths and layout after checking the dashboard because the initial design looked too empty and stretched.
- One thing the AI got wrong and how I fixed it: The initial CSS made the preparation time card too wide. I changed the maximum width and later adjusted the layout to place the Shop Status and Preparation Time cards side by side.

## 2419127 Favourites

- Tool(s): Claude
- What I asked for:
  Week 9: Asked AI to explain the group Git workflow (branch, pull request, merge order) and why no shops showed up locally (Firestore is empty until the Setup lead seeds it). AI explained the steps and the vendors.json conflict handling.
  Week 10: Asked AI for step-by-step help building my Favourites feature (feature 9). AI gave a starting version of the useFavourites hook, FavouriteButton, FavouritesPage and the Firestore rule for users/{uid}/favourites.
  Week 11-12 (PWA, v1.1): Asked AI to take me through the Setup lead steps in order. AI gave me a step list for me to follow. I installed the packages, added the icons, ran npm test, npm run build and npm run preview, and checked the manifest, icons, service worker and offline pages in DevTools myself.
  For my own Favourites feature, AI suggested the offline changes: a favourites.json data file with a StaleWhileRevalidate route, a "Saved copy" note, a "Waiting to send" note, and toggleFavourite without await. I wrote the route into my own slot, tested saving offline and reconnecting.
- What I kept, changed or rejected, and why: I pasted my own repo files so the code matched them, then I changed it to use my useAuth and useCart hooks, react-router and the vendor/:id route, passed shopId into MenuItemCard, added the route in App.jsx and the nav link in Header.jsx. Rejected: Option B (photos) and Option C (outside API) from the guide, because Favourites has no photos or API calls of its own.
- One thing the AI got wrong and how I fixed it: I fixed a duplicate-import error in MenuList.jsx.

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
