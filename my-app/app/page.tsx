"use client";
import { useState } from "react";

const products = [
  {
    id: 1,
    name: "Брэндтэй цаасан аяга",
    desc: "Ресторан, кафе, хоолны газарт зориулсан лого хэвлэсэн цаасан аяга. Хэмжээ, өнгийг захиалгаар хийнэ.",
    img: "/636747985_1619672306216784_2275863585268121205_n.jpg",
    tags: ["Захиалгат", "Брэнд хэвлэл"],
    cat: "Цаасан аяга",
  },
  {
    id: 2,
    name: "Брэндтэй хоолны сав",
    desc: "Логотой хэвлэсэн хоолны сав. Takeaway болон хүргэлтийн бизнест тохиромжтой.",
    img: "/649754960_1639609564223058_1249642171236030083_n.jpg",
    tags: ["Захиалгат", "Takeaway"],
    cat: "Хоолны сав",
  },
  {
    id: 3,
    name: "Алтан фойл хоолны сав",
    desc: "Гал тогооны болон хүргэлтийн зориулалттай алтан фойл хоолны сав. Янз бүрийн хэмжээтэй, таглаатай иж бүрдэл.",
    img: "/681328784_1682484016602279_8309300757174583523_n.jpg",
    tags: ["Иж бүрдэл", "Таглаатай"],
    cat: "Фойл сав",
  },
  {
    id: 4,
    name: "Байгальд ээлтэй эко ланч бокс",
    desc: "100% байгальд задардаг материалаар хийгдсэн эко ланч бокс. Эрүүл мэндэд хоргүй, халуун хүйтэнд тэсвэртэй.",
    img: "/703589130_1705338537650160_3586375690274135574_n.jpg",
    tags: ["100% Эко", "Байгальд ээлтэй"],
    cat: "Ланч бокс",
    featured: true,
  },
  {
    id: 5,
    name: "Эко хүргэлтийн цүнх",
    desc: "Хүргэлт болон takeaway үйлчилгээнд зориулсан эко цүнх. 30×30×20см. Лого хэвлэлтэй. 9 өнгийн сонголт.",
    img: "/704703069_1705339170983430_5636313828487313075_n.jpg",
    tags: ["9 өнгө", "Лого хэвлэл"],
    cat: "Цүнх",
    featured: true,
  },
];

const colors = [
  { name: "Хар",    hex: "#1a1a1a" },
  { name: "Улаан",  hex: "#dc2626" },
  { name: "Ногоон", hex: "#16a34a" },
  { name: "Цэнхэр", hex: "#2563eb" },
  { name: "Улбар",  hex: "#ea580c" },
  { name: "Крафт",  hex: "#92400e" },
  { name: "Бор",    hex: "#78350f" },
  { name: "Саарал", hex: "#9ca3af" },
  { name: "Ягаан",  hex: "#db2777" },
];

export default function Home() {
  const [modal, setModal] = useState<number | null>(null);
  const selectedProduct = products.find((p) => p.id === modal);

  return (
    <div className="min-h-screen bg-[#f4f6f1]" style={{ fontFamily: "system-ui, sans-serif" }}>

      {/* ══ NAVBAR ══ */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#14532d] flex items-center justify-center shadow-lg shadow-green-900/20">
              <span className="text-[#4ade80] font-black text-lg">B</span>
            </div>
            <div>
              <p className="font-black text-gray-900 leading-none text-[15px]">Bolor Shop</p>
              <p className="text-[11px] text-[#16a34a] font-semibold mt-0.5">Хоол хийдэг савны дэлгүүр</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-gray-500">
            <a href="#products" className="hover:text-[#14532d] transition-colors">Бүтээгдэхүүн</a>
            <a href="#colors"   className="hover:text-[#14532d] transition-colors">Өнгөний сонголт</a>
            <a href="#contact"  className="hover:text-[#14532d] transition-colors">Холбоо барих</a>
          </nav>

          <a href="tel:91929330"
            className="flex items-center gap-2 bg-[#14532d] hover:bg-[#166534] text-white px-5 py-2.5 rounded-2xl text-sm font-bold transition-colors shadow-md shadow-green-900/20">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
            </svg>
            91929330
          </a>
        </div>
      </header>

      {/* ══ HERO ══ */}
      <section className="bg-[#14532d] overflow-hidden">
        <div className="max-w-6xl mx-auto px-5 py-14 md:py-20 grid md:grid-cols-2 gap-10 items-center">

          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 bg-[#4ade80]/15 border border-[#4ade80]/30 rounded-full px-4 py-1.5 text-[#4ade80] text-xs font-bold mb-6">
              🌿 Байгальд ээлтэй · Захиалгат лого хэвлэл
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-white leading-tight mb-4">
              Таны бизнест<br />
              <span className="text-[#4ade80]">тохирсон сав</span>
            </h1>
            <p className="text-green-200/70 text-sm leading-7 mb-8 max-w-sm">
              Ресторан, кафе, кэйтеринг болон хүргэлтийн бизнест зориулсан байгальд ээлтэй,
              захиалгат брэнд хэвлэлтэй хоолны савнуудыг нэг дороос олоорой.
            </p>
            <div className="flex flex-wrap gap-3 mb-10">
              <a href="#products"
                className="bg-[#4ade80] hover:bg-[#22c55e] text-[#14532d] font-black px-6 py-3 rounded-2xl transition-all hover:shadow-lg hover:shadow-green-400/30 text-sm">
                Бүтээгдэхүүн үзэх →
              </a>
              <a href="tel:91929330"
                className="border border-white/20 hover:border-white/40 hover:bg-white/5 text-white font-semibold px-6 py-3 rounded-2xl transition-all text-sm">
                📞 Захиалга өгөх
              </a>
            </div>

            {/* Mini stats */}
            <div className="flex gap-6 pt-8 border-t border-white/10">
              {[
                { n: "5+",    l: "Төрлийн бүтээгдэхүүн" },
                { n: "9",     l: "Өнгөний сонголт" },
                { n: "100%",  l: "Байгальд ээлтэй" },
              ].map((s) => (
                <div key={s.l}>
                  <p className="text-2xl font-black text-[#4ade80]">{s.n}</p>
                  <p className="text-[11px] text-green-300/60 mt-0.5 leading-snug">{s.l}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — beautiful product showcase */}
          <div className="relative h-[420px] hidden md:block">
            {/* Big center card */}
            <div
              onClick={() => setModal(4)}
              className="absolute inset-0 m-auto w-64 h-72 top-4 left-8 rounded-3xl overflow-hidden shadow-2xl shadow-black/40 cursor-pointer group border-2 border-white/10 hover:border-[#4ade80]/50 transition-all hover:scale-[1.02] z-20"
            >
              <img
                src={products[3].img}
                alt={products[3].name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <span className="text-[10px] font-bold bg-[#4ade80] text-[#14532d] px-2 py-0.5 rounded-full">⭐ Онцлох</span>
                <p className="text-white font-bold text-sm mt-1.5 leading-snug">{products[3].name}</p>
              </div>
            </div>

            {/* Top right card */}
            <div
              onClick={() => setModal(5)}
              className="absolute top-0 right-0 w-44 h-52 rounded-3xl overflow-hidden shadow-xl shadow-black/30 cursor-pointer group border-2 border-white/10 hover:border-[#4ade80]/50 transition-all hover:scale-[1.02] z-30"
            >
              <img
                src={products[4].img}
                alt={products[4].name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3">
                <p className="text-white font-bold text-xs leading-snug">{products[4].name}</p>
              </div>
            </div>

            {/* Bottom right card */}
            <div
              onClick={() => setModal(3)}
              className="absolute bottom-0 right-4 w-40 h-44 rounded-3xl overflow-hidden shadow-xl shadow-black/30 cursor-pointer group border-2 border-white/10 hover:border-[#4ade80]/50 transition-all hover:scale-[1.02] z-10"
            >
              <img
                src={products[2].img}
                alt={products[2].name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3">
                <p className="text-white font-bold text-xs leading-snug">{products[2].name}</p>
              </div>
            </div>

            {/* Decorative circles */}
            <div className="absolute top-6 left-4 w-14 h-14 rounded-full bg-[#4ade80]/10 border border-[#4ade80]/20 z-0" />
            <div className="absolute bottom-10 left-20 w-8 h-8 rounded-full bg-[#4ade80]/10 border border-[#4ade80]/20 z-0" />
          </div>
        </div>
      </section>

      {/* ══ INFO STRIP ══ */}
      <div className="bg-[#4ade80]">
        <div className="max-w-6xl mx-auto px-5 py-2.5 flex gap-8 overflow-x-auto whitespace-nowrap text-[#14532d] text-xs font-black">
          <span>🌿 100% байгальд задардаг</span>
          <span>🎨 Захиалгат лого хэвлэл</span>
          <span>📦 Бөөний захиалга</span>
          <span>🚚 Хурдан хүргэлт</span>
          <span>☎️ 91929330</span>
        </div>
      </div>

      {/* ══ FEATURES ══ */}
      <section className="max-w-6xl mx-auto px-5 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: "🌿", t: "Байгальд ээлтэй",  d: "Эко материал, задардаг" },
            { icon: "🎨", t: "Лого хэвлэл",       d: "Таны брэндээр захиалгаар" },
            { icon: "📦", t: "Бөөний захиалга",   d: "Ресторан, кафенд тохиромжтой" },
            { icon: "🚚", t: "Хурдан хүргэлт",    d: "УБ хотод хурдан хүргэнэ" },
          ].map((f) => (
            <div key={f.t} className="bg-white rounded-2xl p-5 border border-gray-100 hover:border-[#4ade80] hover:shadow-lg hover:shadow-green-100 transition-all text-center">
              <div className="text-3xl mb-3">{f.icon}</div>
              <p className="font-black text-gray-900 text-sm">{f.t}</p>
              <p className="text-gray-400 text-xs mt-1 leading-snug">{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══ PRODUCTS ══ */}
      <section id="products" className="max-w-6xl mx-auto px-5 pb-16">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 bg-[#dcfce7] text-[#166534] text-xs font-bold px-4 py-1.5 rounded-full mb-4">
            🌿 Манай бүтээгдэхүүнүүд
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900">Хоол хийдэг савнууд</h2>
          <p className="text-gray-400 mt-2 text-sm">Дарж дэлгэрэнгүйг харна уу</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => (
            <button
              key={p.id}
              onClick={() => setModal(p.id)}
              className={`group text-left bg-white rounded-3xl overflow-hidden border-2 transition-all hover:shadow-2xl hover:-translate-y-1 ${
                p.featured ? "border-[#4ade80]" : "border-gray-100 hover:border-[#4ade80]"
              }`}
            >
              <div className="relative w-full h-56 overflow-hidden bg-gray-50">
                <img
                  src={p.img}
                  alt={p.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {p.featured && (
                  <span className="absolute top-3 right-3 bg-[#14532d] text-[#4ade80] text-[10px] font-black px-3 py-1 rounded-full">
                    ⭐ Онцлох
                  </span>
                )}
              </div>
              <div className="p-5">
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {p.tags.map((tag) => (
                    <span key={tag} className="bg-[#f0fdf4] text-[#166534] text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-[#bbf7d0]">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="font-black text-gray-900 text-base leading-snug mb-2">{p.name}</h3>
                <p className="text-gray-500 text-xs leading-relaxed line-clamp-2 mb-4">{p.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-[#166534] font-black text-sm">Захиалгаар →</span>
                  <span className="w-8 h-8 bg-[#f0fdf4] rounded-full flex items-center justify-center text-[#166534] text-lg font-bold group-hover:bg-[#14532d] group-hover:text-[#4ade80] transition-colors">+</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ══ COLORS ══ */}
      <section id="colors" className="bg-white border-y border-gray-100 py-16 px-5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-2 bg-[#dcfce7] text-[#166534] text-xs font-bold px-4 py-1.5 rounded-full mb-4">
              🎨 Өнгийн сонголт
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-gray-900">Эко цүнхний өнгөнүүд</h2>
            <p className="text-gray-400 text-sm mt-2">9 өнгийн сонголттой — таны брэндэд тохируулан хийнэ</p>
          </div>
          <div className="flex flex-wrap justify-center gap-5">
            {colors.map((c) => (
              <div key={c.name} className="flex flex-col items-center gap-2 group cursor-pointer">
                <div
                  className="w-14 h-14 rounded-2xl shadow-lg border-4 border-white group-hover:scale-110 transition-transform ring-2 ring-transparent group-hover:ring-[#4ade80]"
                  style={{ backgroundColor: c.hex }}
                />
                <span className="text-xs font-bold text-gray-600">{c.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA ══ */}
      <section id="contact" className="max-w-6xl mx-auto px-5 py-16">
        <div className="bg-[#14532d] rounded-3xl p-10 md:p-14 text-center relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-[#4ade80]/10" />
          <div className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full bg-[#4ade80]/10" />
          <div className="relative z-10">
            <div className="w-16 h-16 bg-[#4ade80]/15 border border-[#4ade80]/30 rounded-3xl flex items-center justify-center text-3xl mx-auto mb-6">📞</div>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-3">Захиалга өгөх</h2>
            <p className="text-green-200/60 text-sm leading-relaxed mb-8 max-w-md mx-auto">
              Бөөний захиалга, захиалгат лого хэвлэл болон дэлгэрэнгүй мэдээллийг авахдаа
              утас эсвэл Facebook Messenger-ээр холбоо барина уу.
            </p>
            <a
              href="tel:91929330"
              className="inline-flex items-center gap-3 bg-[#4ade80] hover:bg-[#22c55e] text-[#14532d] font-black text-lg px-10 py-4 rounded-2xl transition-all hover:shadow-xl hover:shadow-green-400/30"
            >
              📞 91929330
            </a>
            <p className="text-green-300/40 text-xs mt-5">
              Facebook: Bolor Shop Mongolian · 09:00–20:00
            </p>
          </div>
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer className="bg-[#0d1f12] text-white py-10 px-5">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#14532d] rounded-xl flex items-center justify-center">
              <span className="text-[#4ade80] font-black">B</span>
            </div>
            <div>
              <p className="font-black text-sm">Bolor Shop</p>
              <p className="text-xs text-green-500/60">Хоол хийдэг савны дэлгүүр</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-6 text-sm text-white/30 justify-center">
            <span>📘 Bolor Shop Mongolian</span>
            <span>📞 91929330</span>
            <span>📍 Улаанбаатар, Монгол</span>
          </div>
        </div>
        <p className="text-center text-xs text-white/15 mt-6 max-w-6xl mx-auto">
          © 2024 Bolor Shop. Бүх эрх хуулиар хамгаалагдсан.
        </p>
      </footer>

      {/* ══ MODAL ══ */}
      {modal !== null && selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setModal(null)}
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          <div
            className="relative bg-white w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64 sm:h-72 bg-gray-50">
              <img
                src={selectedProduct.img}
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setModal(null)}
                className="absolute top-4 right-4 w-9 h-9 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-lg text-gray-600 font-bold hover:bg-white transition-colors text-lg leading-none"
              >
                ✕
              </button>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-1.5 mb-3">
                {selectedProduct.tags.map((t) => (
                  <span key={t} className="bg-[#f0fdf4] text-[#166534] text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-[#bbf7d0]">
                    {t}
                  </span>
                ))}
              </div>
              <h3 className="font-black text-gray-900 text-xl mb-2">{selectedProduct.name}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">{selectedProduct.desc}</p>
              <a
                href="tel:91929330"
                className="flex items-center justify-center gap-2 w-full bg-[#14532d] hover:bg-[#166534] text-white font-black py-4 rounded-2xl transition-colors text-base"
              >
                📞 91929330 — Захиалга өгөх
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
