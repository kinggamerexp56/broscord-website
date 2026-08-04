BROSCORD WEBSITE — SETUP GUIDE

FILES
-----
index.html  = Website content
styles.css  = Purple/blue design
script.js   = Server address, Discord invite, copy button, and live status
favicon.svg = Browser tab icon
CNAME       = Custom domain for GitHub Pages

QUICK EDITS
-----------
Open script.js and edit:

const SITE_CONFIG = {
  serverAddress: "broscord.online",
  discordUrl: "https://discord.gg/d7bEH2pMGq"
};

The site updates those values everywhere automatically.

PUBLISH WITH GITHUB PAGES
-------------------------
1. Create a GitHub account or sign in.
2. Create a new PUBLIC repository named: broscord-website
3. Upload every file from this folder into the repository.
4. Open repository Settings > Pages.
5. Under Build and deployment:
   - Source: Deploy from a branch
   - Branch: main
   - Folder: /(root)
   - Click Save
6. Wait for GitHub to publish the temporary github.io address.
7. In Settings > Pages > Custom domain, enter:
   broscord.online
8. Only after GitHub accepts the custom domain, update the website A records at GoDaddy.
9. Keep your Minecraft SRV record. It lets Java players continue joining with:
   broscord.online

IMPORTANT DNS NOTE
------------------
The root A record currently pointing to 13.232.216.243 must eventually be replaced
with GitHub Pages' A records for the website. Do not delete the Minecraft SRV record.

GitHub Pages A records:
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153

Your Minecraft SRV record should keep sending _minecraft._tcp.broscord.online
to the Minecraft host and port 1414.

LIVE SERVER STATUS
------------------
The site checks:
https://api.mcstatus.io/v2/status/java/broscord.online

It refreshes once per minute and falls back gracefully if the status service is unavailable.
