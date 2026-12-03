ICON CONSULTANTS – WEBSITE
==========================

Files
-----
index.html            The whole site (single page with sections)
css/style.css         All styling (colours are at the top under :root)
js/main.js            Menu, review slider, counters, WhatsApp enquiry form
images/logo.png       Original logo
images/logo-transparent.png, images/favicon.png   Logo variants
images/tours/         Tour, Sri Lanka and visa photos (cropped from the Travel Diaries posters, no prices)
images/clients/       Put the client travel photos here (the Happy Travellers section is commented out in index.html until they're ready)

Adding the client travel photos
-------------------------------
1. Name them client-1.jpg ... client-6.jpg and copy them into images/clients/
   (landscape, roughly 1200x900 px, compressed under ~300 KB each).
2. In index.html, find the "Traveller gallery" section and replace
   "Client review goes here.", "Client Name" and "Trip / Destination" in each card.
   A placeholder shows until a photo is added.

Hosting
-------
Upload everything in this folder to the web root (public_html) of iconconsultants.lk.
No server code or database is needed. The enquiry form opens WhatsApp
(+94 77 344 6146) with the message pre-filled.

Before going live, confirm with the client
------------------------------------------
- Opening hours (currently Mon–Sat 9:30 AM – 5:00 PM, Sunday closed)
- Email address (none on the site yet)

Editing tour packages
---------------------
Each package is an <article class="pkg"> block in the "Outbound tour packages" section of index.html.
- data-region decides which filter button it shows under: thailand, vietnam, malaysia, middleeast or more.
- To add one, copy a block, change the photo, duration, title and highlights, and change the
  package name inside the WhatsApp link.
- Prices are deliberately not shown. Customers enquire on WhatsApp.
