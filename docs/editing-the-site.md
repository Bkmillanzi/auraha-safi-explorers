# Editing the website

Everything written on aurahasafi.com — the wording, the cards, the prices, the
pictures — can be changed at **https://aurahasafi.com/admin** without touching
any code.

The design itself is not editable, and that is on purpose. Colours, fonts,
spacing and layout stay fixed so that no amount of editing can break the look
of the site.

---

## Your PIN

Opening the editor needs a PIN. Whoever looks after the website will give you
one — it is a few digits, like a bank card.

The editor asks for it **once a day**. Enter it in the morning and it stays
open until the end of the day; tomorrow it asks again. Closing the browser
also ends it, so on a shared or borrowed computer, close the window when you
are finished.

Ten wrong tries and the computer clears itself, and your developer will have to
set it up again. There is no way to recover a forgotten PIN — ask for a new
one rather than guessing.

### Setting up a new computer

The first time on any computer, the editor asks for an access token as well as
the PIN. That comes from your developer; it is not something you can make
yourself. Paste it, enter the PIN twice, and press **Remember this device**.
After that the computer only ever asks for the PIN.

The token is kept on that computer, scrambled so that it cannot be read
without the PIN. It is never sent anywhere except GitHub, which is where the
website is kept.

## Making a change

The sections down the left are the parts of the site. Pick one and the fields
for it appear. Under each field is a line explaining where it shows up.

- **Cards** — camps, packages, day trips, questions — are the numbered list.
  Click one to edit it. The arrows move it up and down, which is the order
  visitors see. The ✕ removes it, and asks first.
- **Add** buttons sit at the top right of each list.
- **Pictures**: *Choose a picture* takes anything from the phone or computer.
  It is shrunk and compressed in the browser before it is sent, so there is no
  need to resize anything first.
- The card on the right is what the section will actually look like. It updates
  as you type.

A gold dot next to a section name means you have changed something there and
not saved it yet.

---

## Publishing

**Save**, top right. Everything you changed is recorded in one go, and nothing
is lost from that moment on.

Your change does not appear on the live site straight away. Publishing is a
separate step your developer runs, so tell them once you have saved and they
will put it live. Once it is up, refresh — and if the page still looks the
same, add `?x=1` to the web address to get past the browser's cache.

Closing the tab with unsaved changes will prompt first. Nothing is recorded
until Save is pressed.

---

## Two things worth knowing

**Picture permissions.** Only upload photographs we took, or ones a lodge has
given us written permission to publish. Do not save pictures from
Booking.com, TripAdvisor or a lodge's own website: they belong to whoever took
them. `public/photos/stays/CREDITS.md` is where each picture's source is
recorded, and `docs/lodge-photo-request.md` has the message to send a lodge
asking for theirs.

**The "Area photo" mark.** On a camp or lodge card there is a switch saying
*this picture shows the area, not the property itself*. Leave it on unless the
picture really is of that lodge. It adds a small mark in the corner, which is
what keeps the page honest when we are illustrating a place with scenery from
the region around it.

---

## If something goes wrong

Every save is recorded, so nothing is ever truly lost. Ask your developer to
look at the history and put back any version — it takes a minute.

| What you see | What it means |
| --- | --- |
| *That token was not accepted* | It was mistyped, or it has expired. Make a new one. |
| *The token does not have permission* | It was created without **Contents: Read and write**. |
| *Someone else saved while you were editing* | Two people had the editor open. Reload and redo the change. |
| *Could not reach GitHub* | The internet dropped. Nothing was published; try again. |
| Saved, but the site looks unchanged | Expected — publishing is a separate step. Tell your developer. |
