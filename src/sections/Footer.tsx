export default function Footer() {
  return (
    <footer className="bg-midnight border-t border-electric/10 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-wrap justify-between items-center gap-6 mb-8">
          <a href="#" className="flex items-center gap-2.5 font-display font-bold text-xl">
            <span className="w-3.5 h-3.5 rounded-full bg-amber shadow-[0_0_16px_#F59E0B]" />
            Sky<span className="text-amber">Rush</span>
          </a>
          <div className="flex items-center gap-2.5 font-mono text-xs text-fog">
            <span className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_10px_#22c55e]" />
            Transport Canada certified pilot
          </div>
          <div className="flex gap-6 text-sm text-fog">
            {['#services', '#work', '#contact'].map(h => (
              <a key={h} href={h} className="hover:text-amber transition-colors capitalize">
                {h.replace('#', '')}
              </a>
            ))}
          </div>
        </div>
        <p className="text-center font-mono text-xs text-fog/50">
          © 2026 SkyRush Drone Studios · Vancouver Island, BC · The sky isn't the limit. It's the canvas.
        </p>
      </div>
    </footer>
  );
}
