export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen bg-[#050816] text-white flex items-center justify-center px-10"
    >
      <div className="max-w-7xl w-full grid md:grid-cols-2 gap-20 items-center">

        {/* Left Side */}
        <div className="flex justify-center">
          <div className="w-80 h-80 rounded-3xl overflow-hidden border border-purple-500 shadow-[0_0_50px_rgba(124,58,237,.4)]">
            <img
              src="/profile.jpg"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right Side */}
        <div>

          <p className="text-purple-400 text-lg mb-3">
            ABOUT ME
          </p>

          <h2 className="text-6xl font-bold mb-6">
            Hi, I'm
            <br />
            <span className="text-purple-500">
              Trideep Narayan Dash
            </span>
          </h2>

          <p className="text-gray-400 leading-8 text-lg">
            Passionate B.Tech CSIT student focused on Full Stack
            Development, Artificial Intelligence and Cinematic
            Storytelling. I love creating beautiful web
            experiences and intelligent applications while also
            exploring photography and filmmaking.
          </p>

          <div className="grid grid-cols-2 gap-5 mt-10">

            <div className="bg-[#10131f] rounded-2xl p-5">
              🎓
              <h3 className="font-semibold mt-2">Education</h3>
              <p className="text-gray-400">
                SOA ITER
              </p>
            </div>

            <div className="bg-[#10131f] rounded-2xl p-5">
              💻
              <h3 className="font-semibold mt-2">Developer</h3>
              <p className="text-gray-400">
                Full Stack & AI
              </p>
            </div>

            <div className="bg-[#10131f] rounded-2xl p-5">
              📷
              <h3 className="font-semibold mt-2">Photography</h3>
              <p className="text-gray-400">
                Sony A6100
              </p>
            </div>

            <div className="bg-[#10131f] rounded-2xl p-5">
              🎮
              <h3 className="font-semibold mt-2">Gaming</h3>
              <p className="text-gray-400">
                Competitive Gamer
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}