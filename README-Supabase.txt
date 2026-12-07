# Egeria Network — Supabase Auth & Orders

## Files
- `index.html`: existing landing page with an account link added to the navigation.
- `shop.html`: existing shop page with account/login modal added.
- `style.css`: original stylesheet plus small account-modal styles.
- `script.js`: original catalog/cart logic plus Supabase Auth and order history.
- `supabase-setup.sql`: database table and Row Level Security policies.

## One-time Supabase setup
1. Open Supabase Dashboard → SQL Editor.
2. Paste and run `supabase-setup.sql`.
3. In Authentication → URL Configuration, set the Site URL to your deployed website URL.
4. Add your deployed website URL to the Redirect URLs list.
5. In Authentication → Providers → Email, choose whether email confirmation is required.

## How it works
- Visitors can still browse and use the cart without signing in.
- Users can register and sign in from the `Akun` button.
- When a signed-in user copies order details, the order is also saved to `public.orders`.
- The account modal shows the latest 10 orders belonging to that user.
- Users can only read and create their own orders through the supplied RLS policies.

## Security
The frontend uses the Supabase publishable key. Never put a `service_role` or Secret key in these files.
Order records are request/history records only. This does not process payments or verify prices server-side.
