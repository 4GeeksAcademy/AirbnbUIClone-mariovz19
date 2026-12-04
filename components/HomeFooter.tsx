"use client";

/** Footer simple con enlaces de navegación. */
export default function HomeFooter() {
  return (
    <footer className="bg-[#f7f7f7] border-t border-[#ddd] mt-12">
      <div className="max-w-[1440px] mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-sm">
          <div>
            <h4 className="font-semibold mb-2">Acerca de</h4>
            <ul className="list-none p-0 space-y-1">
              <li><button type="button" className="text-[#717171] cursor-pointer">Cómo funciona</button></li>
              <li><button type="button" className="text-[#717171] cursor-pointer">Sala de prensa</button></li>
              <li><button type="button" className="text-[#717171] cursor-pointer">Inversores</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Comunidad</h4>
            <ul className="list-none p-0 space-y-1">
              <li><button type="button" className="text-[#717171] cursor-pointer">Diversidad</button></li>
              <li><button type="button" className="text-[#717171] cursor-pointer">Sostenibilidad</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Anfitrión</h4>
            <ul className="list-none p-0 space-y-1">
              <li><button type="button" className="text-[#717171] cursor-pointer">Anfitriones</button></li>
              <li><button type="button" className="text-[#717171] cursor-pointer">Compartir</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Ayuda</h4>
            <ul className="list-none p-0 space-y-1">
              <li><button type="button" className="text-[#717171] cursor-pointer">Ayuda</button></li>
              <li><button type="button" className="text-[#717171] cursor-pointer">Cancelaciones</button></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-[#ddd] mt-8 pt-4 text-xs text-[#717171]">
          &copy; 2026 AirbnbUI Clone · Demo de arquitectura de componentes · Datos simulados
        </div>
      </div>
    </footer>
  );
}