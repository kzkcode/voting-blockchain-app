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
      "Built with Next.js, TypeScript, FastAPI, Docker, and cryptographic components.",
  },
];

const futureImprovements = [
  "Refresh token authentication",
  "Unit tests",
  "Improved error handling",
  "Enhanced vote analytics",
];

const AboutPage = () => {
  return (
    <div
      className="
        w-full
        space-y-5
        sm:space-y-8
        pb-24
      "
    >
      {/* Header */}
      <div>
        <h1
          className="
            text-2xl
            sm:text-4xl
            font-bold
            tracking-tight
          "
        >
          About This Project
        </h1>

        <p
          className="
            mt-2
            text-sm
            sm:text-base
            text-slate-500
            leading-6
            max-w-3xl
          "
        >
          BlockVote is a custom blockchain voting system
          designed to demonstrate digital signatures,
          immutable vote storage, and modern full-stack
          application development.
        </p>
      </div>

      {/* Features */}
      <section>
        <h2
          className="
            text-xl
            sm:text-2xl
            font-bold
            mb-4
          "
        >
          Features
        </h2>

        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            gap-4
            sm:gap-6
          "
        >
          {features.map((feature) => (
            <div
              key={feature.title}
              className="
                bg-white
                rounded-2xl
                sm:rounded-3xl
                border
                border-slate-200
                p-4
                sm:p-8
                shadow-sm
              "
            >
              <h3
                className="
                  text-base
                  sm:text-lg
                  font-semibold
                  mb-2
                "
              >
                {feature.title}
              </h3>

              <p
                className="
                  text-sm
                  sm:text-base
                  text-slate-600
                  leading-6
                "
              >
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
          rounded-2xl
          sm:rounded-3xl
          border
          border-slate-200
          p-4
          sm:p-8
          shadow-sm
        "
      >
        <h2
          className="
            text-xl
            sm:text-2xl
            font-bold
            mb-5
          "
        >
          Tech Stack
        </h2>

        <div
          className="
            grid
            grid-cols-3
            gap-3
            sm:gap-8
          "
        >
          <TechColumn
            title="Frontend"
            items={[
              "Next.js",
              "React",
              "TypeScript",
              "Tailwind",
            ]}
          />

          <TechColumn
            title="Backend"
            items={[
              "FastAPI",
              "Docker",
              "REST API",
            ]}
          />

          <TechColumn
            title="Security"
            items={[
              "ECDSA",
              "SHA-256",
              "Blockchain",
            ]}
          />
        </div>
      </section>

      {/* Future Improvements */}
      <section
        className="
          bg-white
          rounded-2xl
          sm:rounded-3xl
          border
          border-slate-200
          p-4
          sm:p-8
          shadow-sm
        "
      >
        <h2
          className="
            text-xl
            sm:text-2xl
            font-bold
            mb-4
          "
        >
          Future Improvements
        </h2>

        <ul
          className="
            space-y-2
            text-sm
            sm:text-base
            text-slate-600
          "
        >
          {futureImprovements.map((item) => (
            <li key={item}>
              • {item}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

function TechColumn({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <div>
      <h3
        className="
          font-semibold
          text-sm
          sm:text-base
          mb-2
        "
      >
        {title}
      </h3>

      <ul
        className="
          space-y-1
          text-xs
          sm:text-sm
          text-slate-600
        "
      >
        {items.map((item) => (
          <li key={item}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AboutPage;