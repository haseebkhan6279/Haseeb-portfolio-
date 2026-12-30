/** Re-mounts on every navigation for a short fade. Opacity only: a transform would break sticky and fixed children. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
