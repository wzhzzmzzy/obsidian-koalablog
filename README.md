# Koalablog

Write and edit articles on your own [Koalablog](https://github.com/wzhzzmzzy/koalablog) site from Obsidian. Browse the remote directory, open a public or private Markdown article, and choose **保存到博客** (Save to blog) to publish your edits. Desktop and iPhone share one plugin. The plugin interface is in Chinese. [中文使用说明](plugins/obsidian-koalablog/README.md)

## Connect your blog

1. Use Obsidian 1.15.1 or later and a Koalablog HTTPS site with the 0.2.0 plugin download and its matching server update. You need a site owner account. In the site's **Settings → Account → API tokens**, create a token for this device.
2. Install the plugin. For manual installation, copy the three GitHub release files into a folder named `koalablog` in your vault's plugins directory, or extract the ZIP from your blog dashboard there, then enable **Koalablog** under **Community plugins**.
3. Store your token in Obsidian's secret storage. In the Koalablog plugin settings, enter your site URL and the name of the secret. Choose **测试并保存连接** (Test and save connection).
4. Run **打开博客目录** (Open directory) from the command palette. Open an article, edit it and press the save icon or choose **保存到博客** from its menu. A successful save updates the live article. Unsaved edits stay in memory until Obsidian exits.

If another device saves first, compare the remote version before saving again. The plugin also supports private image attachments, templates and article links. Svelte files open in the site's web editor.

## Network and privacy

The plugin contacts your configured site to access the directory, article content, templates and private attachments. It uses your device's network by default. Desktop users can optionally route these requests through an HTTP, HTTPS or SOCKS5 proxy. On iPhone, use the device's Wi-Fi, cellular or VPN settings. If a synced vault contains a desktop proxy, confirm the system-network choice in the plugin settings on that iPhone. The proxy module is initialized only for an explicitly configured desktop proxy. The plugin has no analytics.

## Build from source

For a byte-for-byte release build, use Node.js 22.18.0 and pnpm 10.14.0. From this repository's root, run the following commands.

```sh
pnpm install --frozen-lockfile
pnpm test
pnpm build
```

The three release files are available at the repository root. GitHub Actions builds each version from its tag and signs a provenance attestation for the files. To verify a downloaded asset, run `gh attestation verify main.js --repo wzhzzmzzy/obsidian-koalablog` (substitute `styles.css` or `manifest.json` as needed). The build also creates the ZIP distributed by the blog dashboard. The same plugin source is maintained with the [Koalablog server](https://github.com/wzhzzmzzy/koalablog/tree/main/plugins/obsidian-koalablog). The four shared modules under `src/lib/files/` implement the site's file paths and creation templates.
