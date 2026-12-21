import { useCallback } from "react";
import { GoogleMap, Marker, useLoadScript } from "@react-google-maps/api";
import { MapPin, Phone, Clock } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import postoNorteSul from "@/assets/posto-carretao2.jpg?responsive";
import AnimatedStat from "@/components/site/AnimatedStat";

interface Unit {
  category: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  hours: string;
  lat: number;
  lng: number;
}


const center = {
  lat: -26.2273,
  lng: -51.0864,
};

const mapContainerStyle = {
  width: "100%",
  height: "100%",
};

const units: Unit[] = [
  // Postos
  {
    category: "Postos",
    name: "Posto Ipiranga",
    address: "Av. Interventor Manoel Ribas, 988 — Centro",
    city: "União da Vitória — PR",
    phone: "(42) 3522-3883",
    hours: "24 horas",
    lat: -26.2249890345488943,
    lng: -51.090883947354,
  },
  {
    category: "Postos",
    name: "Posto Carretão",
    address: "BR-476 KM 344 - Rondinha",
    city: "Paula Freitas - PR",
    phone: "(42) 3135-5555",
    hours: "24 horas",
    lat: -26.179665099999998,
    lng:  -50.92169523625437,
  },
  {
    category: "Postos",
    name: "Posto Dragão",
    address: "BR-476, Rodovia Do Xisto · Rondinha",
    city: "Paula Freitas — PR",
    phone: "(42) 3135-5375",
    hours: "24 horas",
    lat: -26.156394864824588,
    lng:  -50.88384257887826,
  },
  {
    category: "Postos",
    name: "Posto Carretão 2",
    address: "BR-116, Rod. Régis Bittencourt, KM 52 - Passo Ruim",
    city: "Papanduva - SC",
    phone: "(47) 3653-1959",
    hours: "24 horas",
    lat: -26.39101481666534,
    lng: -50.14630595703855,
  },
  {
    category: "Postos",
    name: "Posto Costa Brava",
    address: "Rodovia Régis Bittencourt, Km 67, s/n",
    city: "Quatro Barras — PR",
    phone: "(41) 3122-6320",
    hours: "24 horas",
    lat: -25.316915001732784,
    lng: -49.01775831473987,
  },
  {
    category: "Postos",
    name: "Posto Ravanello",
    address: "Rod. do Café, BR 376 - KM 548 - Colônia Witmarsum",
    city: "Palmeira — PR",
    phone: "(42) 3122-9704",
    hours: "24 horas",
    lat: -25.410065941006962,
    lng: -49.777196530082726,
  },

  // TRR
  {
    category: "Ceres TRR",
    name: "Ceres TRR",
    address: "R. Industrial Francisco Fernandes Luís, 685 - São Joaquim",
    city: "União da Vitória — PR",
    phone: "(42) 3135-4500",
    hours: "Seg-Sex · 08h às 18h",
    lat: -26.21504814719799,
    lng:  -51.079537299370514,
  },
  {
    category: "Ceres TRR",
    name: "Ceres TRR - Coronel Vivida",
    address: "BR 373, S/N KM 96 Parque Industrial João Agnolin - Flor da Serra",
    city: "Coronel Vivida — PR",
    phone: "(42) 3135-4500",
    hours: "Seg-Sex · 08h às 18h",
    lat: -25.98736386057695,
    lng: -52.54569094726745,
  },
  {
    category: "Ceres TRR",
    name: "Ceres TRR - Bom Jesus",
    address: "Rod. SC 155, S/N, KM 38",
    city: "Bom Jesus - SC",
    phone: "(42) 3135-4500",
    hours: "Seg-Sex · 08h às 18h",
    lat: -26.7292240765,
    lng: -52.38350154539263,
  },

  //Motor Oil
  {
    category: "Lubrificantes",
    name: "Motor Oil",
    address: "R. Zacarias Góes Vasconcelos, 922 - Centro",
    city: "União da Vitória — PR",
    phone: "(42) 3135-7051",
    hours: "Seg-Sex · 08h às 18h",
    lat: -26.225631906158906,
    lng: -51.091991060751916,
  },

  // Hotel
  {
    category: "Hospedagem",
    name: "Hotel 10 & Centro de Eventos Ouro Verde",
    address: "BR-476, 4501 - Área Industrial",
    city: "União da Vitória — PR",
    phone: "(42) 3521-1010",
    hours: "Recepção 24 horas",
    lat: -26.201728111960854,
    lng: -51.06201771842522,
  },
];

const categories = [
  "Postos",
  "Ceres TRR",
  "Lubrificantes",
  "Hospedagem",
] as const;

const OndeEstamos = () => {
  const { isLoaded } = useLoadScript({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
  });

  // Enquadra automaticamente todas as unidades (de Quatro Barras a Coronel Vivida).
  const handleMapLoad = useCallback((map: google.maps.Map) => {
    const bounds = new google.maps.LatLngBounds();
    units.forEach((u) => bounds.extend({ lat: u.lat, lng: u.lng }));
    map.fitBounds(bounds, 48);
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Onde nos encontrar"
        title={
          <>
            Estamos <br className="hidden md:inline" />perto de você.
          </>
        }
        description="Onze unidades distribuídas pelo Vale do Iguaçu — entre Paraná e Santa Catarina — atendendo cada cliente com a mesma palavra desde 1972."
        image={postoNorteSul}
        footer={
          <>
            <div className="mb-12 flex items-center gap-4">
              <div className="h-px w-12 bg-brand" />
              <span className="eyebrow text-brand">Em números</span>
            </div>

            <div className="grid grid-cols-2 gap-10 lg:grid-cols-4 lg:gap-16">
              <AnimatedStat end={6} pad={2} label="postos" light />
              <AnimatedStat end={3} pad={2} label="bases TRR" light />
              <AnimatedStat
                end={11}
                label="endereços"
                light
              />
              <AnimatedStat
                end={6}
                pad={2}
                suffix="+"
                label="serviços de atendimento"
                light
              />
            </div>
          </>
        }
      />

      <section className="bg-background">
        <div className="container-edge py-20 lg:py-28">
          <div className="grid lg:grid-cols-12 gap-12 mb-16">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px w-12 bg-brand" />
                <span className="eyebrow text-brand">Mapa do grupo</span>
              </div>
              <h2 className="heading-section">
                11 endereços, um cuidado.
              </h2>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 flex items-end">
              <p className="text-lg text-foreground/75 leading-relaxed">
                Somos uma marca regional com raízes fundas em União da Vitória.
                Nossa rede cobre o Vale do Iguaçu — entre os estados do Paraná e
                de Santa Catarina — com postos, bases de distribuição, centro de
                eventos e hospedagem.
              </p>
            </div>
          </div>

          <div className="mapa-fonte-site aspect-[16/9] w-full bg-carbon overflow-hidden border border-foreground/10">
            {!isLoaded ? (
              <div className="flex items-center justify-center h-full">
                Carregando mapa...
              </div>
            ) : (
              <GoogleMap
                zoom={8}
                onLoad={handleMapLoad}
                center={center}
                mapContainerStyle={mapContainerStyle}
              >
                {units.map((location, index) => (
                  <Marker
                    key={index}
                    position={{
                      lat: location.lat,
                      lng: location.lng,
                    }}
                    title={location.name}
                  />
                ))}
              </GoogleMap>
            )}
          </div>
        </div>
      </section>

      <section className="bg-carbon text-carbon-foreground py-24 lg:py-32">
        <div className="container-edge space-y-20">
          {categories.map((cat) => {
            const items = units.filter((u) => u.category === cat);
            return (
              <div key={cat}>
                <div className="flex items-center gap-4 mb-10">
                  <div className="h-px w-12 bg-brand" />
                  <span className="eyebrow text-brand">{cat}</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-background/50">
                    {String(items.length).padStart(2, "0")} unidade
                    {items.length > 1 ? "s" : ""}
                  </span>
                </div>

                {/* Linhas entre os cartões feitas com ring em cada cartão (e não com o fundo da grade),
                    para não sobrar um bloco cinza nas colunas vazias quando há só 1 unidade. */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px">
                  {items.map((u) => (
                    <a
                      key={u.name}
                      href={`https://www.google.com/maps/search/?api=1&query=${u.lat},${u.lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-carbon ring-1 ring-background/15 p-8 lg:p-10 flex flex-col gap-5 group hover:bg-background hover:text-foreground transition-colors duration-500"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="font-display text-2xl leading-tight group-hover:text-brand transition-colors">
                          {u.name}
                        </h3>
                        <MapPin
                          size={18}
                          className="text-brand mt-1 shrink-0"
                        />
                      </div>

                      <div className="space-y-3 text-sm">
                        <div className="text-background/70 group-hover:text-foreground/70 transition-colors">
                          {u.address}
                        </div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-background/50 group-hover:text-foreground/50 transition-colors">
                          {u.city}
                        </div>
                      </div>

                      <div className="border-t border-background/15 group-hover:border-foreground/15 pt-4 mt-auto space-y-2 text-sm">
                        <div className="flex items-center gap-2 text-background/80 group-hover:text-foreground/80 transition-colors">
                          <Phone size={13} className="text-brand" /> {u.phone}
                        </div>
                        <div className="flex items-center gap-2 text-background/60 group-hover:text-foreground/60 transition-colors">
                          <Clock size={13} className="text-brand" /> {u.hours}
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
};

export default OndeEstamos;
