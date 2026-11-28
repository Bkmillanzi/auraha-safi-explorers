# Asking the lodges for photographs

Every camp and lodge on `/accommodation` currently shows one of our own
pictures of the surrounding area, marked "Area photo". To replace those with
real pictures of each property, ask the property — almost all of them keep a
media pack and hand it over gladly, because a tour operator listing them is
free marketing.

Send this to each of the twelve, by WhatsApp or email.

---

**English**

> Hello,
>
> This is Auraha Safi Explorers, a tour operator based in Arusha. We send
> guests to you and we have just listed your property on our website at
> aurahasafi.com/accommodation.
>
> Could you send us 3–5 photographs we may use on that page, along with written
> permission to publish them? A link to your media pack or Dropbox is perfect.
> We will credit the property and link to you.
>
> If there is anything in our description of you that is out of date, tell us
> and we will correct it the same day.
>
> Thank you,
> Auraha Safi Explorers

**Kiswahili**

> Habari,
>
> Sisi ni Auraha Safi Explorers, kampuni ya utalii yenye makao Arusha.
> Tunapeleka wageni kwenu, na tumeweka hoteli/kambi yenu kwenye tovuti yetu:
> aurahasafi.com/accommodation.
>
> Tunaomba mtutumie picha 3–5 tunazoruhusiwa kutumia kwenye ukurasa huo, pamoja
> na ruhusa ya maandishi ya kuzichapisha. Link ya media pack au Dropbox
> inatosha. Tutataja jina lenu na kuweka link kwenu.
>
> Kama kuna maelezo yoyote tuliyoandika ambayo si sahihi, tujulisheni na
> tutarekebisha siku hiyo hiyo.
>
> Asanteni,
> Auraha Safi Explorers

---

## When the photos arrive

1. Resize and drop the file into `public/photos/stays/`:

   ```bash
   sips -Z 1600 -s format jpeg -s formatOptions 68 original.jpg --out public/photos/stays/camp-bastian.jpg
   ```

2. In `components/AccommodationSection.tsx`, point that stay at the new file
   and delete the two area-photo lines:

   ```tsx
   photo: asset("/photos/stays/camp-bastian.jpg"),
   // areaPhoto: true,          <- delete
   // photoSubject: "...",      <- delete
   ```

   The "Area photo" mark disappears on its own.

3. Keep the permission email. If a property ever asks you to take its pictures
   down, that message is the record that it said yes.

## What not to do

Do not save pictures from Booking.com, SafariBookings, TripAdvisor or the
lodge's own website. They belong to the photographer or the property, we have
no licence to republish them, and a reverse image search that finds a
Booking.com photograph on aurahasafi.com does far more damage to a young
operator's credibility than a plain card ever would.
