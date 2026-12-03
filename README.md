# Daily Goods: PushTrack demo shop

A small sample shop for demonstrating PushTrack's **"See the result"** live
previews. It deploys to Vercel with no setup: plain HTML, CSS and JavaScript,
and a build script with no dependencies.

It comes with two demo tickets built in, each finished by a one-line change:

| Ticket on the PushTrack board | What's wrong now | The change |
|---|---|---|
| **PT-1 Fix mobile checkout button** | On phones the Checkout button is pushed off the screen | Delete the `KNOWN BUG` block at the bottom of `src/styles.css` |
| **PT-5 Product search filters** | Only a search box | In `src/features.js`, set `filters: true` (category chips and sorting) |

Preview builds show a dark bar at the top with the branch and commit, so
everyone can see they're looking at a preview, not the live shop.

## One-time setup (about 10 minutes)

1. **GitHub:** create a new repository (e.g. `pushtrack-demo-shop`), then from this folder:
   ```
   git init -b main
   git add .
   git commit -m "Daily Goods demo shop"
   git remote add origin https://github.com/<you>/pushtrack-demo-shop.git
   git push -u origin main
   ```
2. **Vercel:** Add New → Project → import the repository → Deploy. No settings
   needed (`vercel.json` has them). The production site is `https://<name>.vercel.app`.
3. **Vercel, so the client can see previews without a Vercel login:**
   Project → Settings → **Deployment Protection** → turn **Vercel Authentication** off.
   Optionally, Settings → General → **Vercel Toolbar**: off for previews.
4. **PushTrack** (`https://pushtrack.site`, as the manager): open the project you'll
   demo (e.g. *E-Commerce App*) → **Settings → GitHub**:
   - Repository: `https://github.com/<you>/pushtrack-demo-shop` → Save
   - **Create secret**, copy it and the Payload URL.
5. **GitHub webhook** on the new repo: Settings → Webhooks → Add webhook:
   Payload URL and secret from step 4, Content type **application/json**,
   events **Pushes**, **Pull requests**, **Deployment statuses** (and
   **Workflow runs** if you like). The ping should show a green ✓.

Check the ticket numbers on the live board: if *Fix mobile checkout button*
isn't #1 or *Product search filters* isn't #5, use their numbers in the branch
names below.

## The demo (about 3 minutes per ticket)

**PT-1: fix the mobile checkout button**

```
git checkout -b PT-1-fix-mobile-checkout
# delete the KNOWN BUG block at the end of src/styles.css
git commit -am "PT-1 fix checkout button on phones"
git push -u origin PT-1-fix-mobile-checkout
```

What happens:
1. The push reaches PushTrack: ticket #1 gets the commit in its **Evidence
   Trail** and moves to **In Progress**.
2. Vercel builds a preview for the branch (about 30 seconds) and tells GitHub;
   PushTrack adds the preview address to ticket #1 as its **"See the result"** link.
3. Open a pull request on GitHub: the ticket moves to **Client Review**.
4. Sign in as the client (`client@startup.dev`): **Needs you** shows the ticket.
   Open **See the result**, switch to the **phone** size, add something to the
   cart: the Checkout button now fits. Approve the ticket.
5. Merge the pull request: Vercel updates the production shop.

**PT-5: product search filters.** Same steps with branch
`PT-5-search-filters`, changing `filters: false` to `filters: true` in
`src/features.js`. The preview shows category chips (All, Kitchen, Desk,
Bags) and a Sort menu.

Tips:
- Use a branch named `PT-<number>-…`: that's how PushTrack matches the Vercel
  preview to the ticket.
- PushTrack only fills in the preview link if the ticket doesn't have one yet.
  To redo the demo, clear the link on the ticket first.
- Do a full run-through before the defense; Vercel previews usually take 20–40 seconds.

## Run it locally

Open `src/index.html` in a browser, or `npm start` (builds to `dist/` and serves it).
