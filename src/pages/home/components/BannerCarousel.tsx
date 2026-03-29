import { useState, useEffect } from 'react';

const banners = [
  'https://storage.readdy-site.link/project_files/15935bfb-66d7-4dad-9ddf-f80b9d4cc052/a29e5d8a-7fa5-4ad0-a97c-0833c324160a_Imagem.jpeg?v=b3367e669e18c6b233266aa7aae407de',
  'https://storage.readdy-site.link/project_files/15935bfb-66d7-4dad-9ddf-f80b9d4cc052/a5954b41-7f20-4823-b154-da761c9d0a04_Imagem-6.jpeg?v=3e19a598565aad1d9dc02b9e525715b5',
  'https://storage.readdy-site.link/project_files/15935bfb-66d7-4dad-9ddf-f80b9d4cc052/908c4a7c-901c-45d6-932a-934a26b29e35_Imagem-8.jpeg?v=040f3de7036bfae49c3c91633c95aef6',
];

export default function BannerCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="container mx-auto px-4 py-4 md:py-8">
      <div className="relative rounded-lg overflow-hidden w-full" style={{ height: '160px' }}>
        {banners.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`Banner Páscoa ${index + 1}`}
            className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700"
            style={{ opacity: current === index ? 1 : 0, zIndex: current === index ? 1 : 0 }}
          />
        ))}

        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2" style={{ zIndex: 2 }}>
          {banners.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                current === index ? 'bg-white scale-110' : 'bg-white/50'
              }`}
              aria-label={`Ir para slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
