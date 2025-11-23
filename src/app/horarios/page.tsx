"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bell, Clock, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HorariosPage() {
  const schedules = [
    {
      dia: "Lunes",
      horaGeneral: "8:00 AM",
      horaReciclaje: "No aplica",
      zonas: "Cdra. 1-3 Av. Ejército",
    },
    {
      dia: "Martes",
      horaGeneral: "8:00 AM",
      horaReciclaje: "No aplica",
      zonas: "Cdra. 4-6 Av. Ejército",
    },
    {
      dia: "Miércoles",
      horaGeneral: "8:00 AM",
      horaReciclaje: "3:00 PM",
      zonas: "Cdra. 1-3 Av. Ejército",
    },
    {
      dia: "Jueves",
      horaGeneral: "8:00 AM",
      horaReciclaje: "No aplica",
      zonas: "Cdra. 4-6 Av. Ejército",
    },
    {
      dia: "Viernes",
      horaGeneral: "8:00 AM",
      horaReciclaje: "No aplica",
      zonas: "Todas las cuadras",
    },
    {
      dia: "Sábado",
      horaGeneral: "9:00 AM",
      horaReciclaje: "3:00 PM",
      zonas: "Todas las cuadras",
    },
  ];

  return (
    <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-8">
      <div className="mb-4 sm:mb-8 text-center">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-2 sm:mb-3 flex items-center justify-center gap-2 sm:gap-3">
          <Clock className="h-7 w-7 sm:h-10 sm:w-10 text-blue-600" />
          Horarios de Recolección
        </h1>
        <p className="text-lg text-gray-600">
          Conoce los días y horarios en que pasan los camiones recolectores
        </p>
      </div>

      <div className="grid gap-3 sm:gap-4 md:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mb-6 sm:mb-8">
        {schedules.map((schedule) => (
          <Card
            key={schedule.dia}
            className="hover:shadow-lg transition-shadow"
          >
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>{schedule.dia}</span>
                {schedule.horaReciclaje !== "No aplica" && (
                  <Badge className="bg-green-600">Reciclaje</Badge>
                )}
              </CardTitle>
              <CardDescription>{schedule.zonas}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2">
                <Truck className="h-5 w-5 text-gray-600" />
                <div>
                  <p className="text-sm font-medium">Basura General</p>
                  <p className="text-lg font-bold text-blue-600">
                    {schedule.horaGeneral}
                  </p>
                </div>
              </div>
              {schedule.horaReciclaje !== "No aplica" && (
                <div className="flex items-center gap-2">
                  <Truck className="h-5 w-5 text-green-600" />
                  <div>
                    <p className="text-sm font-medium">Reciclaje</p>
                    <p className="text-lg font-bold text-green-600">
                      {schedule.horaReciclaje}
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-6 w-6 text-blue-600" />
            Recordatorios y Notificaciones
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-gray-700">
            Recibe notificaciones antes de que pasen los camiones recolectores.
            Activa las alertas para no olvidar sacar tu basura a tiempo.
          </p>
          <Button className="w-full sm:w-auto gap-2">
            <Bell className="h-4 w-4" />
            Activar Notificaciones
          </Button>
        </CardContent>
      </Card>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>📌 Recomendaciones Importantes</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold mt-1">•</span>
              <span>
                Saca tus residuos <strong>30 minutos antes</strong> del horario
                indicado
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold mt-1">•</span>
              <span>
                Asegúrate de que las bolsas estén <strong>bien cerradas</strong>
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold mt-1">•</span>
              <span>
                Los residuos reciclables deben estar{" "}
                <strong>limpios y secos</strong>
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold mt-1">•</span>
              <span>
                No dejes basura en la calle fuera del horario de recolección
              </span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
