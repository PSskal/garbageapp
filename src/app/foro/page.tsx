"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Users,
  MessageSquare,
  Calendar,
  MapPin,
  Send,
  Plus,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface Publicacion {
  id: number;
  autor: string;
  fecha: string;
  titulo: string;
  contenido: string;
  tipo: "propuesta" | "evento" | "reporte" | "logro";
  likes: number;
  comentarios: number;
}

export default function ForoPage() {
  const [publicaciones, setPublicaciones] = useState<Publicacion[]>([
    {
      id: 1,
      autor: "María González",
      fecha: "2024-11-20",
      titulo: "Jornada de Limpieza - Este Sábado",
      contenido:
        "Vecinos, los invito a participar en la jornada de limpieza este sábado 25 a las 9:00 AM. Nos reuniremos en el Parque Principal de la Av. Ejército. ¡Traigan bolsas y guantes!",
      tipo: "evento",
      likes: 24,
      comentarios: 8,
    },
    {
      id: 2,
      autor: "Carlos Huamán",
      fecha: "2024-11-19",
      titulo: "Propuesta: Contenedores Comunitarios",
      contenido:
        "He visto que en otros distritos tienen contenedores grandes para reciclaje. ¿Podríamos solicitar a la municipalidad que instalen algunos en nuestra avenida?",
      tipo: "propuesta",
      likes: 32,
      comentarios: 12,
    },
    {
      id: 3,
      autor: "Ana Quispe",
      fecha: "2024-11-18",
      titulo: "¡Limpieza Exitosa del Domingo!",
      contenido:
        "Quiero agradecer a los 15 vecinos que participaron en la limpieza del domingo. Llenamos 12 bolsas de basura. ¡Juntos hacemos la diferencia! 🌟",
      tipo: "logro",
      likes: 45,
      comentarios: 15,
    },
    {
      id: 4,
      autor: "Pedro Mamani",
      fecha: "2024-11-17",
      titulo: "Reporte: Basura en Cdra. 3",
      contenido:
        "Hay mucha acumulación de basura en la cuadra 3 cerca al mercado. El camión no pasó el lunes. ¿Alguien sabe si habrá recojo extraordinario?",
      tipo: "reporte",
      likes: 18,
      comentarios: 6,
    },
  ]);

  const [nuevoTitulo, setNuevoTitulo] = useState("");
  const [nuevoContenido, setNuevoContenido] = useState("");

  const getTipoBadge = (tipo: string) => {
    switch (tipo) {
      case "propuesta":
        return <Badge className="bg-blue-500">💡 Propuesta</Badge>;
      case "evento":
        return <Badge className="bg-green-500">📅 Evento</Badge>;
      case "reporte":
        return <Badge className="bg-red-500">⚠️ Reporte</Badge>;
      case "logro":
        return <Badge className="bg-yellow-500">🏆 Logro</Badge>;
      default:
        return <Badge>Otro</Badge>;
    }
  };

  const handleNuevaPublicacion = () => {
    if (nuevoTitulo.trim() && nuevoContenido.trim()) {
      const nueva: Publicacion = {
        id: publicaciones.length + 1,
        autor: "Usuario",
        fecha: new Date().toISOString().split("T")[0],
        titulo: nuevoTitulo,
        contenido: nuevoContenido,
        tipo: "propuesta",
        likes: 0,
        comentarios: 0,
      };
      setPublicaciones([nueva, ...publicaciones]);
      setNuevoTitulo("");
      setNuevoContenido("");
    }
  };

  return (
    <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-8">
      <div className="mb-4 sm:mb-8 text-center">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-2 sm:mb-3 flex items-center justify-center gap-2 sm:gap-3">
          <Users className="h-7 w-7 sm:h-10 sm:w-10 text-purple-600" />
          Foro Vecinal
        </h1>
        <p className="text-lg text-gray-600">
          Organízate con tus vecinos para mantener limpia la Av. Ejército
        </p>
      </div>

      <div className="grid gap-3 sm:gap-4 md:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mb-4 sm:mb-6">
        <Card className="bg-gradient-to-br from-purple-50 to-pink-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-purple-700">
              <Users className="h-5 w-5" />
              Miembros Activos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold text-purple-600">127</p>
            <p className="text-sm text-gray-600">vecinos participando</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-blue-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-700">
              <Calendar className="h-5 w-5" />
              Próximo Evento
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-600">Sábado 25</p>
            <p className="text-sm text-gray-600">Jornada de limpieza 9:00 AM</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-yellow-50 to-orange-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-yellow-700">
              <MessageSquare className="h-5 w-5" />
              Discusiones Activas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold text-yellow-600">8</p>
            <p className="text-sm text-gray-600">conversaciones abiertas</p>
          </CardContent>
        </Card>
      </div>

      <div className="mb-6">
        <Dialog>
          <DialogTrigger asChild>
            <Button className="w-full sm:w-auto gap-2">
              <Plus className="h-4 w-4" />
              Nueva Publicación
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Crear Nueva Publicación</DialogTitle>
              <DialogDescription>
                Comparte propuestas, eventos o reportes con tus vecinos
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Título</label>
                <Input
                  value={nuevoTitulo}
                  onChange={(e) => setNuevoTitulo(e.target.value)}
                  placeholder="Ej: Propuesta de contenedores comunitarios"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Contenido</label>
                <Textarea
                  value={nuevoContenido}
                  onChange={(e) => setNuevoContenido(e.target.value)}
                  placeholder="Describe tu propuesta, evento o reporte..."
                  rows={5}
                />
              </div>
              <Button onClick={handleNuevaPublicacion} className="w-full gap-2">
                <Send className="h-4 w-4" />
                Publicar
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="space-y-4">
        {publicaciones.map((pub) => (
          <Card key={pub.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10 bg-purple-200 flex items-center justify-center">
                    <span className="text-purple-700 font-bold">
                      {pub.autor.charAt(0)}
                    </span>
                  </Avatar>
                  <div>
                    <p className="font-bold">{pub.autor}</p>
                    <p className="text-xs text-gray-500">{pub.fecha}</p>
                  </div>
                </div>
                {getTipoBadge(pub.tipo)}
              </div>
            </CardHeader>
            <CardContent>
              <h3 className="text-xl font-bold mb-2">{pub.titulo}</h3>
              <p className="text-gray-700 mb-4">{pub.contenido}</p>
              <Separator className="my-3" />
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <button className="flex items-center gap-1 hover:text-red-600 transition-colors">
                  ❤️ {pub.likes}
                </button>
                <button className="flex items-center gap-1 hover:text-blue-600 transition-colors">
                  💬 {pub.comentarios} comentarios
                </button>
                <button className="flex items-center gap-1 hover:text-green-600 transition-colors">
                  🔗 Compartir
                </button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mt-8 bg-gradient-to-r from-purple-50 to-blue-50">
        <CardHeader>
          <CardTitle>📋 Próximas Jornadas Programadas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-white rounded-lg">
              <Calendar className="h-5 w-5 text-green-600 mt-1" />
              <div className="flex-1">
                <p className="font-bold">Sábado 25 de Noviembre - 9:00 AM</p>
                <p className="text-sm text-gray-600 flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  Parque Principal Av. Ejército
                </p>
                <Button size="sm" className="mt-2">
                  Confirmar Asistencia
                </Button>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-white rounded-lg">
              <Calendar className="h-5 w-5 text-blue-600 mt-1" />
              <div className="flex-1">
                <p className="font-bold">Domingo 3 de Diciembre - 10:00 AM</p>
                <p className="text-sm text-gray-600 flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  Plaza Tupac Amaru
                </p>
                <Button size="sm" className="mt-2">
                  Confirmar Asistencia
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
