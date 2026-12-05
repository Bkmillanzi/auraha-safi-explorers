# Editing the website

Everything written on aurahasafi.com — the wording, the cards, the prices, the
pictures — can be changed at **https://aurahasafi.com/admin** without touching
any code.

The design itself is not editable, and that is on purpose. Colours, fonts,
spacing and layout stay fixed so that no amount of editing can break the look
of the site.

---

## Signing in, once

The editor needs permission to change the website. That permission is a token
from GitHub, created once and then remembered by the browser.

1. Sign in to GitHub with the account that owns the site.
2. Go to **Settings → Developer settings → Personal access tokens → Fine-grained tokens**, or open
   <https://github.com/settings/personal-access-tokens/new> directly.
3. Give it a name like `Website editor`, and an expiry. A year is reasonable.
4. **Repository access** → *Only select repositories* → pick
   `Bkmillanzi/auraha-safi-explorers`.
5. **Permissions → Repository permissions** → set **Contents** to
   **Read and write**. Leave everything else alone.
6. Generate the token and copy it. GitHub shows it once.
7. Open `/admin`, paste it in, and press **Open the editor**.

The token stays in that browser and goes nowhere except GitHub. If it is ever
lost, pasted somewhere by mistake, or the laptop goes missing, delete it on the
same GitHub page and make a new one. It can only change this website.

Use the same browser each time and you will not be asked again. **Sign out** in
the top right forgets it — do that on a shared computer.

---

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
