# DateOS

A date invitation disguised as a tiny desktop. Open the envelope, check the Santa Monica plans, and find the pixel-art photo tucked away in the dock.

I drew the pixel art by hand in **Pixaki**, including the panda, giraffe, and Santa Monica Ferris wheel.

**[Open the live demo](https://taugustine51.github.io/date-os/)** · HTML, CSS, and vanilla JavaScript

<p align="center">
  <a href="https://taugustine51.github.io/date-os/"><img src="docs/desktop.webp" width="75%" alt="DateOS on a laptop, with a panda peeking over a sealed envelope beside two sunlit animals"></a>
  <a href="https://taugustine51.github.io/date-os/"><img src="docs/phone.webp" width="21.65%" alt="The open invitation on a phone with a panda, a giraffe, and the Santa Monica date"></a>
</p>

## Explore the desktop

- **Invitation** opens the letter. Choose **Maybe later** to put it away or **Yes, let’s go!** to see the confirmation.
- **Calendar** and **Photo** open without losing your place in the letter.
- **Hug widget** counts hugs when you tap the panda and giraffe. The counter resets when you reload the page.
- **View** lets you switch the wallpaper or hide the widget. Use **File → Start over** to replay the invitation.

The red button closes the window and leaves an envelope on the desktop. Yellow minimizes it. Click its dock icon or choose **View → Restore window** to pick up where you left off. Green toggles zoom, as does a double-click on the title bar.

Your answer stays in the tab until you start over or reload. The page never sends an RSVP or makes a reservation.

## Run it locally

Open [`index.html`](index.html) in a browser. There are no packages to install or build steps to run.

To personalize the invitation, edit `plan` at the top of [`script.js`](script.js). The letter, confirmation, and calendar all read from this one object.

```js
const plan = { month: "December", day: 5, place: "Santa Monica" };
```

## Design notes

The [layout](styles.css) places the letter beside the wallpaper subjects on wide screens and below them on phones. A short landscape screen moves the dock to the side. The browser loads one of two WebP sizes, leaving the original full-resolution PNG in [`assets/`](assets/) for future edits.

Use **Tab** to move between controls, **Enter** to open an item, and **Esc** to close a menu or window. The floating hearts and window transitions respect the device’s reduced motion preference.
