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
5. **Put my code on GitHub.** I made an empty repository, connected my project to it and pushed my code:
   https://github.com/nikhilkumarvp8-stack/state-karnataka
   - Before pushing, we checked that no secret files (like `.env`) would be uploaded.
   - GitHub first refused because my laptop was logged in to a different account. After I signed in as **nikhilkumarvp8-stack**, the push worked.
6. **Put my website online with Vercel.** Now anyone can visit it at:
   **https://state-karnataka.vercel.app**

## What each tool is for

| Tool | What it does, in simple words |
|---|---|
| **Node.js** | Lets my computer run JavaScript (the language of websites) outside the browser. Website tools like Next.js need it. |
| **npm** | Comes with Node.js. An "app store" for code: it downloads ready-made building blocks for my website. |
| **Git** | A "save game" button for my code. It saves snapshots (called **commits**), so I can go back if I break something. |
| **Next.js** | A toolkit for building websites with React. It handles pages, speed and setup so I can focus on what the site shows. |
| **TypeScript** | JavaScript with a spell-checker: it catches mistakes before the site runs. |
| **Tailwind CSS** | A quick way to style things using short labels like `text-4xl` (big text) or `font-bold` (bold text). |

## New words: repository, push, deploy

| Word | What it means, in simple words |
|---|---|
| **Repository** (or "repo") | A project folder that Git keeps track of, with all its saved snapshots. My laptop has one copy, and GitHub keeps another copy online. |
| **GitHub** | A website that stores repositories online, so my code is backed up and I can share it. |
| **Commit** | Saving a snapshot of my changes on my laptop, with a short message saying what I changed. |
| **Push** | Uploading my new commits from my laptop to GitHub. |
| **Deploy** | Putting my website on the internet so anyone can open it, not just me on `localhost`. |
| **Vercel** | A service that takes my code from GitHub, builds the website and puts it online. |

## How my live site updates itself

My GitHub repository is connected to Vercel, so **every push to GitHub updates the live site automatically**:

1. I change a file (for example `app/page.tsx`).
2. I **commit** (save a snapshot) and **push** (upload it to GitHub).
3. Vercel notices the new push, builds the site again and puts the new version online.
4. After a minute or two, https://state-karnataka.vercel.app shows my change.

So I don't need to upload anything to Vercel myself. Pushing to GitHub is enough.
Careful: anything I push goes live for everyone, so I check my site on `http://localhost:3000` first.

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
git add -A                          # pick all my changes to save
git commit -m "What I changed"      # save a snapshot
git push                            # upload to GitHub (this also updates the live site)
```

These commands only work **inside the project folder**.

## Lesson learned

`npm run dev` only works **inside the project folder** (the one with `package.json`).
Running it anywhere else gives an error like `ENOENT ... package.json`.
"ENOENT" just means "file not found".
