import fs from 'node:fs';
import path from 'node:path';

// Uses the official logo when public/brand/logo.png exists, otherwise a plain text wordmark.
// The official logo (puzzle-piece superhero child) is not drawn or recreated here.
export default function Logo({ height = 48 }: { height?: number }) {
  const file = path.join(process.cwd(), 'public/brand/logo.png');
  if (fs.existsSync(file)) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src="/brand/logo.png" alt="Autism Hero" style={{ height, width: 'auto' }} />;
  }
  return (
    <span className="wordmark" dir="ltr" aria-label="Autism Hero">
      <b>AUTISM</b> <i>HERO</i>
    </span>
  );
}
