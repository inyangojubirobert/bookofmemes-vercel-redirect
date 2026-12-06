// pages/c/[code].tsx
// A shared Clip & Earn clip: bookofmemes.cc/c/<code>. Works in any browser,
// with link previews (Open Graph / X card: title, teaser, the 9:16 clip card).
// It always names the original creator and sends people to the full original
// in the app; the "Get the app" link carries the clipper's referral code so
// a new install is credited to them (/join handles open-in-app vs. store).
import Head from 'next/head';
import type { GetServerSideProps } from 'next';

const API = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://api.bookofmemes.cc';
const SITE = 'https://bookofmemes.cc';

type Person = { username?: string | null; full_name?: string | null } | null;
interface ClipData {
  clip: { short_code: string; title: string; teaser: string; caption?: string; image_url: string; video_url?: string | null; ai_generated: boolean; hashtags: string[] };
  clipper: (Person & { referral_code?: string | null }) | null;
  original: { item_type: string; item_id: string; title: string; creator: Person; view_label: string };
}
interface Props { data: ClipData | null }

// Link previews (WhatsApp, X, Facebook) are wide (1.91:1); the clip card is 9:16.
// For Cloudinary cards, a 1200×630 version with the whole card centred on the app colour.
const previewImage = (url: string) =>
  /res\.cloudinary\.com\/[^/]+\/image\/upload\//.test(url)
    ? url.replace('/image/upload/', '/image/upload/c_pad,w_1200,h_630,b_rgb:0e1430/')
    : url;

const name = (p: Person) => (p?.username ? `@${p.username}` : p?.full_name || 'the creator');

export default function ClipPage({ data }: Props) {
  if (!data) {
    return (
      <main style={S.page}>
        <Head><title>Clip not available · Book of Memes</title><meta name="robots" content="noindex" /></Head>
        <p style={S.muted}>This clip isn&apos;t available any more.</p>
        <a href="/join" style={S.btn}>Open Book of Memes</a>
      </main>
    );
  }
  const { clip, clipper, original } = data;
  const ref = clipper?.referral_code || '';
  const joinUrl = `/join${ref ? `?ref=${encodeURIComponent(ref)}` : ''}`;
  const url = `${SITE}/c/${clip.short_code}`;
  const description = `${clip.teaser.slice(0, 180)} · Original: ${original.title} by ${name(original.creator)}`;

  return (
    <main style={S.page}>
      <Head>
        <title>{`${clip.title} · Book of Memes`}</title>
        <meta name="description" content={description} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Book of Memes" />
        <meta property="og:title" content={clip.title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={previewImage(clip.image_url)} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:url" content={url} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={clip.title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={previewImage(clip.image_url)} />
        {clip.video_url ? <meta property="og:video" content={clip.video_url} /> : null}
        {clip.video_url ? <meta property="og:video:type" content="video/mp4" /> : null}
        <link rel="canonical" href={url} />
      </Head>

      {clip.video_url ? (
        <video src={clip.video_url} poster={clip.image_url} controls playsInline loop style={S.card} />
      ) : (
        <img src={clip.image_url} alt={clip.title} style={S.card} />
      )}

      <a href={joinUrl} style={S.btn}>{original.view_label} in the app →</a>

      <h1 style={S.h1}>{clip.title}</h1>
      {clip.ai_generated ? <p style={S.ai}>AI-made clip</p> : null}
      <p style={S.body}>{clip.teaser}</p>

      <div style={S.box}>
        <p style={S.label}>Published by</p><p style={S.strong}>{name(clipper)}</p>
        <p style={S.label}>Original content</p><p style={S.strong}>{original.title}</p>
        <p style={S.label}>Original creator</p><p style={S.strong}>{name(original.creator)}</p>
      </div>

      <p style={S.muted}>Book of Memes: stories, memes, puzzles, music and more, made with Bascardo AI.</p>
    </main>
  );
}

export const getServerSideProps: GetServerSideProps<Props> = async ({ params, res }) => {
  const code = String(params?.code || '').toLowerCase();
  if (!/^([0-9a-f]{10}|[0-9a-f-]{36})$/.test(code)) { res.statusCode = 404; return { props: { data: null } }; }
  try {
    const r = await fetch(`${API}/api/clip/c/${code}`);
    const json = await r.json();
    if (!json?.success) { res.statusCode = 404; return { props: { data: null } }; }
    // Count the view (fire and forget) and let previews cache briefly.
    fetch(`${API}/api/clip/c/${code}/view`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' }).catch(() => {});
    res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
    return { props: { data: json.data as ClipData } };
  } catch {
    res.statusCode = 502;
    return { props: { data: null } };
  }
};

const S: Record<string, React.CSSProperties> = {
  page: { maxWidth: 520, margin: '0 auto', padding: '24px 16px 48px', fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif', color: '#E2E8F0', background: '#0e1430', minHeight: '100vh' },
  card: { width: '100%', maxHeight: '70vh', objectFit: 'contain', borderRadius: 16, background: '#0b1028', display: 'block' },
  btn: { display: 'block', textAlign: 'center', background: '#FFD65A', color: '#151d3d', fontWeight: 800, borderRadius: 14, padding: '14px 16px', marginTop: 14, textDecoration: 'none' },
  h1: { fontSize: 22, margin: '20px 0 4px' },
  ai: { color: '#FFD65A', fontSize: 13, margin: '0 0 8px' },
  body: { color: '#b4bdd8', fontSize: 15, lineHeight: 1.5 },
  box: { background: '#151d3d', borderRadius: 14, padding: 14, marginTop: 16 },
  label: { color: '#7b86a8', fontSize: 12, margin: '8px 0 0' },
  strong: { fontWeight: 700, margin: '2px 0 0' },
  muted: { color: '#7b86a8', fontSize: 13, marginTop: 24, textAlign: 'center' },
};
