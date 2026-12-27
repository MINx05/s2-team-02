# s2-team-02 . Section 2 . Group 02

Live: https://s2-team-02.web.app

| Matric  | Role       | Shop                  | Feature                    | Branch                            | Folder                                  |
| ------- | ---------- | --------------------- | -------------------------- | --------------------------------- | --------------------------------------- |
| 2415531 | Setup lead | Norazah's Restaurant  | Vendor insights            | feature-vendor-insights           | src/features/vendor-insights            |
| 2419127 | Member     | Lutfi's Personal Kafe | Favourites                 | feature-favourites                | src/features/favourites                 |
| 2414181 | Member     | Pizza Party           | Rating and reviews         | feature-rating-review             | src/features/rating-review              |
| 2411193 | Member     | Noon & Night Café     | Queue estimator            | feature-queue-estimator           | src/features/queue-estimator            |
| 2413929 | Member     | Pasta Street          | Opening hours and sold out | feature-opening-hour-and-sold-out | src/features/opening-hours-and-sold-out |

## Offline behaviour (v1.1)

| What                             | Handled by       | Strategy / behaviour                         | Owner   |
| -------------------------------- | ---------------- | -------------------------------------------- | ------- |
| App shell (HTML, JS, CSS, icons) | Precache         | Precache                                     | 2419127 |
| Page URLs (/vendor/:id, /orders) | navigateFallback | index.html                                   | 2419127 |
| /\_\_/auth/ (Google sign-in)     | Denylist         | Network only                                 | 2419127 |
| Menu photos                      | menu-images      | CacheFirst                                   | 2419127 |
| Firestore data                   | Firestore cache  | Cached reads, queued writes                  | 2419127 |
| Favourites data file             | favourites-data  | StaleWhileRevalidate                         | 2419127 |
| Favourites screen                | Firestore cache  | Saved copy; saves queued ("Waiting to send") | 2419127 |
