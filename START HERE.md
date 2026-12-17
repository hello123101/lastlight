# Put Lastlight online for free

You need a free GitHub account (github.com) and a free Cloudflare account (cloudflare.com).
Nothing to install. Takes about 10 minutes.

## 1. Put the files on GitHub
1. Unzip this folder on your computer and open it. You should see `public`, `src`, `package.json` and `wrangler.jsonc`.
2. On github.com, create a new repository. Name it `lastlight`. Private is fine.
3. On the new repository's page, choose the link to upload an existing file.
4. Drag in everything that is INSIDE the folder (not the folder itself), wait for it to finish, then press Commit changes.
   Check that `wrangler.jsonc` is at the top level of the repository.

## 2. Connect it to Cloudflare
1. In the Cloudflare dashboard, open Workers & Pages and choose Create application.
2. Choose GitHub, sign in, and pick your `lastlight` repository.
3. Keep the name exactly `lastlight`. If it asks for a deploy command, use `npx wrangler deploy`. Leave the build command empty.
4. Press Save and Deploy and wait a minute or two.

## 3. Share it
Cloudflare shows your address, something like https://lastlight.yourname.workers.dev
Open it, press Copy invite link, and send it to everyone.

## Good to know
- Stay on the Workers Free plan. If you pass a daily limit, online play pauses until the limit resets at 00:00 UTC. Solo still works.
- Anyone with the link can join and type any name. There are no accounts and no chat.
- Everyone shares one lobby, up to 64 people. Matches hold up to 30.
- To update the game later, upload the changed files to GitHub. Cloudflare redeploys by itself.

## Prefer a terminal?
With Node.js installed, run `npm install` and then `npx wrangler deploy` in this folder.
