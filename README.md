## Interested in this project?
Join the Discord to ask questions and get the latest updates: [https://discord.gg/TbeN7YA2F7]

## Web patcher
The ROM generator site lives in `./site` and is published at [https://robotrek.ing](https://robotrek.ing). It builds the patched ROM in your browser from your own Robotrek (USA) ROM. See [site/README.md](site/README.md) for development and deployment details. Add optional modules by listing them in `modules/manifest.json`.

## Languages and community translations
Alternative text languages and wording are curated by the community on [translate.gaia.studio](https://translate.gaia.studio/g/robotrek). When a language set is published, the site opens a pull request that adds `modules/lang-<code>/` (a `language.json` plus `strings/lang_<code>_<scene>.patch.asm` files) and lists it in `modules/manifest.json`. The base retranslation itself is the site's **GaiaLabs Retranslation** set, which publishes to `modules/base/` in the same layout (`language.json`, `strings/lang_gaialabs_<scene>.patch.asm`, and `templates.patch.asm`, a full rewrite of the speaker/window template list `string_list_08D86E` that `[TPL:n]` reads). Chapter membership for the site lives in `scripts/chapterNN_ids.json`. Do not edit those files by hand: change the text on the site instead. `npm run validate-language` checks every language module, and CI runs it on pull requests. To build with a language locally: `npm run rebuild -- <in.sfc> <out.sfc> lang-<code>` (a comma separated list selects the optional modules; language modules are never applied by default).

## Instructions
1. Make sure Node.js is installed on your local machine. For instructions go here [https://nodejs.org/en/download]
2. Edit the `.env.local` file and change `ROM_PATH` to the location of the Robotrek (USA) ROM on your local hard drive.
3. Open a terminal and run `npm run extract`. This will extract the ROM contents into the `./extracted` folder. You may use these for reference.
4. Text changes to the base retranslation are made on the site (see above), which regenerates `./modules/base`. For local experiments, edit the files in `./modules/base/strings`; a publish from the site replaces the folder. You may want to copy/paste the original strings and edit them instead of creating them from scratch.
5. When you add strings/text from a `new chunk_0#8000` file, make sure to add a corresponding `?INCLUDE 'chunk_0#8000'` entry in the patch file.
6. When you want to test your changes, open a terminal and run `npm run rebuild`. This will generate a new ROM and place it in the `./rebuilt` folder.
7. Open the rebuilt ROM in an emulator. Make sure to `Reload ROM` (if using Mesen).
