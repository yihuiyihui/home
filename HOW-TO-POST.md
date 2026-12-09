# How to publish a blog post

You can do all of this on github.com in your browser. No apps needed.

## 1. Upload your pictures

1. Open the repo on github.com and go into the folder `assets/images/blog`.
2. Click **Add file → Upload files**, drag your pictures in, and click **Commit changes**.
3. Before uploading:
   - Use simple file names with no spaces, like `okinawa-beach.jpg`.
   - Resize photos to about 1600px on the longest side and save as JPG
     (Mac: Preview → Tools → Adjust Size).
   - Remove the location (Mac: Preview → Tools → Show Inspector → ⓘ → GPS → Remove Location Info).

## 2. Write the post

1. Go into the `_posts` folder and click **Add file → Create new file**.
2. Name the file with the date first, then the web address you want, joined with dashes:
   `2027-01-15-my-post-title.md`
   The post will live at `yihuichan.com/my-post-title/`.
3. Copy the template below, paste it in, fill in the settings at the top, and write your post.
   The **Preview** tab shows roughly how the formatting comes out.
4. Click **Commit changes**.

Tip: write and edit unfinished posts somewhere else (Notes, Google Docs) — this repo is public,
so anything saved here can be seen, even if it isn't on the website yet.

## 3. Check it

Wait about a minute, then open the Writing page. Your post appears in the list automatically,
under its year. To see build progress, open the repo's **Actions** tab (a green tick means it's live).

---

## Post template

Copy everything between the two lines of `~~~` (not the `~~~` lines themselves).
Lines starting with `#` in the settings are notes for you; they never show on the site.

~~~
---
title: "My post title"
date: 2027-01-15
subtitle: "One or two sentences that sit under the title."

# Cover picture: shown at the top of the post, and on the Writing page when hovered.
image: /assets/images/blog/my-cover-picture.jpg
image_alt: "Short description of the picture, for screen readers"
image_caption: ""   # optional, e.g. "Art credit: someone"
---

Write your opening paragraph here. Leave an empty line between paragraphs.

## First section heading

Every line starting with ## becomes a section heading, and appears in the
contents list on the right of the post.

Some formatting you can use:

**bold**, *italic*, and [a link](https://example.com).

> A quote.

- A bullet point
- Another bullet point

A picture inside the post:

![Description of the picture](/assets/images/blog/another-picture.jpg)

A picture with a caption underneath:

<figure>
  <img src="/assets/images/blog/another-picture.jpg" alt="Description of the picture">
  <figcaption>Art credit: <a href="https://example.com">artist name</a></figcaption>
</figure>

## Second section heading

And so on.
~~~

---

## Editing, hiding or removing a post

- **Edit:** open the post's file in `_posts`, click the pencil icon, change it, then commit.
- **Hide without deleting:** add the line `published: false` to the settings at the top
  (between the two `---` lines). To show it again, delete that line.
- **Delete:** open the file, click the ⋯ menu → **Delete file**, then commit.
- **Put it under "Other" instead of its year:** add `group: Other` to the settings.

## If something looks wrong

If the Actions tab shows a red ✗, the most common causes are:
- a missing `---` line at the top or bottom of the settings block,
- a missing quote mark in the `title:` or `subtitle:` line.
Fix it and commit again.
