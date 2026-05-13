export default function Home() {
  return (
    <main className="min-h-screen bg-green-50 text-gray-900">
      <section className="bg-green-800 text-white py-16 px-6 text-center">
        <h1 className="text-5xl font-bold mb-4">
          Basin Harbor Caddie Service
        </h1>

        <p className="text-xl">
          Asa Pratt & Ben Hale
        </p>

        <p className="mt-4 text-lg max-w-2xl mx-auto">
          Friendly local caddies helping golfers enjoy a better round at Basin Harbor Golf Club.
        </p>
      </section>

      <section className="max-w-5xl mx-auto py-16 px-6">
        <div className="grid md:grid-cols-2 gap-8">

          <div className="bg-white rounded-3xl shadow-xl p-10 text-center border border-green-200">
            <h2 className="text-3xl font-bold text-green-800">
              18 Holes
            </h2>

            <p className="text-6xl font-extrabold mt-6">
              $60
            </p>

            <p className="text-xl mt-2">
              + tip
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-10 text-center border border-green-200">
            <h2 className="text-3xl font-bold text-green-800">
              9 Holes
            </h2>

            <p className="text-6xl font-extrabold mt-6">
              $40
            </p>

            <p className="text-xl mt-2">
              + tip
            </p>
          </div>

        </div>

        <div className="bg-white rounded-3xl shadow-xl p-10 mt-12 border border-green-200">
          <h3 className="text-3xl font-bold mb-6 text-center">
            Services Include
          </h3>

          <ul className="space-y-4 text-xl max-w-2xl mx-auto">
            <li>• Carrying clubs</li>
            <li>• Cleaning clubs</li>
            <li>• Yardage help</li>
            <li>• Green reading assistance</li>
            <li>• Friendly on-course support</li>
          </ul>
        </div>

        <div className="text-center mt-16">
          <p className="text-2xl font-semibold">
            Interested?
          </p>

          <p className="text-lg mt-4">
            Ask for Asa Pratt or Ben Hale at Basin Harbor Golf Club.
          </p>
        </div>
      </section>
    </main>
  );
}