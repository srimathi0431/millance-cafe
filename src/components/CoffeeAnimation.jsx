import React, { useState, useEffect } from "react";
import "./CoffeeAnimation.css";

const stages = [
  "Seed Collection",
  "Grinding",
  "Brewing",
  "Serving",
  "Delivery"
];

function Bean({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 40 50" fill="none">
      <ellipse cx="20" cy="25" rx="13" ry="19"
        fill="#92501F" stroke="#61300F" strokeWidth="2"/>
      <path d="M12 9 Q29 24 15 41 Q8 30 12 9"
        fill="#C17A36" opacity=".7"/>
      <path d="M17 8 Q29 24 19 42"
        stroke="#48220E" strokeWidth="2.5"
        strokeLinecap="round" fill="none"/>
    </svg>
  );
}

function SeedSack() {
  return (
    <svg viewBox="0 0 180 160" className="coffee-art">
      <path d="M48 48 Q90 62 132 48 L145 132
        Q90 155 35 132 Z"
        fill="#C9985C" stroke="#87572B" strokeWidth="3"/>
      <path d="M48 48 Q90 67 132 48 L139 67
        Q90 82 41 67 Z" fill="#E5BC82"/>
      <path d="M44 48 Q90 20 136 48 Q110 77 69 66Z"
        fill="#AD7944" stroke="#87572B" strokeWidth="3"/>
      {[0,1,2,3,4,5,6].map(n =>
        <Bean key={n} className={`sack-bean sack-bean-${n}`}/>
      )}
      <path d="M70 90 Q90 105 110 90"
        stroke="#885326" strokeWidth="3" fill="none"/>
      <path d="M56 122 Q90 136 124 122"
        stroke="#DDB77F" strokeWidth="2" fill="none"/>
    </svg>
  );
}

function Grinder() {
  return (
    <svg viewBox="0 0 180 180" className="coffee-art">
      <ellipse cx="90" cy="36" rx="49" ry="16"
        fill="#D7A33E" stroke="#805016" strokeWidth="3"/>
      <path d="M41 36 L49 74 Q90 96 131 74 L139 36"
        fill="#B77C2E" stroke="#805016" strokeWidth="3"/>
      <ellipse cx="90" cy="37" rx="43" ry="11"
        fill="#513018"/>
      <g className="grinder-blade">
        <path d="M58 36 L122 36" stroke="#F4C55B" strokeWidth="7" strokeLinecap="round"/>
        <path d="M90 12 L90 59" stroke="#E7AE37" strokeWidth="7" strokeLinecap="round"/>
      </g>
      <path d="M65 78 L115 78 L126 139 L54 139 Z"
        fill="#122E49" stroke="#C18A2D" strokeWidth="4"/>
      <rect x="67" y="88" width="46" height="35" rx="6"
        fill="#091D31" stroke="#D9A23E" strokeWidth="3"/>
      <circle cx="90" cy="105" r="11" fill="#D9A23E"/>
      <path d="M84 105 L96 105 M90 99 L90 111"
        stroke="#4A2A10" strokeWidth="3"/>
      <path d="M73 140 L107 140" stroke="#D9A23E" strokeWidth="5"/>
    </svg>
  );
}

function Brewing() {
  return (
    <svg viewBox="0 0 180 180" className="coffee-art">
      {/* Glass cup */}
      <path d="M48 42 Q90 28 132 42 L119 137
        Q90 153 61 137 Z"
        fill="#E6EAF0" fillOpacity=".5"
        stroke="#9A713B" strokeWidth="4"/>
      
      {/* Coffee base layer - dark brown */}
      <path d="M58 95 Q90 101 122 95 L115 134
        Q90 146 65 134Z"
        fill="#4A2817" className="coffee-base-layer"/>
      
      {/* Coffee middle layer - medium brown */}
      <path d="M58 85 Q90 91 122 85 L122 95
        Q90 101 58 95Z"
        fill="#75401D" className="coffee-mid-layer"/>
      
      {/* Milk foam layer - creamy white */}
      <path d="M58 78 Q90 84 122 78 L122 85
        Q90 91 58 85Z"
        fill="#F4E8D8" className="milk-foam-layer"/>
      
      {/* Top crema layer - light brown */}
      <ellipse cx="90" cy="77" rx="32" ry="6"
        fill="#C9985C" className="crema-layer"/>
      
      {/* Cup rim */}
      <path d="M65 45 L115 45" stroke="#C9943C" strokeWidth="5"/>
      <path d="M65 59 Q90 65 115 59"
        stroke="#B17C3E" strokeWidth="3" fill="none"/>
      
      {/* Handle */}
      <path d="M132 62 Q160 65 147 100 Q137 111 122 103"
        fill="none" stroke="#B68B4C" strokeWidth="6"/>
      
      {/* Steam */}
      <g className="steam-lines">
        <path d="M72 34 Q58 18 74 5" />
        <path d="M90 30 Q78 12 94 0" />
        <path d="M108 34 Q96 18 112 5" />
      </g>
    </svg>
  );
}

function CoffeeCup() {
  return (
    <svg viewBox="0 0 180 160" className="coffee-art">
      <path d="M38 44 L132 44 L120 125
        Q85 144 50 125 Z"
        fill="#FFF9E9" stroke="#C49A58" strokeWidth="4"/>
      <path d="M47 60 Q85 72 123 60 L118 121
        Q85 136 54 121Z" fill="#573019"/>
      <ellipse cx="85" cy="59" rx="39" ry="9"
        fill="#351C0E"/>
      <path d="M132 61 Q166 57 151 103 Q143 116 124 104"
        fill="none" stroke="#C49A58" strokeWidth="8"/>
      <path d="M28 139 Q85 153 143 139"
        fill="none" stroke="#C49A58" strokeWidth="5"/>
      <g className="steam-lines">
        <path d="M65 35 Q50 18 67 5"/>
        <path d="M85 30 Q72 13 88 0"/>
        <path d="M105 35 Q92 18 109 5"/>
      </g>
    </svg>
  );
}

function Delivery() {
  return (
    <svg viewBox="0 0 210 150" className="coffee-art delivery-svg">
      <g className="delivery-moving">
        <rect x="24" y="49" width="105" height="65"
          rx="8" fill="#D9A23D" stroke="#8D5919" strokeWidth="4"/>
        <rect x="129" y="69" width="55" height="45"
          rx="6" fill="#163451" stroke="#C18A2D" strokeWidth="4"/>
        <path d="M139 73 L170 73 L170 91 L139 91Z"
          fill="#D8E9F3"/>
        <circle cx="63" cy="117" r="15"
          fill="#1D2630" stroke="#D9A23D" strokeWidth="5"/>
        <circle cx="157" cy="117" r="15"
          fill="#1D2630" stroke="#D9A23D" strokeWidth="5"/>
        <path d="M51 64 L103 64" stroke="#FFF0BD" strokeWidth="5"/>
      </g>
    </svg>
  );
}

function StageVisual({ active }) {
  const visuals = [
    <SeedSack />,
    <Grinder />,
    <Brewing />,
    <CoffeeCup />,
    <Delivery />
  ];

  return (
    <div className={`visual-stage visual-${active}`} key={active}>
      {visuals[active]}
      {active === 0 && (
        <div className="floating-beans">
          {[0,1,2,3,4].map(n =>
            <Bean key={n} className={`floating-bean float-${n}`}/>
          )}
        </div>
      )}
      {active === 1 && (
        <div className="falling-powder">
          {[0,1,2,3,4,5,6].map(n =>
            <span key={n} className={`powder-dot dot-${n}`}/>
          )}
        </div>
      )}
    </div>
  );
}

export default function CoffeeAnimation() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    // Custom timing for each stage to match GIF - slowed down
    // Stage 1 (Grinding) has 0.1sec pause, so longer duration
    const stageDurations = [
      800,  // Stage 0: Seeds (slower)
      950,  // Stage 1: Grinding (800 + 150ms pause)
      800,  // Stage 2: Brewing (slower)
      800,  // Stage 3: Serving (slower)
      800   // Stage 4: Delivery (slower)
    ];
    
    let currentStage = 0;
    let timeoutId;
    
    const scheduleNext = () => {
      timeoutId = setTimeout(() => {
        currentStage = (currentStage + 1) % 5;
        setActive(currentStage);
        scheduleNext();
      }, stageDurations[currentStage]);
    };
    
    scheduleNext();
    
    return () => {
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <section className="coffee-journey">
      <div className="journey-visual">
        {/* Animated GIF Only */}
        <img 
          src="/Animated Coffee Journey_ Beans to Delivery (1).gif" 
          alt="Coffee Journey Animation"
          className="coffee-journey-gif"
        />
      </div>

      <div className="journey-steps">
        {stages.map((step, i) => (
          <button
            type="button"
            key={step}
            className={`journey-step ${
              active === i ? "selected" : ""
            } ${i < active ? "done" : ""}`}
            onClick={() => setActive(i)}
          >
            <span className="journey-dot">
              {i < active ? "✓" : i + 1}
            </span>
            <span className="journey-name">{step}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
