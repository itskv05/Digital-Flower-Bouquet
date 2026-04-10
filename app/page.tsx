"use client";

import { useState, useEffect } from "react";

const flowersList = [
  { file: "15.png", name: "Flower 1" },
  { file: "16.png", name: "Flower 2" },
  { file: "17.png", name: "Flower 3" },
  { file: "18.png", name: "Flower 4" },
  { file: "19.png", name: "Flower 5" },
  { file: "20.png", name: "Flower 6" },
  { file: "21.png", name: "Flower 7" },
  { file: "22.png", name: "Flower 8" },
  { file: "23.png", name: "Flower 9" },
];

export default function Home() {
  const [selected, setSelected] = useState<string[]>([]);
  const [bouquet, setBouquet] = useState<any[]>([]);
  const [link, setLink] = useState("");

  const toggleFlower = (flower: string) => {
    if (selected.includes(flower)) {
      setSelected(selected.filter((f) => f !== flower));
    } else {
      if (selected.length < 9) {
        setSelected([...selected, flower]);
      }
    }
  };

  // 🌸 CIRCULAR CLUSTER LOGIC
  const generateBouquet = () => {
    if (selected.length < 3) {
      alert("Select at least 3 flowers");
      return;
    }

    const centerX = 160;
    const centerY = 200;

    const arranged = selected.map((flower, i) => {
      const angle = (i / selected.length) * 2 * Math.PI;

      const radius = selected.length > 5 ? 60 : 40;

      const x = centerX + radius * Math.cos(angle);
      const y = centerY + radius * Math.sin(angle);

      return {
        src: `/flowers/${flower}`,
        x,
        y,
        rotate: Math.random() * 20 - 10,
        scale: 1,
        z: 100 + i,
      };
    });

    setBouquet(arranged);

    const params = new URLSearchParams();
    params.set("f", selected.join(","));
    const url = `${window.location.origin}/?${params.toString()}`;
    window.history.replaceState({}, "", `?${params.toString()}`);
    setLink(url);
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const f = params.get("f");
    if (f) {
      const arr = f.split(",");
      setSelected(arr);
      setTimeout(() => generateBouquet(), 200);
    }
  }, []);

  const copyLink = () => {
    navigator.clipboard.writeText(link);
    alert("Link copied 💕");
  };

  const scrollToBuilder = () => {
    document.getElementById("builder")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-100 via-pink-50 to-pink-100 p-4 text-center">
      <h1 className="text-3xl font-semibold mb-4 text-pink-600">🌸 Build Your Bouquet</h1>

      <div id="builder">
        {/* Selection */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {flowersList.map((flower) => (
            <div key={flower.file}>
              <img src={`/flowers/${flower.file}`} onClick={() => toggleFlower(flower.file)} className={`w-20 mx-auto cursor-pointer transition ${selected.includes(flower.file) ? "border-4 border-pink-400 rounded-xl scale-110" : "opacity-80"}`} />
              <p className="text-xs mt-1 text-gray-600">{flower.name}</p>
            </div>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-3 justify-center mb-6 flex-wrap">
          <button onClick={generateBouquet} className="bg-gradient-to-r from-pink-500 to-pink-400 text-white px-6 py-2 rounded-full shadow-md hover:scale-105 transition">
            Generate 💕
          </button>

          {link && (
            <button onClick={copyLink} className="bg-white text-pink-500 border border-pink-400 px-6 py-2 rounded-full">
              Share 🔗
            </button>
          )}
        </div>

        {/* 🌸 BOUQUET DISPLAY */}
        <div className="relative w-[320px] h-[400px] mx-auto bg-gradient-to-b from-pink-100 to-pink-50 rounded-3xl shadow-xl overflow-hidden">
          {bouquet.map((f, i) => (
            <img
              key={i}
              src={f.src}
              style={{
                position: "absolute",
                left: f.x,
                top: f.y,
                transform: `translate(-50%, -50%) rotate(${f.rotate}deg) scale(${f.scale})`,
                zIndex: f.z,
              }}
              className="w-24 drop-shadow-md"
            />
          ))}

          {/* 🦋 Butterfly */}
          <img src="/flowers/29.png" className="absolute top-6 right-6 w-10 animate-bounce" />
        </div>
      </div>

      {/* CTA */}
      <div className="mt-20 text-center">
        <p className="text-gray-600 mb-4">Want to create something special? 💕</p>

        <button onClick={scrollToBuilder} className="bg-pink-500 text-white px-6 py-2 rounded-full shadow-md hover:scale-105 transition">
          Build Your Own Bouquet 🌸
        </button>

        {/* 🎂 Aesthetic Birthday Message */}
        <div className="mt-12 px-4">
          <p className="text-xl font-semibold text-pink-500 mb-2">🎉 Happy Birthday 🎂</p>

          <p className="text-lg font-medium text-gray-700 leading-relaxed">
            made with lots of <span className="text-pink-400 font-semibold">tharak</span> and <span className="text-rose-400 font-semibold">hawas</span>, in memory of dear <span className="text-purple-500 font-bold text-xl">Mr Divyanshu Rawat</span>
          </p>
        </div>
      </div>
    </div>
  );
}
