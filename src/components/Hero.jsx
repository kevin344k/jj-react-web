import React, { useState } from "react";
import video from "../assets/Video/hero_video.mp4";
import img_cajero from "/imagenes/cajeros.jpeg";
import FlipClock from "./FlipClock";
import Marquee from "./Marquee";
import { buildWaMeLink } from "../utils/links";

export default function Hero() {
  const [isOpen, setIsOpen] = useState(false);
  const [showSellUsdtAd, setShowSellUsdtAd] = useState(true);
  const [isSellUsdtOpen, setIsSellUsdtOpen] = useState(false);

  return (
    <div className="relative min-h-[80vh] flex flex-col items-center justify-center pt-20 pb-6 xl:pb-2 xl:py-10">
 
      <div className=" relative  text-center w-full   flex flex-col items-center justify-center xl:max-w-[1250px] xl:py-6">
        {showSellUsdtAd && (
          <div className="absolute right-4 sm:right-6 lg:right-15 z-20 -top-20">
            <div className="relative">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowSellUsdtAd(false);
                }}
                className="absolute -right-2 -top-2 z-30 flex h-7 w-7 items-center justify-center rounded-full bg-neutral-900/90 text-xs font-bold text-neutral-300 shadow-md ring-1 ring-white/20 transition hover:bg-red-600 hover:text-white"
                aria-label="Cerrar anuncio"
              >
                ✕
              </button>
              <button
                type="button"
                onClick={() => setIsSellUsdtOpen(true)}
                className="group flex w-[250px] items-center gap-4 rounded-2xl border border-white/15 bg-neutral-900/90 py-4 pl-4 pr-5 shadow-xl shadow-black/40 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-fm-turquesa/60 hover:shadow-fm-turquesa/10 sm:w-[285px]"
                aria-label="Venta de USDT"
              >
                <img
                  src="/imagenes/usdt-logo.png"
                  alt="USDT"
                  className="h-12 w-12 shrink-0 object-contain"
                />
                <span className="flex flex-col text-left leading-tight">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-fm-turquesa">
                    USDT · Tether
                  </span>
                  <span className="mt-1 text-[15px] font-bold text-white">
                    Venta de USDT
                  </span>
                  <span className="mt-1 text-[11px] font-medium text-neutral-400 transition group-hover:text-neutral-300">
                    Cotiza por WhatsApp
                  </span>
                </span>
                <svg
                  className="ml-auto h-4 w-4 shrink-0 text-neutral-400 transition group-hover:translate-x-0.5 group-hover:text-fm-turquesa"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        )}

        <p className="text-white text-2xl sm:text-3xl lg:text-4xl font-extrabold px-4 pb-4 lg:pb-5">
          Te ayudo a salir de la pobreza
        </p>
        <FlipClock></FlipClock>
        <p className="text-2xl sm:text-3xl font-bold p-3 pb-2 my-3 text-white lg:text-4xl lg:pb-4 lg:my-4">
          <span className=" font-extrabold bg-gradient-to-r from-[#FF8F00] to-[#FFE500] bg-clip-text text-transparent">₿ITCOIN</span>  ES SACARSE LA LOTERIA EN CAMARA LENTA
        </p>
       <div className=" flex flex-col w-full items-center justify-center">
         <div className="flex flex-col lg:flex-row gap-2 sm:gap-8 items-center justify-center md:grid md:grid-cols-2 md:w-full md:px-6  lg:flex lg:w-[80%]  w-[80%] ">
          <a
            className="p-2 font-bold font-geist py-4 rounded-xl shadow flex justify-center hover:bg-fm-turquesa_strong bg-fm-turquesa w-full transition"
            href={buildWaMeLink("mentoriaPrimary", "infoMentoriaPremium")}
          >
            Mentoria Premium
          </a>
          <a
            className="p-2 font-bold font-geist py-4 rounded-xl shadow flex justify-center hover:bg-fm-turquesa_strong bg-fm-turquesa w-full transition"
            href={buildWaMeLink("mentoriaPrimary", "mentoriaVIPPresencial")}
          >
            Mentoria VIP Presencial
          </a>
          <a
            className="p-2 font-bold font-geist py-4 rounded-xl shadow flex justify-center hover:bg-fm-turquesa_strong bg-fm-turquesa w-full transition"
            href="#sec-announce-book"
          >
            Mi libro
          </a>
          <a
            className="relative p-2 font-bold font-geist py-4 rounded-xl shadow flex justify-center hover:bg-fm-turquesa_strong bg-fm-turquesa w-full transition"
            href="/wallets&mineros"
          >
            Wallet & Mineros
            <span className="absolute -top-2 -right-2 rounded-full bg-neutral-950 px-2 py-1 text-[10px] font-extrabold leading-none text-fm-turquesa shadow-md ring-1 ring-fm-turquesa/60">
              10% OFF · ENVÍO GRATIS
            </span>
          </a>
        </div>
        <div className="flex  pt-12 divide-x divide-neutral-400 ">
            <div className="px-4 md:px-8 text-left"><span className="text-2xl text-white font-bold">
             10k <span className="text-fm-turquesa">+</span> </span>
             <p className="text-neutral-300  text-xs md:text-[16px] ">Alumnos</p></div>
            <div className="px-4 md:px-8 text-left"><span className="font-bold text-2xl text-white">
             10 <span className="text-fm-turquesa">+</span> </span>
             <p className="text-neutral-300  text-xs md:text-[16px] ">Años de experiencia</p></div>
               <div className=" px-4  md:px-8 text-left"><span className="font-bold text-2xl  text-[#ff8f00]">
            BTC </span>
             <p className="text-neutral-300  text-xs md:text-[16px] ">Autor best-seller</p></div>
            
        </div>
       </div>
      </div>

    <Marquee
          className="mt-18"
  
phrases={[
  "NO TUS LLAVES PRIVADAS, NO TUS BITCOINS",
  "VERIFICA, NO CONFÍES",
  "NOT YOUR KEYS, NOT YOUR BITCOINS",
  "NADIE LE GANA AL HOLDER",
  "NO HAGAS TRADING",
  "FIX THE MONEY, FIX THE WORLD",
]}

          duration={60}
        />


      <video
        className="absolute -z-1 inset-0 object-cover w-full h-full brightness-[0.5]"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src={video} type="video/mp4" />
      </video>
      {/* Overlay + Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 animate-fade-in"
          onClick={() => setIsOpen(false)}
        >
          {/* Contenedor del modal */}
          <div
            className="relative bg-white rounded-2xl shadow-lg  w-[95%] md:w-96 animate-fadeIn  "
            onClick={(e) => e.stopPropagation()}
          >
            {/* Botón X */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-2 right-2 text-3xl text-white hover:text-gray-800"
            >
              ✕
            </button>
            <img src={img_cajero} alt="" />

            <p className="absolute z-20 bottom-0 left-1/2 -translate-x-1/2 mb-15 px-4 py-3 w-full text-xl text-center font-luckiest text-white">
              COMPRA BITCOIN EN TU CAJERO MAS CERCANO
            </p>

            <a
              className="absolute z-10 bottom-0 left-1/2 -translate-x-1/2 mb-5 px-4 py-3  bg-neutral-900 text-white font-bold shadow-lg rounded-lg hover:text-[#F7931A] w-fit"
              href="https://linktr.ee/bitcoinecuador"
            >
              Ver ubicaciones
            </a>
          </div>
        </div>
      )}

      {/* Overlay + Modal Vender USDT */}
      {isSellUsdtOpen && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 animate-fade-in"
          onClick={() => setIsSellUsdtOpen(false)}
        >
          <div
            className="relative w-[95%] max-w-md rounded-2xl bg-white p-7 text-center shadow-2xl animate-fadeIn"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsSellUsdtOpen(false)}
              className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full text-xl text-neutral-400 transition hover:bg-neutral-100 hover:text-neutral-900"
              aria-label="Cerrar"
            >
              ✕
            </button>

            <img
              src="/imagenes/usdt-logo.png"
              alt="USDT"
              className="mx-auto mb-5 h-16 w-16 object-contain"
            />

            <p className="font-geist text-2xl font-bold tracking-tight text-neutral-900">
              Venta de USDT
            </p>

            <p className="mt-2 font-geist text-sm leading-relaxed text-neutral-500">
              Opera con seguridad y rapidez en Ecuador. Recibe una cotización
              personalizada y atención directa por WhatsApp.
            </p>

            <div className="mt-6 grid grid-cols-3 gap-2 border-y border-neutral-100 py-4 text-center">
              <div>
                <p className="font-geist text-sm font-bold text-neutral-900">Seguro</p>
                <p className="text-[11px] text-neutral-400">Operación guiada</p>
              </div>
              <div className="border-x border-neutral-100">
                <p className="font-geist text-sm font-bold text-neutral-900">Rápido</p>
                <p className="text-[11px] text-neutral-400">Respuesta directa</p>
              </div>
              <div>
                <p className="font-geist text-sm font-bold text-neutral-900">Local</p>
                <p className="text-[11px] text-neutral-400">En Ecuador</p>
              </div>
            </div>

            <a
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3.5 font-geist text-sm font-bold text-white shadow-lg shadow-[#25D366]/25 transition hover:bg-[#1ebe5d] active:scale-[0.98]"
              href={buildWaMeLink("sellusdt", "infosellUSDT")}
              target="_blank"
              rel="noreferrer"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Cotizar por WhatsApp
            </a>
          </div>
        </div>
      )}

    </div>
  );
}
