# Photographs of the camps and lodges

Drop a picture of a property in here, then set `photo` on that entry in
`components/AccommodationSection.tsx`:

```tsx
photo: asset("/photos/stays/camp-bastian.jpg"),
```

Resize before committing, the same way as the rest of our photography:

```bash
sips -Z 1600 -s format jpeg -s formatOptions 68 original.jpg --out camp-bastian.jpg
```

Until a property has a photo the card draws a monogram panel instead. That is
deliberate. Do not fill the gap with a stock image or one of our own wildlife
shots: a picture that is not the property, under the property's name, is the
fastest way to make an honest operator look like a copy-and-paste site. Use
only photographs the property or the client has given us permission to publish.
