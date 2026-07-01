const AboutPage = () => {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-4">
        About This Project
      </h1>

      <div className="bg-white rounded-2xl p-8 shadow">
        <h2 className="text-xl font-bold mb-4">
          Tech Stack
        </h2>

        <ul className="space-y-2">
          <li>⚛️ React + TypeScript</li>
          <li>🎨 TailwindCSS</li>
          <li>🐍 FastAPI</li>
          <li>🔐 ECDSA Digital Signatures</li>
          <li>⛓️ Custom Blockchain Implementation</li>
          <li>🐳 Docker Deployment</li>
        </ul>
      </div>
    </div>
  );
};

export default AboutPage;