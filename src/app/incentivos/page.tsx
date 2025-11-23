"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Trophy, Award, Star, TrendingUp, Medal } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export default function IncentivosPage() {
  const topParticipantes = [
    { nombre: "María González", puntos: 450, medallas: 12, nivel: "Oro" },
    { nombre: "Carlos Huamán", puntos: 380, medallas: 10, nivel: "Oro" },
    { nombre: "Ana Quispe", puntos: 320, medallas: 9, nivel: "Plata" },
    { nombre: "Pedro Mamani", puntos: 280, medallas: 7, nivel: "Plata" },
    { nombre: "Rosa Torres", puntos: 250, medallas: 6, nivel: "Bronce" },
  ];

  const logros = [
    {
      titulo: "Primera Jornada",
      descripcion: "Participa en tu primera jornada de limpieza",
      icono: "🌱",
      puntos: 50,
      obtenido: true,
    },
    {
      titulo: "Reciclador Experto",
      descripcion: "Separa correctamente residuos durante 30 días",
      icono: "♻️",
      puntos: 100,
      obtenido: true,
    },
    {
      titulo: "Líder Comunitario",
      descripcion: "Organiza 3 jornadas de limpieza",
      icono: "👑",
      puntos: 200,
      obtenido: false,
    },
    {
      titulo: "Educador Ambiental",
      descripcion: "Comparte contenido educativo 10 veces",
      icono: "📚",
      puntos: 150,
      obtenido: true,
    },
    {
      titulo: "Súper Vecino",
      descripcion: "Alcanza 500 puntos totales",
      icono: "⭐",
      puntos: 500,
      obtenido: false,
    },
    {
      titulo: "Guardián Verde",
      descripcion: "Participa en 10 jornadas de limpieza",
      icono: "🛡️",
      puntos: 300,
      obtenido: false,
    },
  ];

  const getNivelColor = (nivel: string) => {
    switch (nivel) {
      case "Oro":
        return "bg-yellow-500";
      case "Plata":
        return "bg-gray-400";
      case "Bronce":
        return "bg-orange-600";
      default:
        return "bg-gray-300";
    }
  };

  return (
    <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-8">
      <div className="mb-4 sm:mb-8 text-center">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-2 sm:mb-3 flex items-center justify-center gap-2 sm:gap-3">
          <Trophy className="h-7 w-7 sm:h-10 sm:w-10 text-yellow-500" />
          Sistema de Incentivos
        </h1>
        <p className="text-lg text-gray-600">
          Gana puntos, medallas y reconocimientos por tu participación
        </p>
      </div>

      {/* Perfil del Usuario */}
      <Card className="mb-4 sm:mb-8 bg-linear-to-r from-purple-50 to-blue-50">
        <CardHeader className="pb-3 sm:pb-6">
          <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
            <Star className="h-5 w-5 sm:h-6 sm:w-6 text-yellow-500" />
            Tu Progreso
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row items-center gap-4 sm:gap-6">
            <Avatar className="h-20 w-20 sm:h-24 sm:w-24 bg-purple-500 flex items-center justify-center">
              <span className="text-white font-bold text-2xl sm:text-3xl">
                U
              </span>
            </Avatar>
            <div className="flex-1 text-center md:text-left w-full">
              <h3 className="text-xl sm:text-2xl font-bold">Usuario Demo</h3>
              <Badge className="bg-yellow-500 mt-2">Nivel: Plata</Badge>
              <div className="mt-3 sm:mt-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs sm:text-sm font-medium">
                    Puntos Totales
                  </span>
                  <span className="text-base sm:text-lg font-bold text-purple-600">
                    320 / 500
                  </span>
                </div>
                <Progress value={64} className="h-2 sm:h-3" />
                <p className="text-xs text-gray-600">
                  180 puntos más para nivel Oro
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4 text-center w-full md:w-auto">
              <div className="p-3 sm:p-4 bg-white rounded-lg">
                <Trophy className="h-6 w-6 sm:h-8 sm:w-8 text-yellow-500 mx-auto mb-1" />
                <p className="text-xl sm:text-2xl font-bold">9</p>
                <p className="text-xs text-gray-600">Medallas</p>
              </div>
              <div className="p-3 sm:p-4 bg-white rounded-lg">
                <Award className="h-6 w-6 sm:h-8 sm:w-8 text-blue-500 mx-auto mb-1" />
                <p className="text-xl sm:text-2xl font-bold">15</p>
                <p className="text-xs text-gray-600">Eventos</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
        {/* Ranking de Participantes */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-6 w-6 text-green-600" />
              Top Participantes
            </CardTitle>
            <CardDescription>
              Los vecinos más activos de la comunidad
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topParticipantes.map((participante, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-linear-to-br from-yellow-400 to-orange-500 text-white font-bold text-lg">
                    {index + 1}
                  </div>
                  <Avatar className="h-12 w-12 bg-purple-200 flex items-center justify-center">
                    <span className="text-purple-700 font-bold">
                      {participante.nombre.charAt(0)}
                    </span>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-bold">{participante.nombre}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge
                        className={`${getNivelColor(
                          participante.nivel
                        )} text-white text-xs`}
                      >
                        {participante.nivel}
                      </Badge>
                      <span className="text-xs text-gray-600">
                        {participante.puntos} pts
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <Trophy className="h-5 w-5 text-yellow-500 ml-auto" />
                    <p className="text-xs text-gray-600 mt-1">
                      {participante.medallas} 🏅
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Logros Disponibles */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Medal className="h-6 w-6 text-blue-600" />
              Logros y Medallas
            </CardTitle>
            <CardDescription>
              Completa desafíos para ganar más puntos
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {logros.map((logro, index) => (
                <div
                  key={index}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    logro.obtenido
                      ? "bg-green-50 border-green-300"
                      : "bg-gray-50 border-gray-200"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="text-3xl">{logro.icono}</div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-bold">{logro.titulo}</p>
                          <p className="text-sm text-gray-600">
                            {logro.descripcion}
                          </p>
                        </div>
                        {logro.obtenido && (
                          <Badge className="bg-green-600">✓ Obtenido</Badge>
                        )}
                      </div>
                      <p className="text-xs text-purple-600 font-bold mt-2">
                        +{logro.puntos} puntos
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sistema de Recompensas */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            🎁 Recompensas Disponibles
          </CardTitle>
          <CardDescription>
            Canjea tus puntos por premios y reconocimientos
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="p-4 border-2 border-blue-200 rounded-lg bg-blue-50 text-center">
              <div className="text-4xl mb-2">🌳</div>
              <h4 className="font-bold mb-1">Plantación de Árbol</h4>
              <p className="text-xs text-gray-600 mb-2">
                En tu nombre en un parque de Cusco
              </p>
              <Badge className="bg-blue-600">200 puntos</Badge>
            </div>

            <div className="p-4 border-2 border-green-200 rounded-lg bg-green-50 text-center">
              <div className="text-4xl mb-2">🎽</div>
              <h4 className="font-bold mb-1">Polo EcoVecino</h4>
              <p className="text-xs text-gray-600 mb-2">
                Polo exclusivo para voluntarios
              </p>
              <Badge className="bg-green-600">300 puntos</Badge>
            </div>

            <div className="p-4 border-2 border-yellow-200 rounded-lg bg-yellow-50 text-center">
              <div className="text-4xl mb-2">📜</div>
              <h4 className="font-bold mb-1">Certificado Municipal</h4>
              <p className="text-xs text-gray-600 mb-2">
                Reconocimiento oficial de la municipalidad
              </p>
              <Badge className="bg-yellow-600">500 puntos</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Cómo Ganar Puntos */}
      <Card className="mt-6 bg-linear-to-r from-green-50 to-blue-50">
        <CardHeader>
          <CardTitle>📈 ¿Cómo Ganar Puntos?</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2">
            <div className="flex items-start gap-2">
              <span className="text-green-600 font-bold">+50</span>
              <span className="text-sm">
                Participar en una jornada de limpieza
              </span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-green-600 font-bold">+20</span>
              <span className="text-sm">
                Reportar un punto crítico de basura
              </span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-green-600 font-bold">+30</span>
              <span className="text-sm">Compartir contenido educativo</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-green-600 font-bold">+40</span>
              <span className="text-sm">Organizar una jornada de limpieza</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-green-600 font-bold">+15</span>
              <span className="text-sm">Participar activamente en el foro</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-green-600 font-bold">+25</span>
              <span className="text-sm">Reclutar a un nuevo vecino</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
