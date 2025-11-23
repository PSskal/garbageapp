"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Share2 } from "lucide-react";

export function MobileActions() {
  const [showActions, setShowActions] = useState(false);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "EcoVecino Cusco",
          text: "Descubre los puntos de depósito de residuos en Av. Ejército",
          url: window.location.href,
        });
      } catch (err) {
        console.log("Error compartiendo:", err);
      }
    }
  };

  const handleEmergency = () => {
    window.location.href = "tel:105"; // Número de emergencias Cusco
  };

  const handleLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          console.log("Ubicación:", latitude, longitude);
          // Aquí puedes implementar lógica para encontrar el punto más cercano
        },
        (error) => {
          console.error("Error obteniendo ubicación:", error);
        }
      );
    }
  };

  return (
    <div className="md:hidden fixed bottom-20 right-4 z-50 flex flex-col gap-2">
      {showActions && (
        <div className="flex flex-col gap-2 mb-2">
          <Button
            size="icon"
            className="h-12 w-12 rounded-full shadow-lg bg-blue-600 hover:bg-blue-700"
            onClick={handleLocation}
          >
            <MapPin className="h-5 w-5" />
          </Button>
          <Button
            size="icon"
            className="h-12 w-12 rounded-full shadow-lg bg-green-600 hover:bg-green-700"
            onClick={handleShare}
          >
            <Share2 className="h-5 w-5" />
          </Button>
          <Button
            size="icon"
            className="h-12 w-12 rounded-full shadow-lg bg-red-600 hover:bg-red-700"
            onClick={handleEmergency}
          >
            <Phone className="h-5 w-5" />
          </Button>
        </div>
      )}

      <Button
        size="icon"
        className="h-14 w-14 rounded-full shadow-xl bg-green-600 hover:bg-green-700 hover:scale-110 transition-transform"
        onClick={() => setShowActions(!showActions)}
      >
        <span className="text-2xl">{showActions ? "✕" : "+"}</span>
      </Button>
    </div>
  );
}
