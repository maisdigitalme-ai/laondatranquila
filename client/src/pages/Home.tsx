import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Heart, Play, Music, Activity, Users, Settings } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [progress] = useState(0);
  const [activePhase, setActivePhase] = useState(1);

  const phases = [
    { id: 1, name: "Reset Neuronal", duration: "Días 1 al 15", description: "Ondas delta a 2Hz" },
    { id: 2, name: "Recalibración", duration: "Días 16 al 30", description: "Transición alfa-theta" },
    { id: 3, name: "Estabilización", duration: "Después del día 30", description: "Coherencia bilateral" },
  ];

  const audios = [
    { id: 1, title: "Audio 1 — Reset", time: "15 min", phase: "Mañana" },
    { id: 2, title: "Audio 2 — Recalibración", time: "15 min", phase: "Noche" },
    { id: 3, title: "La Nube de Algodón", time: "12 min", phase: "Cuento" },
    { id: 4, title: "El Jardín de los Susurros", time: "14 min", phase: "Cuento" },
    { id: 5, title: "El Faro de la Isla Calma", time: "16 min", phase: "Cuento" },
    { id: 6, title: "Relajación Rápida", time: "8 min", phase: "Crisis" },
  ];

  const orderBumps = [
    {
      id: 1,
      name: "Sistema Calma",
      price: "$29",
      description: "6 módulos de regulación emocional con 24 atividades interactivas",
      features: ["Técnicas de respiración", "Diario de emociones", "Guía para padres"],
    },
    {
      id: 2,
      name: "Grandes Mentes",
      price: "$29",
      description: "6 módulos de resiliencia con 24 atividades interactivas",
      features: ["Mentalidad de crecimiento", "Galería de logros", "Historias de inspiración"],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="sticky top-0 z-40 border-b border-slate-700/50 bg-slate-900/80 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">La Onda Tranquila</h1>
              <p className="text-slate-400 text-sm mt-1">Neuroacústica para la calma</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-teal-400">{progress}%</p>
              <p className="text-slate-400 text-xs">Progreso</p>
            </div>
          </div>
          <Progress value={progress} className="mt-4 h-2 bg-slate-700" />
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12 pb-32">
        {/* Hero Section */}
        <div className="mb-12">
          <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-teal-500/20 to-cyan-500/20 border border-teal-500/30 p-8 md:p-12">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(20,184,166,0.3),transparent)]"></div>
            </div>
            <div className="relative z-10 text-center">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Tu onda tranquila comienza aquí
              </h2>
              <p className="text-slate-300 text-lg mb-8">
                Frecuencias diseñadas para transformar la ansiedad en calma, seguridad y confianza
              </p>
              <Button size="lg" className="bg-teal-500 hover:bg-teal-600 text-white rounded-full px-8 h-12 text-lg">
                <Play className="w-5 h-5 mr-2" />
                Comenzar Ahora
              </Button>
            </div>
          </div>
        </div>

        {/* Phases */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-white mb-6">Selecciona tu fase</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {phases.map((phase) => (
              <Card
                key={phase.id}
                onClick={() => setActivePhase(phase.id)}
                className={`p-6 cursor-pointer transition-all border-2 ${
                  activePhase === phase.id
                    ? "border-teal-500 bg-teal-500/10"
                    : "border-slate-700 bg-slate-800/50 hover:border-teal-500/50"
                }`}
              >
                <div className="text-3xl font-bold text-teal-400 mb-2">{phase.id}</div>
                <h4 className="text-lg font-semibold text-white mb-1">{phase.name}</h4>
                <p className="text-sm text-slate-400 mb-3">{phase.duration}</p>
                <p className="text-teal-300 text-sm">{phase.description}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Audios Populares */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-white mb-6">Audios Populares</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {audios.map((audio) => (
              <Card key={audio.id} className="p-4 bg-slate-800/50 border-slate-700 hover:border-teal-500/50 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="text-white font-semibold">{audio.title}</h4>
                    <p className="text-slate-400 text-sm">{audio.time}</p>
                  </div>
                  <Button size="sm" variant="ghost" className="text-teal-400 hover:bg-teal-500/20">
                    <Play className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-teal-400 bg-teal-500/20 px-2 py-1 rounded">{audio.phase}</span>
                  <span className="text-xs text-slate-500">Descargar</span>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Order Bumps */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-white mb-2">Productos Bonus</h3>
          <p className="text-slate-400 mb-6">Potencia tu transformación con estos programas complementarios</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {orderBumps.map((product) => (
              <Card key={product.id} className="p-8 bg-gradient-to-br from-slate-800 to-slate-900 border-teal-500/30 hover:border-teal-500/60 transition-colors">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="text-2xl font-bold text-white">{product.name}</h4>
                    <p className="text-teal-400 text-2xl font-bold mt-2">{product.price}</p>
                  </div>
                  <div className="w-12 h-12 bg-teal-500/20 rounded-lg flex items-center justify-center">
                    <Heart className="w-6 h-6 text-teal-400" />
                  </div>
                </div>
                <p className="text-slate-300 mb-4">{product.description}</p>
                <ul className="space-y-2 mb-6">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="text-slate-400 text-sm flex items-center">
                      <span className="w-1.5 h-1.5 bg-teal-400 rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button className="w-full bg-teal-500 hover:bg-teal-600 text-white">
                  Agregar Ahora
                </Button>
              </Card>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-white mb-6">Lo que dicen nuestros miembros</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((idx) => (
              <Card key={idx} className="p-6 bg-slate-800/50 border-slate-700">
                <div className="flex items-center mb-3">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400">★</span>
                  ))}
                </div>
                <p className="text-slate-300 mb-4">
                  "Mi hijo duerme mejor, está más tranquilo en el colegio y ya no tiene ataques de ansiedad. Esto es increíble."
                </p>
                <p className="text-teal-400 font-semibold">María G.</p>
                <p className="text-slate-500 text-sm">Bogotá, Colombia</p>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-slate-900/95 backdrop-blur-sm border-t border-slate-700/50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-around py-4">
            {[
              { icon: Music, label: "Inicio" },
              { icon: Activity, label: "Audios" },
              { icon: Activity, label: "Actividades" },
              { icon: Users, label: "Comunidad" },
              { icon: Settings, label: "Padres" },
            ].map((item, idx) => (
              <button
                key={idx}
                className="flex flex-col items-center gap-1 text-slate-400 hover:text-teal-400 transition-colors"
              >
                <item.icon className="w-6 h-6" />
                <span className="text-xs">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
