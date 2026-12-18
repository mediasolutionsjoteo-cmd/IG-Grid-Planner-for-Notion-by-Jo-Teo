# IG Grid Planner for Notion

See your Instagram feed before you post it. Plan your posts in Notion, and this tool shows them like a real Instagram profile: grid, carousels, reels, captions and highlights.

Free. Made by **Jo & Teo** ([@joandteo](https://www.instagram.com/joandteo/)).

---

## Before you start

Use a **computer** (not a phone). Set aside about **20 minutes**.

Open a blank note (Notes app, Google Doc or a Notion page). You will save **3 things** in it:

1. **Key**: a long code from Notion (Step 6)
2. **Link**: a link from your Notion (Step 8)
3. **Password**: a password you make up (Step 9)

Your posts stay in your own Notion and your own free accounts. Nobody else holds your data, not even us.

---

## PART 1: Make two free accounts

### Step 1. Make a GitHub account

GitHub is where your own copy of the tool is saved. You will not need to touch it again.

1. Open [github.com/signup](https://github.com/signup)
2. Type your **email**, then click **Continue**
3. Make a **password**, then click **Continue**
4. Make a **username** (example: yourbrandname), then click **Continue**
5. Do the small puzzle if it shows up
6. Check your email. GitHub sends a **code**. Type the code on the page
7. If GitHub asks questions about you, click **Skip**

**You should see:** your GitHub home page. Keep this tab open.

> Already have GitHub? Skip this step.

### Step 2. Make a Cloudflare account

Cloudflare is the free service that runs your IG Grid on the internet.

1. Open [dash.cloudflare.com/sign-up](https://dash.cloudflare.com/sign-up)
2. Type your **email** and make a **password**
3. Click **Sign up**
4. Check your email and click the **verify** link from Cloudflare
5. If Cloudflare asks you to add a website or buy a domain, **skip it**. You do not need one

**You should see:** the Cloudflare dashboard (a page with a menu on the left). Keep this tab open.

> Already have Cloudflare? Skip this step.

---

## PART 2: Set up your Notion

### Step 3. Copy the planner into your Notion

1. Open the [IG Grid Planner page](https://bronzed-throne-481.notion.site/IG-Grid-Planner-by-Jo-Teo-428fa6b1be8a81f78ea9ee14b23f627f)
2. Click **IG Grid Planner (Template)**
3. At the top right, click **Duplicate**
4. If Notion asks, sign in and pick your workspace

**You should see:** a page called **IG Grid Planner** in your own Notion (left sidebar, under Private).

### Step 4. Add your Instagram details

1. In your IG Grid Planner, you will see a small table called **My Profile** with one row: **My Brand**
2. Click **My Brand** to open it
3. At the top, click **View details**
4. Fill in:
   - **IG Handle**: your Instagram username, no @ (example: yourbrand)
   - **Display Name**: your brand name
   - **Category**: what you do (example: Coffee Shop). Leave it empty if it is already in your Bio
   - **Bio**: your WHOLE Instagram bio in one box, exactly like on Instagram. Press **Shift+Enter** for a new line. Spaces, emojis, @names, #hashtags, emails and links all show like on Instagram
   - **Followers** and **Following**: type them like Instagram shows them (example: 1,234 or 12.5K)
   - **Profile Photo**: click it and upload your profile picture

**You should see:** your details on the right side of the My Brand page.

### Step 5. Make your Notion key

This key lets the IG Grid read your planner. You make it once.

1. Open [notion.so/profile/integrations](https://www.notion.so/profile/integrations) in a new tab
   (Or in Notion: **Settings** > **Connections** > **Develop or manage integrations**)
2. Click the **+ New** button (it may say **New connection** or **New integration**)
3. Fill in the form:

   | The box says | What to put |
   |---|---|
   | **Name** (or Integration name) | `IG Grid` |
   | **Logo** | Skip it |
   | **Associated workspace** (or Workspace) | Pick the workspace where you copied the planner in Step 3 |
   | **Type** (only if you see it) | Pick **Internal** |

4. Click **Save** (or **Create**)
5. If a small box pops up, click **Configure integration settings** (or close it)

**You should see:** a page called **IG Grid** with tabs or sections like **Configuration** and **Access** (or **Content access**).

### Step 6. Turn on the right options and copy the key

Still on the **IG Grid** page:

1. Click the **Configuration** tab
2. Find **Capabilities**. Make sure these have a check (put a check if not):
   - **Read content**
   - **Update content**
   - **Read comments**
   - **Insert comments**
   - Insert content: can stay as it is
3. Under **User capabilities**, pick **No user information**
4. If you changed anything, click **Save** at the bottom
5. Find the box with a line of dots `••••••••`. Its name is **Internal Integration Secret** (or **API token**)
6. Click **Show**, then click **Copy** (or the copy icon, two small squares)
7. Paste it into your note and label it **Key**

> Keep the key private. Do not post it or send it to anyone. You only paste it into Cloudflare in Step 9.

**You should see:** a long code in your note that starts with `ntn_`.

### Step 7. Let the key open your planner

Still on the **IG Grid** page:

1. Click the **Access** tab (or **Content access**)
2. Click **Edit access** (or **Select pages**)
3. In the search box, type: `IG Grid Planner`
4. Click your **IG Grid Planner** so it gets a check
5. Click **Save** (or **Update access**)

**You should see:** IG Grid Planner listed on that tab.

> No Access tab? Do it from the page instead: open your **IG Grid Planner** page, click **•••** at the top right > **More** > **Connections** > **Add connection**, search `IG Grid`, click it, then click **Confirm**.

### Step 8. Copy the link of your My Profile table

1. Go back to your **IG Grid Planner** page in Notion
2. Move your mouse over the **My Profile** table
3. Click the **three dots (•••)** next to the words My Profile
4. Click **Copy link**
5. Paste it into your note and label it **Link**

> Not sure you clicked the right dots? You can also copy the link of the IG Grid Planner page itself (**Share** at the top right > **Copy link**). Both work.

**You should see:** a link in your note that starts with `https://www.notion.so/` or `https://app.notion.com/`.

---

## PART 3: Turn on your IG Grid

### Step 9. Click the Deploy button

1. Click this button:

   [![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/mediasolutionsjoteo-cmd/IG-Grid-Planner-for-Notion-by-Jo-Teo)

2. Sign in to **Cloudflare** if it asks (the account from Step 2)
3. If it asks to connect **GitHub**, click **Connect** and then **Authorize** (the account from Step 1)

You will now see one long form. Go from top to bottom. Here is every part of it and what to do:

**Top part (names and GitHub): do not change anything.**

| What you see | What to do |
|---|---|
| Your GitHub account | Leave it. It is the account from Step 1 |
| A repository name (often `ig-grid` or `IG-Grid-Planner...`) | Leave it |
| A checkbox about a **private** repository | Leave it as it is |
| A project or Worker name (`ig-grid`) | Leave it |
| **Build command** / **Deploy command** (sometimes under **Advanced settings**) | Leave them. Do not type anything |

**Bottom part: Variables (or Secrets). This is the important part.**

Here you will see **3 boxes**. The name above each box is written in CAPITAL LETTERS with an underscore, like a code. That is normal. These "variables" are just the 3 things in your note. Under each name there is a short gray hint.

| The box says | What it means | What you paste in the box | Example of what it looks like |
|---|---|---|---|
| **NOTION_TOKEN** | Your Notion key | your **Key** from your note | `ntn_4k2...` (a long code, about 50 letters and numbers) |
| **PROFILE_DB** | Where your profile table is | your **Link** from your note | `https://www.notion.so/My-Profile-1a2b3c...` |
| **WIDGET_KEY** | The password of your grid | make up a **Password** now: small letters and numbers only, no spaces. Write it in your note | `mygrid2026` |

Tips for these boxes:
- Paste only the code or link. No spaces before or after, no quotes, no label like "Key:"
- If a box already has text in it (like `your-notion-token`), **delete that text first**, then paste yours
- If there is a small choice next to a box like **Text / Secret**, pick **Secret**

4. At the very bottom, click the big blue button (**Create and deploy**, or **Deploy**)
5. Wait 1 to 2 minutes. Do not close the page

> If Cloudflare asks you to choose a **subdomain**, type any short name you like (example: your brand name, small letters). It becomes part of your link.

**You should see:** a message that it worked, and a link that ends with **workers.dev**. Copy that link into your note.

> If the page only shows "building" for a long time, click **Workers & Pages** on the left, then **ig-grid**. The link ending in **workers.dev** is shown there.

### Step 10. Make your IG Grid link

Your IG Grid link = the **workers.dev link** + `/?k=` + your **Password**.

Example:

- workers.dev link: `https://ig-grid.yourbrand.workers.dev`
- Password: `mygrid2026`
- Your IG Grid link: `https://ig-grid.yourbrand.workers.dev/?k=mygrid2026`

1. Make your link the same way
2. Open it in a new tab

**You should see:** your Instagram profile (photo, name, bio) and an empty grid.

> Lost the workers.dev link? In Cloudflare, click **Workers & Pages** on the left, then **ig-grid**. It is at the top.

---

## PART 4: Show the grid inside Notion

### Step 11. Put the grid in your planner

1. Open **My Brand** in your Notion planner
2. Find the line that says **Paste your IG Grid link here**
3. Delete that line
4. Type `/embed` and press **Enter**
5. Paste your IG Grid link (from Step 10)
6. Click **Embed link**
7. Drag the bottom edge of the box down to make it bigger

**You should see:** your Instagram grid inside Notion. You are done!

> In a narrow Notion column the grid switches to a small header (name and bio beside the photo) so 3 full rows of posts fit in the box. Make the box as tall as Notion allows.

---

## How to use it every day

### Add a post

1. In **Content Bank**, click **New**
2. Type a **Name**
3. Pick a **Date**
4. Pick a **Content Type**: Static, Carousel or Reel
5. Type your **Caption**
6. Open the card and **drag your photos inside it**, one under the other (this is the slide order)
7. Click **Refresh** on your grid

### Add a reel

1. Set **Content Type** to **Reel**
2. In **Reel Cover**, upload the cover photo
3. Open the card and drag the **video** inside it

> Notion Free allows files up to **5 MB**. Make videos smaller before uploading (export at 720p).

### Add highlights

1. Open **Highlights** at the top of My Brand
2. Click **New**
3. Fill in **Name**, **Cover** (picture in the circle), **Stories** (photos or videos) and **Order** (1 = first)

### Move a post through your process

Ideas → To Do → In Progress → Done → Approved (or Needs Revision, then back to Done) → Scheduled → Posted

Click **Approve** or **Request revision** on a post in the grid, and the card moves for you.

> A post shows in the grid only when it has a **Date**. Ideas without a date stay hidden until you plan them.

### Pin a post (up to 3)

1. Click a post in your grid
2. Click **Pin post**. It moves to the top of the grid with a pin icon
3. To remove it, open it again and click **Unpin post**

Pinned posts stay in the order you pinned them: the **first** post you pin stays first, and the next pins go after it.

The first time you pin, two columns are added to your Content Bank: **Pinned** (checkbox) and **Pin Order** (1, 2, 3). You can hide them in Notion. Pinned posts cannot be dragged. Unpin a post first to move it.

### Change the order of your feed

Drag one post onto another and the two **swap places**. Their dates swap in your Content Bank too. All other posts stay where they are.

**On a computer**
1. Point at a post. You will see **Drag to move**
2. Press and drag it. The post lifts up like a card and follows your mouse
3. Move it over the post you want to trade with. It says **Swap here**. Let go
4. The two posts trade spots, and the message says **Swapped**

**On a phone**
1. **Press and hold** a post for a moment until it lifts up
2. Drag it onto the post you want to trade with and let go

A quick swipe still scrolls the page, so you will not move a post by accident. Press **Esc** (computer) while dragging to cancel.

Example: you have posts on Dec 1, Dec 5 and Dec 10. Drag the Dec 1 post onto the Dec 10 post. Now the first post is on Dec 10 and the other one is on Dec 1. The Dec 5 post does not move.

> Only posts with a **Date** show in the grid and can be moved.

---

## Extras

### Add a client (for social media managers)

Handling clients? Your planner can be your **client portal**.

**How it works:**

- Your **My Profile** table is your **client list**. Every row is one client.
- Every client row opens into that client's own **dashboard**: their Content Pillars, IG Grid Preview, Content Calendar, Highlights and Status Board, all in one page.
- When you add a client here, they show up in your IG Grid **by themselves**. Open your own grid link and they are already in the **Client** list at the top. Nothing to set up in Cloudflare or GitHub.

**Add a new client:**

1. Open your **IG Grid Planner** > **My Profile** table
2. Click the small **arrow next to New** (not New itself) > **New Client**
3. The client's dashboard is made for you, with everything already inside:

   | Part | What it is for |
   |---|---|
   | **Content Pillars** | The client's core message and 4 pillars |
   | **IG Grid Preview** | Their live grid (left) and their own **Content Calendar** (right) |
   | **Highlights** | Their story highlights |
   | **Status Board** | Their posts by status: Ideas, To Do, In Progress, Done, Needs Revision, Approved, Scheduled, Posted |

4. Follow the yellow box at the top of the dashboard: type the client's name, IG handle, bio, followers, following and profile photo (in the details on the side)
5. Open your own IG Grid link (the one with your Password). At the top, pick the client from the **Client** list > **Copy client link**
6. Back on the client's dashboard, replace "Paste the client link here" with `/embed` + that **client link**
7. Add the client's posts in **their** Content Calendar (not in My Brand's Content Bank). Click **Refresh** on the grid

Every new client = repeat these steps. Each client has their own calendar, so their posts never mix.

**Two links, two jobs:**

| Link | Who uses it | What it can do |
|---|---|---|
| **Your link** (ends with your Password) | You only | See all clients, drag posts, pin posts, copy client links |
| **Client link** (from Copy client link) | Your client | See only their own grid, swap their posts (this changes their dates), Approve, Request revision, Comment. No pinning |

> A client link only opens that one client. Clients never see your other clients, and they can only move posts in their own calendar.

> Never send your own link to a client. Always use the client link.

**Show the dashboard to your client:** on the client's dashboard, click **Share** > **Invite** > their email > **Can comment**. Share that page only, never the whole IG Grid Planner.

> Keep **My Brand** as the **first** row of My Profile. The first row is your own grid.

Tip: want **New** to always make a client dashboard? Click the arrow next to **New** > **•••** next to **New Client** > **Set as default**.

### Show the grid on another page (like your client portal)

Your IG Grid is just a link, so you can show it on any Notion page.

1. Open the page where you want the grid
2. Type `/embed` and press **Enter**
3. Paste your IG Grid link (the one ending with `/?k=` and your Password)
4. Click **Embed link**, then drag the bottom edge of the box down

The grid still reads your posts, bio and highlights from your **IG Grid Planner**, so keep that page in your Notion. You can move it inside another page, just do not delete it.

> Moved the IG Grid Planner page and now see an error about Notion? Open the IG Grid Planner page, click **•••** > **More** > **Connections** > **Add connection** > search `IG Grid` > **Confirm**.

### Use your own content calendar

Already have a content calendar in Notion? You can show it in the grid instead of the Content Bank.

1. **Let the IG Grid read your calendar.** Open **your own** calendar (not the Content Bank in the template), click **•••** at the top right > **More** > **Connections** > **Add connection** > search `IG Grid` > **Confirm**. Already see **IG Grid** under **Active connections**? Then this step is done
2. **Add a "Content Database" box.** In your **My Profile** table, click **+** to add a column, pick **URL**, and name it exactly: `Content Database`
3. **Paste your calendar's link.** On your calendar, click **•••** next to its name > **Copy link**. Paste it in the **Content Database** box of your **My Brand** row
4. **Move the template's Content Bank out of My Brand.** The grid uses the calendar *inside* My Brand first. Open My Brand and drag the **Content Bank** to another page (or delete it if it is empty)
5. Click **Refresh** on your grid

Your calendar needs these columns for posts to show well:

| Column | Why |
|---|---|
| a **Date** column | Posts without a date stay hidden |
| a column with **Caption** in its name | The caption under each post |
| **Content Type** with Static / Carousel / Reel | Icons and the Reels tab |
| **Status** | The status labels and filters |
| **Reel Cover** (Files), optional | The cover photo of a reel |

Put photos and videos **inside each card page**, one under the other (that is the slide order).

To use **Approve** and **Request revision**, add `Approved` and `Needs Revision` as options in your Status column.

---

## Something not working?

| What you see | What to do |
|---|---|
| "This link is missing its key" | Check your link ends with `/?k=` and your exact Password |
| "WIDGET_KEY is not set" or "PROFILE_DB is not set" | In Cloudflare: Workers & Pages > ig-grid > Settings > Variables and Secrets. Add the missing one, then click Deploy |
| "Your My Profile table is empty" | Keep the My Brand row in My Profile |
| An error about Notion | Do Step 7 again, and check you copied the whole Key |
| A post does not show | Make sure it is inside Content Bank in My Brand, then click Refresh |
| Photos do not show | Photos must be inside the card. Wait a few seconds after Refresh |
| A post will not move | It needs a Date. Pinned posts cannot move: unpin it first. On a phone, press and hold before you drag |
| The grid in Notion looks old | Click ••• on the embed > Reload |

### Change your Key, Link or Password later

1. Open [dash.cloudflare.com](https://dash.cloudflare.com)
2. Click **Workers & Pages** > **ig-grid**
3. Click **Settings** > **Variables and Secrets**
4. Change the one you need, then click **Deploy**

If you change your Password, your IG Grid link changes too. Do Step 11 again with the new link.

---

---

Made by [Jo & Teo](https://www.instagram.com/joandteo/). Free to use for your own brand.
