import React from 'react';

const videoIds = [
  'Wcesg2Igev0',
  'CNK4X2qGceA',
  'mzqqLjUF6W4',
  '0VJu6PxAHAU'
];

export default function RecordingStyles() {
  return (
    <section id="styles" className="py-24 bg-[#05070f] relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-sky-900/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6">
            <span className="w-2 h-2 rounded-full bg-sky-400"></span>
            <span className="text-sm font-medium text-sky-200 uppercase tracking-wider">Cinematic Styles</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight text-white">
            Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-amber-500">Aerial Perspectives</span>
          </h2>
          <p className="text-lg text-slate-400">
            Explore the dynamic recording styles we offer. From high-speed ActiveTrack to sweeping cinematic panoramas, we tailor the flight to your story.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {videoIds.map((id, index) => (
            <div key={id} className="relative rounded-2xl overflow-hidden bg-white/5 border border-white/10 aspect-video shadow-2xl transition-transform hover:scale-[1.02] duration-300">
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src={`https://www.youtube.com/embed/${id}?autoplay=0&rel=0`}
                title={`SkyRush Recording Style ${index + 1}`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
