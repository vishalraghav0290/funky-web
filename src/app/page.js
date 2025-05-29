"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ReactLenis } from "lenis/react";

export default function Home() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const cards 

          <div className="card" id="card-3">
            <div className="card-inner">
              <div className="card-info">
                <p>A kaleidoscope of folk motifs reimagined in digital form</p>
              </div>
              <div className="card-title">
                <h1>Kaleido</h1>
              </div>
              <div className="card-description">
                <p>
                  Ornamental symmetry inspired by folk motifs and stained-glass
                  glow. Designed as a seamless, tileable pattern for textiles,
                  wallpapers, and rich UI backgrounds.
                </p>
              </div>
              <div className="card-img">
                <img src="/img3.jpg" alt="Kaleido artwork" />
              </div>
            </div>
          </div>

          <div className="card" id="card-4">
            <div className="card-inner">
              <div className="card-info">
                <p>A portrait framed by oddball creatures and doodles</p>
              </div>
              <div className="card-title">
                <h1>Menagerie</h1>
              </div>
              <div className="card-description">
                <p>
                  A playful portrait surrounded by oddball companions—mascots,
                  monsters, and midnight snacks. Loose linework meets pastel
                  whimsy, perfect for merch, stickers, and editorial spots.
                </p>
              </div>
              <div className="card-img">
                <img src="/img4.jpg" alt="Menagerie artwork" />
              </div>
            </div>
          </div>
        </section>

        <section className="outro">
          <h1>Next Canvas Awaits</h1>
        </section>
      </ReactLenis>
    </>
  );
}
