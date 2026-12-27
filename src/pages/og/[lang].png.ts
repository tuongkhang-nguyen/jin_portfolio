import { readFile } from 'node:fs/promises';
import type { APIRoute } from 'astro';
import satori from 'satori';
import sharp from 'sharp';
import { portfolio } from '../../data/portfolio';
import type { Lang } from '../../data/types';

/** Ảnh hiện ra khi chia sẻ link, tự tạo lúc build từ tên và vị trí trong portfolio.ts. */
export const getStaticPaths = () => [{ params: { lang: 'vi' } }, { params: { lang: 'en' } }];

const subsets = ['latin', 'latin-ext', 'vietnamese'];
const fontFamily = subsets.join(', ');

const box = (style: object, children: unknown) => ({ type: 'div', props: { style: { display: 'flex', ...style }, children } });

export const GET: APIRoute = async ({ params }) => {
  const lang = params.lang as Lang;
  const fonts = await Promise.all(
    subsets.map(async (name) => ({
      name,
      weight: 700 as const,
      data: await readFile(`node_modules/@fontsource/be-vietnam-pro/files/be-vietnam-pro-${name}-700-normal.woff`),
    })),
  );
  const scene = await readFile('src/assets/og-room.png');
  const card = box(
    { width: 1200, height: 630, position: 'relative', color: '#17322b', fontFamily },
    [
      {
        type: 'img',
        props: { src: `data:image/png;base64,${scene.toString('base64')}`, width: 1200, height: 630, style: { position: 'absolute', left: 0, top: 0 } },
      },
      box({ position: 'absolute', left: 0, top: 34, width: 1200, flexDirection: 'column', alignItems: 'center' }, [
        box({ fontSize: Math.min(100, 1900 / portfolio.name.length), lineHeight: 1.15, letterSpacing: -2 }, portfolio.name),
        box({ marginTop: 2, fontSize: 36 }, portfolio.role[lang]),
      ]),
    ],
  );
  const svg = await satori(card as Parameters<typeof satori>[0], { width: 1200, height: 630, fonts });
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
