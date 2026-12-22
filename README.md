# ilyes-smaouii.github.io
Personal homepage

## Journal

### 2025/10/17
Created repo. I just found out about GitHub pages being a thing - although I'd seen a few of them,
so I kinda knew there something like this existed -, and created this repo in consequence to that.
I'm kind of starting from scratch right now, as I'm starting to explore, but I'm assuming there
are well known templates for these things, which is probably a lot more practical.\
Update : apparently you can use `.md` files for content - well for the main index, anyway - ?\
Anyway, I'll maybe come back to this later.\
Update : added some stuff. I'll also use this as an opportunity to toy around a bit with Web development,
which I don't necessarily do too often.

### 2025/10/20
Trying out some stuff.

## Editing the site

The site is built by GitHub Pages (Jekyll) from `main`. All the page text is in two files:

| File | Page |
|---|---|
| `content/en.md` | English, at `/` (the default page) |
| `content/fr.md` | French, at `/fr/` |

- The block between the `---` lines holds the name, pitch and contact links. A field left as `""` is hidden. A link field such as `email` or `github` takes its link text from `email_text`, `github_text` and so on; if empty, a default label is used.
- `location` and `contact_invitation` are not shown at the moment.
- `## Heading` makes a section and an entry in the top menu. A section with no text is hidden.
- `### Title` makes an entry. With a `- Summary:`, `- Tags:`... list it becomes a project card (empty fields are hidden). With an `*italic*` dates line it joins a timeline. With only a comma-separated line it becomes tags.

Other files: `_layouts/default.html` (structure), `assets/style.css` (style), `assets/site.js` (theme button, cards), `_data/ui.yml` (interface labels).

## Preview before merging

With Ruby installed:

```
gem install github-pages webrick
git checkout <branch of the pull request>
LANG=C.UTF-8 github-pages serve
```

Then open http://localhost:4000.
