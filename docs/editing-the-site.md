# Editing the website

Everything written on aurahasafi.com — the wording, the cards, the prices, the
pictures — can be changed at **https://aurahasafi.com/admin** without touching
any code.

The design itself is not editable, and that is on purpose. Colours, fonts,
spacing and layout stay fixed so that no amount of editing can break the look
of the site.

---

## Your PIN

Go to **aurahasafi.com/admin** and enter your PIN. That is the whole of it —
there is nothing else to set up, and it works on any computer, tablet or phone.

The editor asks for the PIN **once a day**. Enter it in the morning and it
stays open until the end of the day; tomorrow it asks again. Closing the
browser ends it too, so on a shared or borrowed device, close the window when
you are finished.

Eight wrong tries and it stops accepting the PIN for fifteen minutes — even
the right one. That is there to keep other people out, not you. Wait the
fifteen minutes and try again, or ask your developer to clear it straight
away. A forgotten PIN cannot be looked up by anyone; ask for a new one.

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

**Save and publish**, top right. Everything you changed goes out together.

It takes about a minute. You will see it working — *rebuilding the site*, then
*publishing* — and then a green line saying it is live. Refresh the website to
see it; if it still looks the same, add `?x=1` to the end of the web address to
get past your browser's memory of the old page.

Closing the tab with unsaved changes will warn you first. Nothing goes out
until you press the button.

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
