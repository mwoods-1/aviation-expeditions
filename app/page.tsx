import Image from "next/image";

export default function Home() {
  const tours = [
    {
      id: 1,
      name: "Gates of the Arctic / Kobuk Valley Combo",
      duration: "Full Day Tour • Arctic Explorer",
      description: "Experience two pristine national parks in one adventure—remote alpine peaks and vast sand dunes.",
      image: "/images/summer_2026/gates_arctic_kobuk.jpeg",
      highlights: ["National Park access", "Alpine & dunes"],
      passengers: 3,
      icon: "🏔️",
    },
    {
      id: 2,
      name: "Arctic Circle Flight",
      duration: "2-3 Hours • Bucket List",
      description: "Cross the Arctic Circle and earn an official certificate.",
      image: "/images/summer_2026/arctic_circle.jpeg",
      highlights: ["Arctic Circle crossing", "Official certificate"],
      passengers: 3,
      icon: "🎯",
    },
    {
      id: 3,
      name: "Remote Support / Logistics / Exploration / Mining",
      duration: "Custom Duration • Expedition Support",
      description: "Professional aerial support for remote properties, mining operations, and wilderness access. Full logistics and landing coordination.",
      image: "/images/summer_2026/remote_support.jpeg",
      highlights: ["Remote property access", "Professional logistics"],
      passengers: 3,
      icon: "🚁",
    },
    {
      id: 4,
      name: "Denali Vista",
      duration: "3-4 Hours • Mountain Majesty",
      description: "View North America's tallest mountain from the air.",
      image: "/images/summer_2026/denali_vista.jpeg",
      highlights: ["Mount Denali viewing", "Alaska Range scenery"],
      passengers: 3,
      icon: "⛰️",
    },
    {
      id: 5,
      name: "Chena Hotsprings",
      duration: "2-3 Hours • Scenic Loop",
      description: "Scenic flight to Chena Hotsprings with stunning river valley and wilderness views.",
      image: "/images/summer_2026/white_mountain.jpeg",
      highlights: ["Mountain views", "Hotsprings access"],
      passengers: 3,
      icon: "🏖️",
    },
    {
      id: 6,
      name: "Custom Adventures",
      duration: "Flexible • Your Vision",
      description: "Fully customized for your interests—fishing, hunting, expeditions & more.",
      image: "/images/summer_2026/custom_tour.jpeg",
      highlights: ["Fishing & hunting", "Remote access"],
      passengers: 3,
      icon: "🎣",
    },
  ];

  return (
    <main>
      {/* Hero Section */}
      <section
        className="hero"
        style={{
          backgroundImage: "url('/images/summer_2026/remote_support.jpeg')",
        }}
      >
        {/* Cloud Layers for Parallax Effect */}
        <div className="cloud-layer cloud-1"></div>
        <div className="cloud-layer cloud-2"></div>
        <div className="cloud-layer cloud-3"></div>

        <div className="hero-content">
          <div className="hero-tag">✈️ Flightseeing Tours - Departing Fairbanks</div>
          <h1>Fly Interior Alaska and the Arctic</h1>
          <p>
            Soar the skies with a local pilot who knows every peak and valley. From scenic flightseeing to remote mining support, and wilderness expeditions — we fly it all.
          </p>
          <div className="cta-group">
            <a href="/tours" className="cta-button cta-primary">
              <span>Explore Tours</span>
            </a>
            <a href="/meet-your-pilot" className="cta-button cta-secondary">
              <span>Meet the Pilot</span>
            </a>
          </div>
        </div>
      </section>

      {/* Tours Section */}
      <section className="tours">
        <h2 className="section-title">2026 Flight/Tour Experiences</h2>
        <p className="section-subtitle">From scenic flightseeing to remote park expeditions...</p>

        <div className="tours-grid">
          {tours.map((tour) => (
            <div key={tour.id} className="tour-card">
              <div className="tour-image">
                <Image
                  src={tour.image}
                  alt={tour.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  style={{ objectFit: "cover" }}
                  loading="lazy"
                />
              </div>
              <div className="tour-info">
                <h3>{tour.name}</h3>
                <div className="tour-meta">
                  <span className="passengers-badge">
                    <strong>{tour.passengers}</strong> passengers
                  </span>
                  <span className="duration-badge">{tour.duration}</span>
                </div>
                <a href={`/tours#tour-${tour.id}`} className="info-button">
                  Learn More
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Book Now Section */}
      <section
        className="book-now"
        style={{
          backgroundImage:
            "url('/aviation-expeditions-images/book-now-planes.jpg')",
        }}
      >
        <div className="book-container">
          <h2 className="section-title">Ready to Book Your Arctic Adventure?</h2>
          <p className="section-subtitle" style={{ marginTop: "1.5rem" }}>Contact Sven to plan your custom flight experience</p>
          <div className="book-cta">
            <a href="/inquiry" className="cta-button cta-primary">
              <span>Inquire Now</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
