import Image from "next/image";

export default function ToursPage() {
  const tours = [
    {
      id: 1,
      name: "Gates of the Arctic / Kobuk Valley Combo",
      duration: "Full Day Tour • Arctic Explorer",
      description: "Experience two pristine national parks in one adventure: remote alpine peaks and vast sand dunes.",
      image: "/images/summer_2026/gates_arctic_kobuk.jpeg",
      highlights: ["National Park access", "Alpine & dunes"],
      passengers: 3,
      icon: "🏔️",
      fullDescription: "Combine two of Alaska's most spectacular national parks in one unforgettable journey. Gates of the Arctic features towering peaks and pristine valleys with exclusive air access, while Kobuk Valley showcases the Great Kobuk Sand Dunes, the largest active sand dunes in the Arctic. This full-day adventure offers unmatched diversity in landscape and wildlife viewing opportunities."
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
      fullDescription: "One of the most iconic Arctic experiences! Cross the Arctic Circle and receive an official certificate commemorating your journey to 66°33' North. This scenic flight offers stunning views of the transition zone between subarctic and Arctic ecosystems."
    },
    {
      id: 3,
      name: "Remote Support / Logistics / Exploration / Mining",
      duration: "Custom Duration • Expedition Support",
      description: "Professional aerial support for remote properties, mining operations, wilderness exploration, and expedition logistics.",
      image: "/images/summer_2026/remote_support.jpeg",
      highlights: ["Mining & exploration support", "Remote property access", "Professional logistics"],
      passengers: 3,
      icon: "🚁",
      fullDescription: "Whether you're running a remote mining claim, accessing a backcountry property, or mounting a wilderness expedition, Sven brings deep local knowledge and professional precision to every flight. From landing site assessment to full cargo and crew logistics, this isn't just a charter, it's a working partnership with a pilot who's flown Alaska's Interior and Arctic for years. Trusted by local operators, miners, and explorers across the region."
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
      fullDescription: "Witness the majesty of Denali (Mount McKinley), North America's tallest peak at 20,310 feet. Our flight provides panoramic views of the Alaska Range and surrounding glaciers. Clear days offer breathtaking photo opportunities."
    },
    {
      id: 5,
      name: "Chena Hotsprings",
      duration: "2-3 Hours • Scenic Loop",
      description: "Scenic flight to Chena Hotsprings with stunning river valley and wilderness views.",
      image: "/images/summer_2026/white_mountain.jpeg",
      highlights: ["Chena Hotsprings access", "River valley views"],
      passengers: 3,
      icon: "🏖️",
      fullDescription: "Fly the Chena River valley to one of Alaska's most beloved destinations: Chena Hotsprings. This scenic loop showcases the lush Interior wilderness in summer or the frozen river corridor in winter, and lands you at the historic resort for a soak before the flight back. A favourite with locals and visitors alike."
    },
    {
      id: 6,
      name: "Custom Adventures",
      duration: "Flexible • Your Vision",
      description: "Fully customized for your interests: fishing, hunting, expeditions and more.",
      image: "/images/summer_2026/custom_tour.jpeg",
      highlights: ["Fishing & hunting", "Remote access"],
      passengers: 3,
      icon: "🎣",
      fullDescription: "Every adventure is unique. Whether you want to fly in for fishing, hunting, photography, scientific research, or pure exploration, Sven will customize your flight to match your exact needs and timeline."
    },
  ];

  return (
    <main>
      <section className="tours" style={{ paddingTop: "200px" }}>
        <h2 className="section-title">2026 Tour Experiences</h2>
        <p className="section-subtitle">
          From scenic flightseeing to remote park expeditions, we offer unmatched access to Alaska's most pristine destinations
        </p>

        <div className="tours-grid">
          {tours.map((tour) => (
            <div key={tour.id} id={`tour-${tour.id}`} className="tour-card">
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
                <div>
                  <h3>{tour.name}</h3>
                  <div className="tour-meta">
                    <span className="passengers-badge">
                      <strong>{tour.passengers}</strong> passengers
                    </span>
                    <span className="duration-badge">{tour.duration}</span>
                  </div>
                  <p className="tour-description">{tour.fullDescription}</p>
                  <ul className="tour-highlights">
                    {tour.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
                <a href="/inquiry" className="info-button">
                  Inquire
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>


    </main>
  );
}
