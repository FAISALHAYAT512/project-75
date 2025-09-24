export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md text-center">
        {/* Profile Image */}
        <img
          src="faisal.jpg"
          alt="Profile"
          className="w-32 h-32 rounded-full mx-auto border-4 border-indigo-500"
        />

        {/* Name & Title */}
        <h1 className="text-3xl font-bold mt-4">Faisal Hayat</h1>
        <p className="text-indigo-600 text-lg font-medium">
          Web Developer | AI Enthusiast
        </p>

        {/* Contact Info */}
        <div className="mt-6 space-y-2 text-gray-700">
          <p>📧 faisal@example.com</p>
          <p>📞 +92 300 1234567</p>
          <p>🌍 www.faisalhayat.dev</p>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-6 mt-6 text-2xl text-indigo-600">
          <a href="https://facebook.com" target="_blank">📘</a>
          <a href="https://twitter.com" target="_blank">🐦</a>
          <a href="https://linkedin.com" target="_blank">💼</a>
          <a href="https://github.com" target="_blank">💻</a>
        </div>

        {/* Button */}
        <a
          href="mailto:faisal@example.com"
          className="mt-6 inline-block px-6 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition"
        >
          Contact Me
        </a>
      </div>
    </main>
  );
}
