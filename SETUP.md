# Setting up Pramaan

With `config.js` empty the site is a demo with made-up people. These steps make it real.

## 1. Supabase
1. Make a new project at supabase.com. Pick the Mumbai region.
2. Open **SQL Editor**, paste in everything from `supabase.sql`, and press **Run**.
3. The result shows your **contractor invite code**. Keep it private. A contractor needs it to make an account.

## 2. Connect the site
1. In Supabase, press **Connect** and copy the **Project URL** and the **publishable key**. Keys are also under Settings > API Keys.
2. Put both into `config.js`. Never put the secret key there.

## 3. Put it online
Upload the whole folder to any host for plain websites, such as Cloudflare Pages. There is nothing to build. It must be an `https` address, or the camera and location won't work.

**Buy the web address before you print the poster.** The address is inside the QR code, so changing it later means printing every poster again.

## 4. First site
1. Open the site, press **I am a contractor**, and use the invite code.
2. Make the site. Stand in the middle of it and press **Set the site's location**.
3. Open the poster, print it, and put it at the gate.
4. A worker points their phone's camera at the poster, joins, and starts work.

## Try it with made-up people first
Use two phones and made-up names. Check each of these:
- The scan works at the gate and is refused from far away.
- After the scan the camera opens for a "before" photo. The "after" photo ends the day.
- With mobile data off, the photo is kept and sent later.
- One worker can't see another worker's days.
- "Listen" speaks Hindi on the cheapest phone you have. Some phones need a Hindi voice downloaded in settings.
- Someone who speaks Hindi well has read every screen.

## Good to know
- **Forgotten PIN:** in the SQL Editor run `select pramaan.reset_pin('9876543210', '482915');` with their number and a new PIN.
- **Free plan (checked 27 Dec 2026):** 500 MB of data, and a project pauses after a week with no use. Photos are the biggest part, at most about 0.2 MB each, so there is room for roughly 2,000 photos. With a before and an after photo each, that is about 1,000 worker days. Watch the size in Supabase.
- **If scans stop working on some networks:** Indian internet companies blocked supabase.co for a while in early 2026. Sending requests through your own web address avoids that.
- **New files:** change the version at the top of `sw.js` each time you upload changes.
- **Your data:** records, photos and scan locations go only to your own Supabase project. The maps come from OpenStreetMap, so when a map is on screen its servers see the phone's internet address and which area is being looked at. Nothing else is sent to them. OpenStreetMap's free maps are for light use; a large rollout needs a paid map provider.
- **Team tools:** make your own contractor account on the site, then in the SQL Editor run `select pramaan.make_admin('9876543210');` with its number. Under My account you then get every site, all days in one download, PIN resets and deleting a person.
