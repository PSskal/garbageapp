"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Lightbulb, Leaf, Recycle, AlertTriangle } from "lucide-react";

export default function EducacionPage() {
  return (
    <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-8">
      <div className="mb-4 sm:mb-8 text-center">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-2 sm:mb-3 flex items-center justify-center gap-2 sm:gap-3">
          <Lightbulb className="h-7 w-7 sm:h-10 sm:w-10 text-yellow-500" />
          Educación Ambiental
        </h1>
        <p className="text-lg text-gray-600">
          Aprende sobre el manejo correcto de residuos y su impacto ambiental
        </p>
      </div>

      <Tabs defaultValue="separacion" className="space-y-4 sm:space-y-6">
        <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-3 h-auto">
          <TabsTrigger value="separacion">🗑️ Separación</TabsTrigger>
          <TabsTrigger value="impacto">🌍 Impacto</TabsTrigger>
          <TabsTrigger value="videos">🎥 Videos</TabsTrigger>
        </TabsList>

        <TabsContent value="separacion">
          <div className="grid gap-3 sm:gap-4 md:gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
            <Card className="border-green-200 bg-green-50">
              <CardHeader>
                <Leaf className="h-10 w-10 text-green-600 mb-2" />
                <CardTitle className="text-green-700">
                  Residuos Orgánicos
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>✓ Restos de frutas y verduras</li>
                  <li>✓ Cáscaras de huevo</li>
                  <li>✓ Restos de café y té</li>
                  <li>✓ Hojas y flores</li>
                  <li>✗ Carnes y lácteos</li>
                  <li>✗ Aceites y grasas</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-blue-200 bg-blue-50">
              <CardHeader>
                <Recycle className="h-10 w-10 text-blue-600 mb-2" />
                <CardTitle className="text-blue-700">Reciclables</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>✓ Papel y cartón limpios</li>
                  <li>✓ Botellas plásticas vacías</li>
                  <li>✓ Latas de aluminio</li>
                  <li>✓ Vidrio limpio</li>
                  <li>✗ Papel sucio o grasoso</li>
                  <li>✗ Plástico contaminado</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-gray-200 bg-gray-50">
              <CardHeader>
                <AlertTriangle className="h-10 w-10 text-gray-600 mb-2" />
                <CardTitle className="text-gray-700">No Reciclables</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• Pañales y toallas</li>
                  <li>• Colillas de cigarros</li>
                  <li>• Chicles y envolturas</li>
                  <li>• Papel higiénico</li>
                  <li>• Cerámicas rotas</li>
                  <li>• Residuos sanitarios</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle>📖 Guía Rápida de Separación</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">1️⃣</span>
                  <div>
                    <h4 className="font-bold">Identifica el tipo de residuo</h4>
                    <p className="text-sm text-gray-600">
                      Pregúntate: ¿Es orgánico, reciclable o ninguno?
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">2️⃣</span>
                  <div>
                    <h4 className="font-bold">Limpia los reciclables</h4>
                    <p className="text-sm text-gray-600">
                      Enjuaga envases y recipientes antes de reciclar
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">3️⃣</span>
                  <div>
                    <h4 className="font-bold">
                      Separa en contenedores diferentes
                    </h4>
                    <p className="text-sm text-gray-600">
                      Usa bolsas o tachos de diferentes colores
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">4️⃣</span>
                  <div>
                    <h4 className="font-bold">Deposita en el punto correcto</h4>
                    <p className="text-sm text-gray-600">
                      Usa el mapa para encontrar el punto más cercano
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="impacto">
          <div className="space-y-6">
            <Card className="bg-red-50 border-red-200">
              <CardHeader>
                <CardTitle className="text-red-700">
                  ⚠️ Consecuencias de la Mala Gestión
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <h4 className="font-bold text-red-600">Salud Pública</h4>
                    <ul className="text-sm space-y-1">
                      <li>• Proliferación de plagas (ratas, moscas)</li>
                      <li>• Enfermedades gastrointestinales</li>
                      <li>• Contaminación del aire</li>
                      <li>• Malos olores</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-bold text-red-600">Medio Ambiente</h4>
                    <ul className="text-sm space-y-1">
                      <li>• Contaminación de suelos</li>
                      <li>• Polución de ríos y quebradas</li>
                      <li>• Muerte de animales</li>
                      <li>• Emisiones de gases tóxicos</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200">
              <CardHeader>
                <CardTitle className="text-green-700">
                  ✨ Beneficios del Buen Manejo
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <h4 className="font-bold text-green-600">
                      Para la Comunidad
                    </h4>
                    <ul className="text-sm space-y-1">
                      <li>✓ Calles limpias y ordenadas</li>
                      <li>✓ Mejor imagen del barrio</li>
                      <li>✓ Aire más puro</li>
                      <li>✓ Menos enfermedades</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-bold text-green-600">
                      Para el Planeta
                    </h4>
                    <ul className="text-sm space-y-1">
                      <li>✓ Reducción de contaminación</li>
                      <li>✓ Ahorro de recursos naturales</li>
                      <li>✓ Menos gases de efecto invernadero</li>
                      <li>✓ Conservación de ecosistemas</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>📊 Datos que Impactan</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="p-4 bg-blue-50 rounded-lg text-center">
                    <p className="text-3xl font-bold text-blue-600">450</p>
                    <p className="text-sm text-gray-600">
                      años tarda en degradarse una botella plástica
                    </p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg text-center">
                    <p className="text-3xl font-bold text-green-600">60%</p>
                    <p className="text-sm text-gray-600">
                      de residuos domésticos son reciclables
                    </p>
                  </div>
                  <div className="p-4 bg-orange-50 rounded-lg text-center">
                    <p className="text-3xl font-bold text-orange-600">1 ton</p>
                    <p className="text-sm text-gray-600">
                      de papel reciclado salva 17 árboles
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="videos">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>🎬 Videos Educativos</CardTitle>
                <CardDescription>
                  Aprende con contenido audiovisual
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3 sm:gap-4 grid-cols-1 md:grid-cols-2">
                  <div className="border rounded-lg overflow-hidden">
                    <div className="bg-linear-to-br from-green-400 to-blue-500 h-40 sm:h-48 flex items-center justify-center">
                      <div className="text-center text-white">
                        <div className="text-6xl mb-2">▶️</div>
                        <p className="font-bold">Importancia del Reciclaje</p>
                      </div>
                    </div>
                    <div className="p-4">
                      <p className="text-sm text-gray-600">
                        Descubre por qué reciclar es fundamental para el futuro
                        de nuestro planeta
                      </p>
                    </div>
                  </div>

                  <div className="border rounded-lg overflow-hidden">
                    <div className="bg-linear-to-br from-red-400 to-orange-500 h-40 sm:h-48 flex items-center justify-center">
                      <div className="text-center text-white">
                        <div className="text-6xl mb-2">▶️</div>
                        <p className="font-bold">Consecuencias de la Basura</p>
                      </div>
                    </div>
                    <div className="p-4">
                      <p className="text-sm text-gray-600">
                        Conoce el impacto real de botar basura en las calles de
                        nuestra ciudad
                      </p>
                    </div>
                  </div>

                  <div className="border rounded-lg overflow-hidden">
                    <div className="bg-linear-to-br from-purple-400 to-pink-500 h-40 sm:h-48 flex items-center justify-center">
                      <div className="text-center text-white">
                        <div className="text-6xl mb-2">▶️</div>
                        <p className="font-bold">Compostaje en Casa</p>
                      </div>
                    </div>
                    <div className="p-4">
                      <p className="text-sm text-gray-600">
                        Aprende a convertir tus residuos orgánicos en abono para
                        plantas
                      </p>
                    </div>
                  </div>

                  <div className="border rounded-lg overflow-hidden">
                    <div className="bg-linear-to-br from-yellow-400 to-green-500 h-40 sm:h-48 flex items-center justify-center">
                      <div className="text-center text-white">
                        <div className="text-6xl mb-2">▶️</div>
                        <p className="font-bold">Buenas Prácticas Vecinales</p>
                      </div>
                    </div>
                    <div className="p-4">
                      <p className="text-sm text-gray-600">
                        Cómo organizarnos como comunidad para mantener limpia la
                        Av. Ejército
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-yellow-50 border-yellow-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  💡 Tips Rápidos
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-600 font-bold">→</span>
                    <span>
                      Reduce: Compra solo lo necesario y evita productos con
                      exceso de empaque
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-600 font-bold">→</span>
                    <span>
                      Reutiliza: Dale una segunda vida a objetos antes de
                      desecharlos
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-600 font-bold">→</span>
                    <span>
                      Recicla: Separa correctamente y deposita en los puntos
                      indicados
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-600 font-bold">→</span>
                    <span>
                      Educa: Comparte estos conocimientos con tu familia y
                      vecinos
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
