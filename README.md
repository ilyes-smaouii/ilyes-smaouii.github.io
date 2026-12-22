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

The site is built by GitHub Pages (Jekyll) from `main`. Change these text files and merge:

| File | What it holds |
|---|---|
| `en.md` | English page, served at `/` |
| `fr.md` | French page, served at `/fr/` |
| `_data/links.csv` | Links under the name, one per row |
| `_config.yml` | Name and photo |

In `en.md` and `fr.md`, the block between the `---` lines holds the headline (keep the quotes). Below it is Markdown:

```
## Section

### Title of an entry
*Dates, place*

A sentence or two.
```

To add a language, copy `en.md` and change `permalink`, `lang`, `lang_name`, `headline` and `photo_alt`.

Layout: `_layouts/default.html`. Style: `assets/style.css`.
