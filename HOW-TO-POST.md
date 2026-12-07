# How to publish a blog post

You can do all of this on github.com in your browser. No apps needed.

## 1. Upload your pictures

1. Open the repo on github.com and go into the folder `assets/images/blog`.
2. Click **Add file → Upload files**, drag your pictures in, and click **Commit changes**.
3. Use simple file names with no spaces, like `okinawa-beach.jpg`.
   Big photos load slowly. Resize them to about 2000px wide first if you can.

## 2. Write the post

1. Open `_drafts/post-template.md` and copy everything in it.
2. Go into the `_posts` folder and click **Add file → Create new file**.
3. Name the file with the date first, then the web address you want, joined with dashes:
   `2027-01-15-my-post-title.md`
   The post will live at `yihuichan.com/my-post-title/`.
4. Paste the template, fill in the title, date, subtitle and picture, and write your post.
   The **Preview** tab shows roughly how the formatting comes out.
5. Click **Commit changes**.

## 3. Check it

Wait about a minute, then open the Writing page. Your post appears in the list automatically,
under its year. To see build progress, open the repo's **Actions** tab (a green tick means it's live).

## Editing or removing a post

- **Edit:** open the post's file in `_posts`, click the pencil icon, change it, then commit.
- **Hide without deleting:** move it out of `_posts` by renaming it to start with `_drafts/`
  (e.g. rename `_posts/2027-01-15-my-post.md` to `_drafts/2027-01-15-my-post.md`).
- **Delete:** open the file, click the ⋯ menu → **Delete file**, then commit.

## If something looks wrong

If the Actions tab shows a red ✗, the most common causes are:
- a missing `---` line at the top or bottom of the settings block,
- a missing quote mark in the `title:` or `subtitle:` line.
Fix it and commit again.
