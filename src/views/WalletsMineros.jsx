import React from "react";
import video from "../assets/Video/hero_video.mp4";
import "../App.css";
import { buildWhatsAppApiLink } from "../utils/links";

const cards = [


  {
    title: " Jade Core ",
    subtitle:"Hardware Wallet",
    description: "Jade Core busca que los nuevos usuarios de Bitcoin puedan guardar y controlar sus propios fondos de forma sencilla, sin depender de plataformas de intercambio ni bancos, siguiendo la visión original de Satoshi Nakamoto de un sistema financiero sin intermediarios.",
    image: "https://store.blockstream.com/cdn/shop/files/2.jpg?v=1771020835&width=600",
    waLink: buildWhatsAppApiLink("walletSales", "walletJadeCore"),
    price:"155",
    simbol:"USD"

  },
  {
    title: " Jade Plus ",
    subtitle:"Hardware Wallet",
    description: "La nueva Jade Plus es la billetera fría más avanzada de Blockstream, con pantalla a color y soporte para Bitcoin y Liquid. Seguridad máxima para tus ahorros.",
    image: "https://store.blockstream.com/cdn/shop/files/2_2.jpg?v=1771356905&width=800",
    waLink: buildWhatsAppApiLink("walletSales", "walletJadePlus"),
    price:"220",
    simbol:"USD"
  },


  
  {
    title: " Jade Classic",
     subtitle:"Hardware Wallet",
    description: "La clásica Jade, billetera fría segura y económica, ideal para principiantes y usuarios avanzados. Compatible con Bitcoin y Liquid.",
    image: "https://store.blockstream.com/cdn/shop/files/Jade_Bitcoin_Hardware_Wallet_-_Green_-_Front.png?v=1767373365&width=800",
    waLink: buildWhatsAppApiLink("walletSales", "walletJade"),
    price:"120",
    simbol:"USD"
  },
  {
    title: "Bitcoins Miner Bitaxes Gamma 601",
     subtitle:"Minero",
    description: "Uno de los mineros potentes y eficientes del mercado. Perfecto para minería de Bitcoin.",
    image: "https://m.media-amazon.com/images/I/61wNXnDuSyL._AC_SX466_PIbundle-99,TopRight,0,0_SH20_.jpg",
    waLink: buildWhatsAppApiLink("walletSales", "walletGamma601")
  },
    {
    title: "LILYGO T-Display-S3 ESP32-S3 TTGO Development Board",
     subtitle:"Generador de Entropía",
    description: "Crea tu propia wallet!,Genera tu propia frase semilla ",
    image: "https://m.media-amazon.com/images/I/51NRszXfwgL._AC_SL1000_.jpg",
    waLink: buildWhatsAppApiLink("walletSales", "esp32EntropiGenerator"),
     price:"75",
    simbol:"USD"
  },
   {
    title: "KIT Placa metálica",
     subtitle:"Almacenamiento de frases semilla",
    description: "Compatible con formato de 12 y 24 palabras + passphrase",
    image: "/imagenes/placa_de_metal.jpg",
    waLink: buildWhatsAppApiLink("walletSales", "placa_de_metal"),
     price:"37",
    simbol:"USD"
  },
  ,
   {
    title: "Juego Dados de casino grado AAA",
     subtitle:"",
    description: "",
    image: "https://m.media-amazon.com/images/I/71Ke8DtYAdL._AC_SY300_SX300_QL70_FMwebp_.jpg",
    waLink: buildWhatsAppApiLink("walletSales", "juego_dados"),
     price:"28",
    simbol:"USD"
  }
];

export default function WalletsMineros({ onBack }) {
  return (
    <div className="relative min-h-screen w-full">
      {/* Video de fondo que cubre todo el contenido */}
      <div className="absolute top-0 left-0 w-full h-full z-[-1]">
        <video
          className="w-full h-full object-cover brightness-[0.5]"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src={video} type="video/mp4" />
        </video>
      </div>
      <nav id="navBar" className=" bg-[#182025] py-3  px-12 flex items-start justify-start  w-full">
                   <button
        onClick={onBack}
        className="flex items-center gap-3 shadow-md text-neutral-900 border border-neutral-600 hover:border-fm-turquesa hover:shadow-xl hover:brightness-110 rounded-xl py-1 px-3 text-lg font-bold transition bg-white dark:bg-fm-Very-dark-Blue dark:text-neutral-200"
      >
        <svg width="20px" height="20px" viewBox="-19.04 0 75.803 75.803" xmlns="http://www.w3.org/2000/svg">
  <g id="Group_64" data-name="Group 64" transform="translate(-624.082 -383.588)">
    <path id="Path_56" data-name="Path 56" d="M660.313,383.588a1.5,1.5,0,0,1,1.06,2.561l-33.556,33.56a2.528,2.528,0,0,0,0,3.564l33.556,33.558a1.5,1.5,0,0,1-2.121,2.121L625.7,425.394a5.527,5.527,0,0,1,0-7.807l33.556-33.559A1.5,1.5,0,0,1,660.313,383.588Z" fill="#00000"/>
  </g>
</svg> Volver 
      </button>
            
            </nav>
         
     <div className="flex  flex-col  w-full h-full items-center justify-center">
            <h1 className="text-3xl font-bold my-8 text-center  text-neutral-200 dark:text-fm-turquesa">Mineros y Wallets</h1>
      <div className="mx-4 mb-8 w-[calc(100%-2rem)] max-w-[760px] overflow-hidden rounded-2xl border border-fm-turquesa/50 bg-neutral-950/90 px-5 py-5 shadow-[0_12px_40px_rgba(45,212,191,0.12)] backdrop-blur-md md:px-8">
        <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-fm-turquesa text-neutral-950 shadow-lg shadow-fm-turquesa/20">
              <span className="text-lg font-black">-10%</span>
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-fm-turquesa">Oferta especial</p>
              <p className="mt-1 text-xl font-black text-white md:text-2xl">10% de descuento</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white">
            <svg className="h-7 w-7 text-fm-turquesa" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M3 6h11v11H3zM14 10h4l3 3v4h-7z" />
              <circle cx="7" cy="18" r="2" />
              <circle cx="18" cy="18" r="2" />
            </svg>
            <div className="text-left">
              <p className="text-xs text-neutral-400">Envío a tu puerta</p>
              <p className="font-bold">Envío gratis</p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap gap-5 lg:gap-9  justify-center ">

     
        {cards.map((card, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl shadow-xl p-6 flex flex-col border border-neutral-300 hover:scale-105 transition duration-300 dark:bg-fm-Very-dark-Blue dark:border-neutral-600 w-[340px] min-h-[480px] mb-8 relative overflow-hidden"
          >
      {card.price && (
  <div className="absolute right-4 top-4 flex flex-col items-end">
    <span className="mb-1 rounded-full bg-fm-turquesa px-2 py-1 text-xs font-black text-neutral-950 shadow-md">-10%</span>
    <div className="rounded-xl border border-fm-turquesa/40 bg-neutral-950/95 px-3 py-2 text-right text-white shadow-lg backdrop-blur">
      <p className="text-xs text-neutral-400 line-through">
        {card.price} {card.simbol}
      </p>
      <p className="text-2xl font-black text-fm-turquesa">
        {(Number(card.price) * 0.9).toFixed(0)}
        <span className="ml-1 text-xs text-white">{card.simbol}</span>
      </p>
    </div>
  </div>
)}
            <div className="flex justify-center items-center mb-6">
              <img
                src={card.image}
                alt={card.title}
                className="w-[130px] h-[150px] object-cover  bg-white"
              />
            </div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2 dark:text-neutral-300 min-h-[56px] text-center">{card.title}</h2>
            <span className="text-sm text-neutral-900 font-bold mb-4">{card.subtitle}</span>
            <p className="text-gray-600 mb-4 dark:text-neutral-400 min-h-[72px] text-left">{card.description}</p>
            <div className="flex-grow" />
            <a
              href={card.waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-fm-turquesa rounded-full text-black py-2 px-4 hover:bg-fm-turquesa_strong hover:font-semibold transition text-center mt-4 text-lg font-semibold w-full"
            >
              Pedir
            </a>
          </div>
        ))}
      </div>

     </div>
    </div>
  );
}
