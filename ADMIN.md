# Admin — editing the portfolio

Open **`/admin`** (e.g. `http://localhost:3000/admin`) and sign in.

| Tab | What you can edit |
| --- | --- |
| **Projects** | Add / edit / delete projects, upload `pre_img` (card thumbnail) and `full_img` (project page image), feature on the home page (★), reorder (↑ ↓) |
| **Profile & About** | Name, role, contact links, CV link, "open to work" badge, hero text, black-band words, About box |
| **Experience** | Jobs, education, "How I work" steps |
| **Skills** | Toolkit groups and chips |
| **Services** | "What I do" cards (text, colour, icon) |

Saving updates the live site straight away (otherwise it refreshes hourly).

## One-time setup (Firebase Console)

1. **Authentication → Sign-in method** → enable **Email/Password**.
2. **Authentication → Users → Add user** → `paisapoo@gmail.com` + a strong password.
3. **Firestore Database → Rules** → paste `firestore.rules` from this repo → **Publish**.
4. **Storage** → *Get started* if not enabled → **Rules** → paste `storage.rules` → **Publish**.
5. `pnpm install` (adds the `firebase` package) and restart `pnpm dev`.

## Where the data lives

- Projects: Firestore collection **`Projects`**. The admin keeps whatever field
  names a document already uses (e.g. `name` vs `title`). New fields it writes:
  `title, slug, client, summary, year, role, tags, color, featured, liveUrl,
  pre_img, full_img, challenge, work, result, order, updatedAt`.
- Everything else: Firestore document **`site/content`**. Anything missing falls
  back to the defaults in `app/_data/profile.ts`.
- Uploaded images: Firebase Storage under `projects/<project id>/`.

## Adding another admin

Add the email to both rules files (`in ['a@x.com', 'b@y.com']`) and set
`ADMIN_EMAILS=a@x.com,b@y.com` in `.env`.
