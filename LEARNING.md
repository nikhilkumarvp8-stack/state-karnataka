# My Learning Notes

**Date:** 13 December 2026

## What we did today

1. **Checked my tools.** We ran "version" commands to see what was installed:
   - Node.js was installed but old (v20), so I **upgraded it to v26.15.0** from https://nodejs.org (Get Node.js → Windows Installer (.msi), x64).
   - npm came along with Node.js and is now **11.21.3**.
   - Git was already installed (**2.56.0**) with my name and email set.
2. **Created my first website**, called **State Karnataka**, using Next.js with TypeScript and Tailwind CSS.
3. **Made a simple homepage** with the heading "State Karnataka" and the line "Find your MLA and MP — every Karnataka constituency, mapped."
4. **Ran the website** and opened it at **http://localhost:3000**.

## What each tool is for

| Tool | What it does, in simple words |
|---|---|
| **Node.js** | Lets my computer run JavaScript (the language of websites) outside the browser. Website tools like Next.js need it. |
| **npm** | Comes with Node.js. An "app store" for code: it downloads ready-made building blocks for my website. |
| **Git** | A "save game" button for my code. It saves snapshots (called **commits**), so I can go back if I break something. |
| **Next.js** | A toolkit for building websites with React. It handles pages, speed and setup so I can focus on what the site shows. |
| **TypeScript** | JavaScript with a spell-checker: it catches mistakes before the site runs. |
| **Tailwind CSS** | A quick way to style things using short labels like `text-4xl` (big text) or `font-bold` (bold text). |

## Important files in my project

- `app/page.tsx` → **my homepage**. Edit this to change what the page shows.
- `app/layout.tsx` → **the frame around every page** (also sets the browser tab title).
- `app/globals.css` → styles for the whole site (colours, light/dark mode).
- `package.json` → the list of building blocks and the commands like `npm run dev`.
- `node_modules` → the downloaded building blocks. Never edit it.

## Useful commands

```powershell
node --version   # which version of Node.js I have
npm --version    # which version of npm I have
git --version    # which version of Git I have
npm run dev      # start my website, then open http://localhost:3000
```

## Lesson learned

`npm run dev` only works **inside the project folder** (the one with `package.json`).
Running it anywhere else gives an error like `ENOENT ... package.json`.
"ENOENT" just means "file not found".
