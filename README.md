# IG Grid Planner for Notion

Plan your Instagram feed in Notion and see it as a real Instagram profile: grid, carousels, reels, captions and highlights.

Everything runs on **your own** free accounts. Your posts stay in your Notion, and your grid runs on your Cloudflare. Nobody else holds your data, not even us.

Made by **Jo & Teo** ([@joandteo](https://www.instagram.com/joandteo/)).

---

## What you get

- An Instagram-style preview of your feed (3 or 5 columns) with your profile photo, bio and highlights
- Carousels you can swipe, reels with covers, captions under every post
- A Content Bank in Notion with a calendar and a Status board: Ideas, To Do, In Progress, Done, Needs Revision, Approved, Scheduled, Posted
- Drag a post to a new spot and the dates update in Notion
- Approve, Request revision and comments on each post

**Setup time:** about 20 minutes, once. **Cost:** free. **Best done on a computer.**

**Overview of the setup:**

| Part | What you do | Time |
|---|---|---|
| 0 | Create free GitHub and Cloudflare accounts | 5 min |
| 1 | Copy the Notion template and connect it | 5 min |
| 2 | Deploy your own IG Grid with one button | 5 min |
| 3 | Put the grid in Notion | 1 min |

> Tip: keep a note open (Notes app or a Notion page) while you set up. You will copy three things into it: your API token (Step 3), your My Profile link (Step 5) and the password you make up (Step 6).

---

## Part 0: Create your free accounts (about 5 minutes)

Skip any account you already have.

### Step A: Create a GitHub account

GitHub stores your own copy of the IG Grid. You do not need to code or open it after setup.

1. Go to [github.com/signup](https://github.com/signup).
2. Enter your **email**, create a **password** and choose a **username** (for example your brand name).
3. Complete the puzzle check if one appears, then click **Create account** (or **Continue**).
4. Open your email, find the **launch code** from GitHub and type it in.
5. If GitHub asks questions about you or your team, you can click **Skip personalization**.
6. Choose the **Free** plan if asked.

You now have a GitHub account. Stay signed in.

### Step B: Create a Cloudflare account

Cloudflare runs your IG Grid on the internet for free.

1. Go to [dash.cloudflare.com/sign-up](https://dash.cloudflare.com/sign-up).
2. Enter your **email** and create a **password**, then click **Sign up**.
3. Open your email and click the **verify** link from Cloudflare.
4. If Cloudflare asks what you want to do first (add a website, buy a domain, and so on), you can **skip** it. You do not need a website or a domain.
5. Stay on the **Free** plan. The IG Grid fits easily in it.

You now have a Cloudflare account. Stay signed in.

---

## Part 1: Notion (about 5 minutes)

### Step 1: Duplicate the template

1. Open the [IG Grid Planner page](https://bronzed-throne-481.notion.site/IG-Grid-Planner-by-Jo-Teo-428fa6b1be8a81f78ea9ee14b23f627f) and click **IG Grid Planner (Template)**.
2. Click **Duplicate** at the top right of the page.
3. Choose your Notion workspace. A copy opens in your own Notion, inside **Private** in your sidebar.

> Everything below happens in **your copy**.

### Step 2: Fill in your profile

1. In your copy, click the row **My Brand** in the **My Profile** table.
2. Click **View details** (the side panel) and fill in:
   - **IG Handle**: your username, without the @
   - **Display Name**: the bold name on your profile
   - **Category**: the small gray line under your name, for example Coffee Shop or Photographer
   - **Bio**: Shift + Enter for a new line
   - **Website** (optional)
   - **Profile Photo**: upload your profile picture
3. You can rename **My Brand** to your brand name.

### Step 3: Create your Notion connection

This is the key that lets your grid read your planner.

1. In Notion, click **Settings** (bottom left of the sidebar).
2. Click **Connections**, then **Develop or manage integrations**.
   (Or open [notion.so/profile/integrations](https://www.notion.so/profile/integrations) in your browser.)
3. Click **New connection**.
4. Fill in the form:
   - **Connection name:** `IG Grid`
   - **Workspace:** your workspace
   - **Authentication:** **API token**
5. Click **Create connection**. The connection page opens.
6. In the **Configuration** tab, scroll to **Capabilities** and tick:
   - Read content
   - Update content
   - Read comments
   - Insert comments
   - Under User capabilities: **No user information**

   The changes save on their own.
7. Scroll up to **API token**. Click the **copy icon** (the last icon, two squares) and paste it into your note.

> Your API token works like a password. Do not post it, send it in chat, or share screenshots of it. You only paste it into Cloudflare in Step 6.

### Step 4: Give the connection access to your planner

1. On the same IG Grid connection page, click the **Content access** tab.
2. Click **Edit access**.
3. In the search box, type **IG Grid Planner**.
4. Click your copy of **IG Grid Planner** so it is ticked.
5. Click **Save**.

The connection can now read your profile, Content Bank and Highlights, and nothing else in your Notion.

### Step 5: Copy the link of your My Profile table

1. Open your copy of **IG Grid Planner**.
2. Hover the **My Profile** table. Click **•••** next to its title.
3. Click **Copy link** and paste it into your note.

---

## Part 2: Your own IG Grid on Cloudflare (about 5 minutes)

### Step 6: Deploy with one button

Click this button (it opens Cloudflare):

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/mediasolutionsjoteo-cmd/IG-Grid-Planner-for-Notion-by-Jo-Teo)

Then follow the screens. Labels can differ a little from what you see here.

1. **Sign in to Cloudflare** if asked (the account from Step B).
2. **Connect GitHub:** next to Git account, click **Connect GitHub** (or **Add account**).
   - A GitHub window opens. Click **Authorize** (or **Install & Authorize**) to let Cloudflare create your copy.
   - If GitHub asks where to install, choose your account and **All repositories** or **Only select repositories**. Both work.
   - You return to Cloudflare.
3. **Names:** keep the suggested project name `ig-grid` and repository name. You can make the repository **private** if the option is shown.
4. **Settings (variables and secrets):** fill in the three fields from your note:

   | Field | What to paste |
   |---|---|
   | `NOTION_TOKEN` | Your API token from Step 3 |
   | `PROFILE_DB` | Your My Profile link from Step 5 |
   | `WIDGET_KEY` | A password you make up now: letters and numbers only, no spaces (for example `grid2026mybrand`). Save it in your note. |

5. Leave the build settings as they are.
6. Click **Create and deploy** (or **Deploy**).
7. Wait about 1 to 2 minutes while Cloudflare builds. You will see a log and then a **Success** message.

> First time on Cloudflare Workers? Cloudflare may ask you to pick a **workers.dev subdomain** (for example `mybrand`). Choose any free name. It becomes part of your link.

### Step 7: Open your IG Grid

1. When the deploy succeeds, Cloudflare shows your address, for example:

   `https://ig-grid.mybrand.workers.dev`

   (Later you can find it in Cloudflare: **Workers & Pages** > **ig-grid**, at the top of the page.)

2. Your **IG Grid link** is that address plus `/?k=` and your WIDGET_KEY password:

   `https://ig-grid.mybrand.workers.dev/?k=grid2026mybrand`

3. Open your IG Grid link in a new tab. You should see your profile and an empty grid.
4. Save your IG Grid link in your note.

---

## Part 3: Put it in Notion (1 minute)

### Step 8: Embed your grid

1. Open **My Brand** in your planner.
2. Click the line **Paste your IG Grid link here** and delete the text.
3. Type `/embed` and press Enter.
4. Paste your IG Grid link from Step 7 and click **Embed link**.
5. Drag the bottom edge of the embed down to make it taller.

Done! Your planner is ready.

---

## How to use it

**Add a post**
1. In the **Content Bank**, click **New**.
2. Fill in **Name**, **Date**, **Content Type** (Static, Carousel or Reel) and **Caption**.
3. Open the card and drop your photos inside it, top to bottom. For a carousel, that is the slide order.
4. Click **Refresh** on your grid.

**Reels**
1. Set Content Type to **Reel**.
2. Upload the cover in **Reel Cover**.
3. Drop the video inside the card.

> The Notion Free plan allows files up to 5 MB. Export videos at 720p or compress them first.

**Highlights**
Open **Highlights** at the top of My Brand. Add one row per highlight: **Name**, **Cover** (the circle), **Stories** (photos or videos shown one by one) and **Order** (1 = first).

**Workflow**
Ideas → To Do → In Progress → Done → Approved (or Needs Revision, then back to Done) → Scheduled → Posted.
Clicking **Approve** or **Request revision** on a post in the grid moves its card for you.

**Rearrange your feed**
On a computer, drag a post to a new spot. It moves there and the dates update in Notion. Give your posts a Date first.

---

## Change a setting later

1. Go to [dash.cloudflare.com](https://dash.cloudflare.com) and open **Workers & Pages** > **ig-grid**.
2. Click **Settings** > **Variables and Secrets**.
3. Edit `NOTION_TOKEN`, `PROFILE_DB` or `WIDGET_KEY`.
4. Click **Deploy** (or **Save and deploy**) so the change is used.

If you change `WIDGET_KEY`, your IG Grid link changes too: update the embed in Notion (Step 8).

---

## Troubleshooting

**"This link is missing its key"**
Your link needs `/?k=` plus your exact WIDGET_KEY, with no spaces.

**"WIDGET_KEY is not set" or "PROFILE_DB is not set"**
Add the missing setting (see Change a setting later), then deploy again.

**"Your My Profile table is empty"**
Keep one row (My Brand) in the My Profile table.

**An error about Notion**
Check Step 4 (the connection needs access to your IG Grid Planner page) and that the whole API token was pasted (it is long).

**The deploy failed**
Open the deploy log in Cloudflare and click **Retry** (or deploy again from the ig-grid page). If it fails again, check that the three settings are filled in.

**A post does not show up**
It must be in the Content Bank inside My Brand. Click Refresh on the grid.

**Photos do not show**
Photos must be inside the card (or in Reel Cover for reels). They load a few seconds after the list. Files over 5 MB cannot be uploaded on the Notion Free plan.

---

## Want us to set it up for you?

Short on time? Jo & Teo can set it up for you, on your own accounts. Send us a DM on Instagram: [@joandteo](https://www.instagram.com/joandteo/).

---

Made by [Jo & Teo](https://www.instagram.com/joandteo/). Free to use for your own brand.
