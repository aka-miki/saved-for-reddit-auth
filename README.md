# Saved for Reddit: sign-in redirect

The OAuth redirect page for the [Saved for Reddit](https://github.com/aka-miki/saved-for-reddit) Obsidian plugin.

Reddit only redirects to `http` or `https` URLs, and Obsidian can't receive one on mobile. Set your Reddit app's redirect URI to:

```
https://aka-miki.github.io/saved-for-reddit-auth/callback.html
```

After you approve access, Reddit sends your browser here with a one-time `code` and a `state`. [`callback.js`](callback.js) passes that query straight to `obsidian://reddit-oauth`, where the plugin checks the `state` and exchanges the code for tokens. The page stores nothing, loads nothing from other sites, and sends no referrer.

This URL is in every user's Reddit app, so it must not move.
