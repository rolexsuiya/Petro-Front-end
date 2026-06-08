## PWA Manifest Image Generation Guide :iphone: :watch:

- Android automatically creates splash screens based on the values in the manifest . However, _iOS and iPadOS require us to define splash screens_ :worried: as static images using link elements in the HTML.

- The challenge is that the startup image must match the exact window size of our PWA when it opens :iphone:.

- This means different ==iOS and iPadOS devices will require different images==. Additionally, we need to consider different situations on the iPad, such as landscape or portrait openings :watch, as well as multitasking modes where the PWA occupies a portion of the screen (e.g., 1/3, 1/2, or 2/3).

- To handle this, we need to use different versions of the launch image with a media query inside the media attribute.
  For automated image generation and configuration, we can use the [PWA Asset Generator] (https://github.com/onderceylan/pwa-asset-generator) tool :tada:.

> **About** :blue_book:
> Automates PWA asset generation and image declaration. Automatically generates icon and splash screen images, favicons and mstile images. Updates manifest.json and index.html files with the generated images according to Web App Manifest specs and Apple Human Interface guidelines.

### Here is an example of the CLI command used for Property Automate Project:

```js
npx pwa-asset-generator ./public/icon.png ./public/assets --background "#B20606"
```

**1. npx pwa-asset-generator**

> npx - execute the pwa-asset-generator package

**2. public/icon.png**

> icon is the source of the file that need to generate

**3. public/assets**

> destination of where the file should be placed

**4. --background**

> its a optional

---

##Initialising pwa-asset-generator

pwa-asset-generator look for folder public/assets if its not find one it will create.
` generateImages Looks like folder ./public/assets doesn't exist. Created one for you 🤔`

- Now it automaticaly store all the responsive assets in public/assets folder.

## **Two step to implement the pwa assets:**

**1.change Manifest file**
**2.change Index.html**

## 1.change Manifest file :page_facing_up:

:electric_plug:pwa-asset-generator will generate a icons content for manifest.json file.

pwa-asset-generator will show a message in CLI like :
`Below is the icons content for your manifest.json file. You can copy/paste it manually🙌`

- :point_right:We need to copy and then paste the file in manifest object's icon array inside ==vite.config.js== file.

eg:

```js
vite.config.js;
manifest: {
  icons: [
    {
      src: 'public/assets/manifest-icon-192.maskable.png',
      sizes: '192x192',
      type: 'image/png',
      purpose: 'any',
    },
  ];
}
```

## 2.change Index.html :page_facing_up:

It will generate a iOS meta tags content for your index.html :bookmark:
CLI message:
`Below is the iOS meta tags content for your index.html file. You can copy/paste it manually 🙌`

:point_right:Just copy and paste the file below this message in index.html file.
eg :

```html
<link rel="apple-touch-icon" href="public/assets/apple-icon-180.png" />

<meta name="apple-mobile-web-app-capable" content="yes" />

<link
  rel="apple-touch-startup-image"
  href="public/assets/apple-splash-2048-2732.jpg"
  media="(device-width: 1024px) and (device-height: 1366px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)"
/>
```
