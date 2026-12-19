# Gulf Coast Typewriters website

One static page (index.html) and a logo. No server code, so Cloudflare's drag-and-drop upload works.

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

- Add or change machines: edit the `MACHINES` list near the bottom of index.html.
- Add photos: put JPGs in `assets/` and list them in that machine's `photos`, for example `photos:["assets/molle-1.jpg","assets/molle-2.jpg"]`. Resize them to about 1600px wide first.
- Edit text directly in index.html.
