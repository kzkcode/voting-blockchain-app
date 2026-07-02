const features = [
  {
    title: "Secure Voting",
    description:
      "Votes are signed with ECDSA digital signatures to ensure authenticity and integrity.",
  },
  {
    title: "Blockchain Explorer",
    description:
      "Every vote is stored in a custom blockchain implementation and can be inspected through the explorer.",
  },
  {
    title: "Real-time Results",
    description:
      "Voting results and rankings are updated dynamically through the backend API.",
  },
  {
    title: "Modern Full-stack Architecture",
    description:
      "The application is built with React, TypeScript, FastAPI, Docker, and custom cryptographic components.",
  },
];

const futureImprovements = [
  "Google Authentication",
  "PostgreSQL integration",
  "Server-side one-vote enforcement",
  "Admin dashboard",
  "Production deployment",
];

const AboutPage = () => {
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold">
          About This Project
        </h1>

        <p className="mt-3 text-slate-500 max-w-3xl">
          BlockVote is a custom blockchain voting system
          designed to demonstrate digital signatures,
          immutable vote storage, and modern full-stack
          application development through a product-oriented
          interface.
        </p>
      </div>

      {/* Features */}
      <section>
        <h2 className="text-2xl font-bold mb-6">
          Features
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="
                bg-white
                rounded-3xl
                border
                border-slate-200
                p-8
                shadow-sm
              "
            >
              <h3 className="text-lg font-semibold mb-3">
                {feature.title}
              </h3>

              <p className="text-slate-600 leading-7">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Tech Stack */}
      <section
        className="
          bg-white
          rounded-3xl
          border
          border-slate-200
          p-8
          shadow-sm
        "
      >
        <h2 className="text-2xl font-bold mb-8">
          Tech Stack
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-semibold mb-3">
              Frontend
            </h3>

            <ul className="space-y-2 text-slate-600">
              <li>React</li>
              <li>TypeScript</li>
              <li>Tailwind CSS</li>
              <li>Vite</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3">
              Backend
            </h3>

            <ul className="space-y-2 text-slate-600">
              <li>FastAPI</li>
              <li>Docker</li>
              <li>REST API</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3">
              Security
            </h3>

            <ul className="space-y-2 text-slate-600">
              <li>ECDSA Digital Signatures</li>
              <li>SHA-256 Hashing</li>
              <li>Custom Blockchain Logic</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Future Improvements */}
      <section
        className="
          bg-white
          rounded-3xl
          border
          border-slate-200
          p-8
          shadow-sm
        "
      >
        <h2 className="text-2xl font-bold mb-6">
          Future Improvements
        </h2>

        <ul className="space-y-3 text-slate-600">
          {futureImprovements.map((item) => (
            <li key={item}>
              {item}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default AboutPage;