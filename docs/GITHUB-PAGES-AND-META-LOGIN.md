# GitHub Pages and Meta login

## GitHub Pages

The frontend is a static PWA designed to run from this repository root:

```text
https://warrenwoodhouse.github.io/cityhotspots/
```

The original idea page is preserved at:

```text
https://warrenwoodhouse.github.io/cityhotspots/idea/
```

In the repository settings, GitHub Pages should deploy from the `main` branch and `/ (root)`.

## Free Meta app

City Hotspots is planned around a free Meta developer account and a free Meta app.

Warren needs to create the Meta developer app under his own account. After creation, only the public **App ID** goes into `assets/config.js`.

Never send or commit:

- Meta password
- Meta App Secret
- User access tokens

The App Secret goes only into backend secret storage.

## Configuration

After the backend is deployed, update `assets/config.js`:

```js
window.CITY_HOTSPOTS_CONFIG = {
  metaAppId: "PUBLIC_APP_ID_HERE",
  graphVersion: "v26.0",
  apiBaseUrl: "https://YOUR-WORKER.example.workers.dev",
  privacyUrl: "https://warrenwoodhouse.blogspot.com/2025/05/terms.html#privacy",
  dataDeletionUrl: "data-deletion.html"
};
```

The Continue with Meta button stays disabled until both `metaAppId` and `apiBaseUrl` are present. That is deliberate: the frontend must not pretend login is secure before the backend can verify tokens.

## Meta app settings checklist

Before switching the Meta app to Live:

- [ ] Add the exact GitHub Pages domain
- [ ] Add the exact OAuth redirect URI required by the final login flow
- [ ] Add the final privacy policy URL
- [ ] Add the data-deletion page or backend callback URL
- [ ] Request only `public_profile` and optional `email` at launch
- [ ] Set required permissions to Advanced Access where Meta requires it
- [ ] Test with Meta test users
- [ ] Test sign-out
- [ ] Test in-app account/data deletion
- [ ] Test Meta’s data-deletion callback
- [ ] Confirm no App Secret or token exists in the repository
- [ ] Switch the Meta app to Live only after the above works

## What Meta login can and cannot do

Meta login can identify a City Hotspots user through Meta’s consent flow.

City Hotspots then stores that user’s points, badges, check-ins and ratings in its own backend against the Meta user ID.

Meta does not provide a way for City Hotspots to write its badges directly onto someone’s Meta profile.
