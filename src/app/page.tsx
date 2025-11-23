"use client";

import dynamic from "next/dynamic";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const MapComponent = dynamic(() => import("@/components/MapComponent"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[600px] bg-gray-100 flex items-center justify-center rounded-lg">
      <p>Cargando mapa...</p>
    </div>
  ),
});

export default function Home() {
  const depositPoints = [
    {
      id: 1,
      name: "Parque Principal Av. Ejército",
      lat: -13.5319,
      lng: -71.9681,
      address: "Av. Ejército cdra. 1",
      types: ["Orgánico", "Reciclaje", "General"],
      description: "Contenedores de separación completa",
    },
    {
      id: 2,
      name: "Mercado Ejército",
      lat: -13.5335,
      lng: -71.9695,
      address: "Av. Ejército cdra. 3",
      types: ["Orgánico", "General"],
      description: "Tachos para residuos orgánicos y generales",
    },
    {
      id: 3,
      name: "Plaza Tupac Amaru",
      lat: -13.5298,
      lng: -71.9665,
      address: "Av. Ejército altura Plaza Tupac Amaru",
      types: ["Reciclaje"],
      description: "Punto de acopio de reciclables",
    },
    {
      id: 4,
      name: "Centro de Salud Wanchaq",
      lat: -13.5352,
      lng: -71.971,
      address: "Av. Ejército cdra. 5",
      types: ["General", "Reciclaje"],
      description: "Contenedores municipales",
    },
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Orgánico":
        return "bg-green-500";
      case "Reciclaje":
        return "bg-blue-500";
      case "General":
        return "bg-gray-500";
      default:
        return "bg-gray-400";
    }
  };

  return (
    <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-8">
      <div className="mb-4 sm:mb-8 text-center">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-2 sm:mb-3">
          Puntos de Depósito de Residuos
        </h1>
        <p className="text-lg text-gray-600">
          Av. Ejército - Cusco | Encuentra los puntos más cercanos para
          depositar tus residuos
        </p>
      </div>

      <Tabs defaultValue="mapa" className="space-y-6">
        <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
          <TabsTrigger value="mapa">🗺️ Mapa</TabsTrigger>
          <TabsTrigger value="lista">📋 Lista</TabsTrigger>
        </TabsList>

        <TabsContent value="mapa">
          <Card>
            <CardHeader>
              <CardTitle>Mapa Interactivo</CardTitle>
              <CardDescription>
                Haz clic en los marcadores para ver detalles de cada punto
              </CardDescription>
            </CardHeader>
            <CardContent>
              <MapComponent points={depositPoints} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="lista">
          <div className="grid gap-4 md:grid-cols-2">
            {depositPoints.map((point) => (
              <Card
                key={point.id}
                className="hover:shadow-lg transition-shadow"
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    📍 {point.name}
                  </CardTitle>
                  <CardDescription>{point.address}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-3">
                    {point.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {point.types.map((type) => (
                      <Badge
                        key={type}
                        className={`${getTypeColor(type)} text-white`}
                      >
                        {type}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      <Card className="mt-8 bg-linear-to-r from-green-50 to-blue-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            💡 Consejos para el depósito correcto
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>
                <strong>Orgánicos:</strong> Restos de comida, cáscaras de
                frutas, hojas
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">✓</span>
              <span>
                <strong>Reciclaje:</strong> Papel, cartón, plástico limpio,
                vidrio, metal
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-gray-600 font-bold">✓</span>
              <span>
                <strong>General:</strong> Todo lo que no se puede reciclar ni es
                orgánico
              </span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
