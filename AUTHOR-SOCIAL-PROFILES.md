# Author social profiles

The author directory and author profile pages display social profile icons only when a real HTTPS URL is configured for that author.

Edit `data/authors.json` and add the relevant full profile URLs under each author's `social` object. Supported keys are `x`, `linkedin`, `facebook`, `instagram`, `youtube`, `threads`, `substack`, `medium`, and `website`.

Example format (replace with the author's actual public profile URLs):

```json
"social": {
  "x": "https://x.com/actual-author-handle",
  "linkedin": "https://www.linkedin.com/in/actual-author-profile",
  "instagram": "https://www.instagram.com/actual-author-handle"
}
```

Leave unavailable profiles as empty strings. The site intentionally does not invent profile URLs. On small screens, profile social links become compact, accessible icon buttons.
