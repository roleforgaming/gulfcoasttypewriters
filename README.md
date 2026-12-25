# Gulf Coast Typewriters website

A Coming Soon page (index.html), the comics (comics/), the full home page kept for later (home.html, hidden by _redirects), a shared stylesheet (assets/site.css) and a logo. No server code and no build step.

## Connect the contact form (Google Forms + Google Sheets)

The page has its own form. When someone sends it, the page passes the answers to a Google Form, and Google adds a row to a spreadsheet.

1. Go to forms.google.com and create a form named "Website inquiries" with these five questions, in this order:
   - Name: Short answer
   - Email: Short answer (do not turn on "Collect email addresses")
   - What is this about?: Dropdown with exactly these four options, spelled the same: `Cleaning or repair`, `A machine for sale`, `Consignment`, `Something else`
   - Which machine?: Short answer (not required)
   - Message: Paragraph
2. In Settings, leave "Restrict to users" and "Limit to 1 response" off. Anything that asks visitors to sign in will block the page.
3. Responses tab > Link to Sheets > create a new spreadsheet. Every inquiry becomes a row.
4. Responses tab > three dots > Get email notifications for new responses, so you hear about each one.
5. Find the form address and question IDs:
   - Three dots (top right) > Get pre-filled link. Type a sample answer in every question (for the dropdown pick any option), then Get link, and copy it.
   - The link looks like `https://docs.google.com/forms/d/e/LONG-ID/viewform?usp=pp_url&entry.111=Test&entry.222=a%40b.com&...`
   - In index.html, find `GFORM` (near the bottom). Set `url` to the part before `viewform`, ending in `/formResponse`, for example `https://docs.google.com/forms/d/e/LONG-ID/formResponse`.
   - Replace the five `entry.0000000001` style values with the `entry.` numbers from the link, matching the sample answers you typed (name, email, need, model, message).
6. Test on the live site, then check the spreadsheet for the row.

The page can't see whether Google accepted a submission, so it always shows "sent" once the request goes out. If test rows don't appear, the usual causes are a wrong entry number, a dropdown option spelled differently from the form, or the form requiring sign-in.

## Put it live on Cloudflare Pages

Workers & Pages > Create > Pages > Upload assets. Upload this folder, then add your domain under Custom domains.

## Update the site

- Add or change machines: edit `MACHINES` in `assets/machines.js` (it feeds the front page and every listing page). Every machine uses the same fields (brand, model, year, serial, typeface, keyboard, finish, condition, service, quirks, includes, tdb, specimen, photos). The list at the top of that file explains each one. Empty fields are not shown.
- Moving a machine between For sale, On the bench, Sold and My collection means changing its `status` to `sale`, `bench`, `sold` or `collection`.
- Add photos: put JPGs in `assets/` and list them in that machine's `photos`, for example `photos:["assets/molle-1.jpg","assets/molle-2.jpg"]`. Resize them to about 1600px wide first. More than one photo turns on the arrows, counter, swipe and thumbnail row.
- Each machine for sale has its own page at `/for-sale/<slug>/`, which is the link the Share button copies. To add one:
  1. Add the machine to `MACHINES` with a `slug` (lowercase, dashes).
  2. Copy any `for-sale/<slug>/index.html` to `for-sale/<new-slug>/index.html`. Change the slug in `data-slug`, the `<title>`, the description, `canonical` and `og:url`. Facebook reads those tags, not the script, so they must be in the file.
  3. Once the machine has photos, set `og:image` in its page to the full address of the first photo, for example `https://gulfcoasttypewriters.com/assets/molle-1.jpg`. Until then it shows the logo.
  4. Add the page to `sitemap.xml`.
- When a machine sells, set its `status` to `"sold"` and `price`, `priceLine` and `ship` to nothing. Keep its slug and its page, so an old shared link shows it as sold. Change the page's `<title>` and descriptions to say it sold.
- Edit text directly in index.html.

## Comic (the `/comics/` folder)

- The list of posts is `POSTS` at the top of `assets/posts.js`. It feeds the "From the comic" section on the front page (posts with `featured:true`, newest 3) and the list at `/comics/`.
- Each post is a folder with one file: `comics/<slug>/index.html`. The slug is lowercase with dashes, no spaces.
- The `/comics/` page is a grid. Set `thumb` on each post to the picture for its card (cropped to 8:5 from the top). Without one the card shows the logo.
- Post photos go in `assets/` as JPGs, about 1600px wide, named `<slug>-1.jpg`, `<slug>-2.jpg`.
- If `POSTS` is empty, the front page hides the blog section and `/comics/` says "First posts coming soon."

To add a post:

1. Create `comics/<slug>/index.html` from the template below.
2. Add an entry to `POSTS` in story order (the earliest event first, so a new one usually goes at the bottom) in `assets/posts.js`:
   `{slug:"my-post",date:"2026-12-19",title:"My post",thumb:"assets/my-post-1.jpg",summary:"One or two sentences.",featured:true},`
3. Add the post to `sitemap.xml`: `<url><loc>https://gulfcoasttypewriters.com/comics/SLUG/</loc><lastmod>2026-12-19</lastmod></url>`. With the first post, also add `https://gulfcoasttypewriters.com/comics/`.
4. Open the front page, `/comics/` and the post at desktop and phone width before pushing.

Template for `comics/<slug>/index.html` (change the title, description, date and body):

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>POST TITLE | Gulf Coast Typewriters</title>
<meta name="description" content="One or two sentences.">
<link rel="canonical" href="https://gulfcoasttypewriters.com/comics/SLUG/">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Gulf Coast Typewriters">
<meta property="og:title" content="POST TITLE">
<meta property="og:description" content="One or two sentences.">
<meta property="og:url" content="https://gulfcoasttypewriters.com/comics/SLUG/">
<meta property="og:image" content="https://gulfcoasttypewriters.com/assets/logo.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/assets/icon-192.png" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="/assets/icon-192.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Courier+Prime:wght@400;700&family=Special+Elite&display=swap">
<link rel="stylesheet" href="../../assets/site.css">
</head>
<body>
<a class="skip" href="#content">Skip to content</a>
<header class="top bare"><div class="wrap">
<a class="brand" href="../">Gulf Coast Typewriters</a>
</div></header>

<main id="content">
<section class="post"><article class="wrap stack">
<a class="back" href="../">&larr; All comics</a>
<header class="head"><p class="meta"><time datetime="2026-12-19">December 19, 2026</time></p><h1>POST TITLE</h1></header>
<div class="body">
<p>Paragraph.</p>
<h2>Subheading</h2>
<p>Paragraph.</p>
<figure><img src="../../assets/SLUG-1.jpg" alt="Describe the photo"><figcaption>Caption.</figcaption></figure>
</div>
<p class="ai-note">All comics represent my own human experiences, thoughts, and ideas, but the actual comic graphics are made by AI.</p>
<nav class="pager" id="pager" data-slug="SLUG" aria-label="Comics"></nav>
</article></section>
</main>

<footer><div class="wrap"><span class="n">Gulf Coast Typewriters</span><span class="loc">NAVARRE · FLORIDA</span></div></footer>

<script src="../../assets/posts.js"></script>
<script>renderPager('pager')</script>
</body>
</html>
```
