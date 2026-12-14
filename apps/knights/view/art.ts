// Only approved production files go into art/. Work evidence never enters a build.
const files = import.meta.glob<string>('../art/*.png', { eager: true, import: 'default' });
export const picture = (name: string) => files['../art/' + name + '.png'];
export function portrait(id: string, css = '') {
  const src = picture(id);
  return src ? `<img alt="" class="${css}" src="${src}" draggable="false">` : '';
}
export function warmUp() {
  for (const src of Object.values(files)) {
    const img = new Image();
    img.src = src;
    void img.decode().catch(() => {});
  }
}
