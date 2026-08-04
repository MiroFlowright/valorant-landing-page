import './App.css'

function App() {


  return (
    <>
    <nav className="flex items-center justify-between px-6 py-5 md:px16 bg-black border-b border-zinc-800 sticky top-0 z-50">
        <div className="text-2x1 font-black tracking-widest hover:text-red-600">VALORANT</div>

        <ul className="justify-around md:flex gap-8 text-sm font-semibold uppercase text-zinc-300">
          <li className="hover:text-red-500">Home</li>
          <li className="hover:text-red-500">Agents</li>
          <li className="hover:text-red-500">Maps</li>
          <li className="hover:text-red-500">News</li>
        </ul>

        <a className="hidden md:inline-block bg-red-600 text-white px-6 py-2 font-bold uppercase text-sm tracking-widest hover:bg-red-700 transition">
          Play Now
        </a>
        </nav>


        {/* HERO SECTION */}
          <section className="relative bg-zinc-950 px-6 md:px-16 py-24
        flex flex-col md:flex-row items-center gap-12
        border-b border-zinc-800 text-white">
        <div>
          <span className="inline-block bg-red-600/20 text-red-500 text-xs
            font-bold uppercase tracking-widest px-4 py-1
            border border-red-600 mb-5">
            Free To Play Tactical Shooter
          </span>
          <h1 className="text-5xl md:text-6xl font-black uppercase
            leading-tight mb-6">
            Defy The Limits
          </h1>
          <div className="flex flex-col sm:flex-row gap-4 justify-center
            md:justify-start">
            <a className="bg-red-600 text-white px-8 py-3 font-bold uppercase
              tracking-wide hover:bg-red-700 transition">
              Play For Free
            </a>
            <a className="border border-zinc-600 px-8 py-3 font-bold uppercase
              tracking-wide hover:border-red-500 hover:text-red-500
              transition">
              Watch Trailer
            </a>
          </div>
        </div>
        <div className="bg-zinc-900 border border-zinc-700 w-full h-72
          md:h-96 flex items-center justify-center
          text-zinc-500 text-lg font-bold uppercase">
          [ Hero Key Art Placeholder ]
        </div>
      </section>

        <section className="bg-black px-6 md:px-16 py-10 grid grid-cols-1 md:grid-cols-4 gap-6 text-center border-b border-zinc-800 text-white">
          <div><div className="font-bold text-red-500 text-2xl">20+</div> <div>Agents</div></div>
          <div><div className="font-bold text-red-500 text-2xl">9</div> <div>Maps</div></div>
          <div><div className="font-bold text-red-500 text-2xl">8</div> <div>Rank Tiers</div></div>
          <div><div className="font-bold text-red-500 text-2xl">15M+</div> <div>Active Players</div></div>
        </section>
       {/* AGENTS ---------- */}
        <section className="px-6 md:px-16 py-20 bg-zinc-950 text-white">
        <div className="text-center max-w-xl mx-auto mb-14">
          <h2 className="text-3xl font-black uppercase">Choose Your Agent</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8"> 
          <div className="bg-zinc-900 border border-zinc-800 p-8 hover:border-red-600 transition">
            <h3 className="text-white font-bold text-sm">DUELIST</h3>
            <p className="text-sm text-zinc-400">Self sufficient fraggers who create and take space for their team to advance.</p>
          </div>
          <div className="bg-zinc-900 border border-zinc-800 p-8 hover:border-red-600 transition">
            <h3 className="text-white font-bold text-sm">CONTROLLER</h3>
            <p className="text-sm text-zinc-400">Area-denial specialists who cut off sightlines and control the pace of engagements.</p>
          </div>
          <div className="bg-zinc-900 border border-zinc-800 p-8 hover:border-red-600 transition">
            <h3 className="text-white font-bold text-sm">SENTINEL</h3>
            <p className="text-sm text-zinc-400">Defensive experts who watch flanks, plant traps, and hold down the fort.</p>
          </div>
        </div>
      </section>

      <section className="px-6 md:px-16 py-20 flex flex-col md:flex-row
        items-center gap-12 border-t border-zinc-800 text-white">
        <div className="bg-zinc-900 border border-zinc-700 w-full h-72
          md:h-96 flex items-center justify-center
          text-zinc-500 font-bold uppercase">
          [ Map Callout Placeholder ]
        </div>
        <div>
          <h2 className="text-3xl font-black uppercase mt-2 mb-5">
            Fight Across Iconic Maps
          </h2>
          <p className="text-xs">From tight corridors to wide-open sightlines, every map is built around tactical positioning, sound cues, and split-second decisions</p>
          <ul className="space-y-3">
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 bg-red-500"></span>
              9 unique maps with rotating map pool
            </li>
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 bg-red-500"></span>
              Attacker vs Defender Round Structure
            </li>
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 bg-red-500"></span>
              Spike plant and defuse objective
            </li>
          </ul>
        </div>
      </section>

      {/* // ============ Ranked / Testimonials ============= */}
      <section className="px-6 md:px-16 py-20 bg-red-600 text-white">
        <div className="text-center max-w-xl mx-auto mb-14">
          <h2 className="text-3xl font-black uppercase">Climb The Ranks</h2>
          <p className="text-white/80 text-sm">From Iron to Radiant, Pove yourself in the competitive queue.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-black/20 backdrop-blur p-8 border border-white/20">
          <p>
            "Every match feels different. The abilities completely change how you approach each round."
          </p>
          </div>
        </div>
      </section>
    <section className="px-6 md:px-16 py-20 text-center bg-zinc-950 text-white">
        <h2 className="text-3xl font-black uppercase mb-3">Ready To Drop In?</h2>
        <p className="text-zinc-400 text-sm mb-8">
          Download now and join millions of players in the fight for Radiant.
        </p>
        <a className="inline-block bg-red-600 text-white px-10 py-3 font-bold uppercase tracking-wide hover:bg-red-700 transition">
          Download Now
        </a>
      </section>

      <footer className="bg-black text-zinc-400 px-6 md:px-16 py-12 border-t border-zinc-800">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>Valorant</div>
          <div>Game</div>
          <div>Resources</div>
          <div>Contact</div>
        </div>

        <div className="border-t border-zinc-800 pt-6 text-center text-xs text-zinc-600">
          (c) 2026 Riot Games, Inc. Fan-made practice project.
        </div>
      </footer>
    </>
  )
}

export default App
