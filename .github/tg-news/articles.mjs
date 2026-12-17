// Public Telegram previews can expose an avatar in place of the first photo.
export function firstBlock(text) {
  const [heading,...lines] = text.trim().replace(/\r/g,'').split('\n');
  const first = lines.join('\n').trim().split(/\n[ \t]*\n/)[0].trim();
  return {title:heading.trim(),body:first};
}

export async function coverFromPage(html, profile, get) {
  function photo(page) {
    const src = /<meta property="og:image" content="([^"]+)"/i.exec(page)?.[1];
    if (!src || !/^https:\/\/(?:cdn\d+\.telesco\.pe|cdn\d+\.telegram-cdn\.org)\//i.test(src)) return '';
    return src;
  }
  const cover = photo(html), avatar = photo(profile);
  if (!cover || !avatar || cover === avatar) return '';
  const [image, icon] = await Promise.all([get(cover,true), get(avatar,true)]);
  if (image.equals(icon) || image.length < 4 || image.readUInt16BE() !== 0xffd8 || image.readUInt16BE(image.length-2)!==0xffd9) return '';
  return cover;
}
