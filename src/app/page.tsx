"use client";
import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  Sparkles,
  Rocket,
  Shield,
  PlugZap,
  Cpu,
  Instagram,
  Twitter,
  Github,
  Mail,
} from "lucide-react";

// --- MythGenius Landing MVP (Formspree version) ---

const features = [
  {
    icon: <Sparkles className="h-6 w-6" />,
    title: "IA récréative, pas ennuyeuse",
    text:
      "Des expériences ludiques et immersives propulsées par des personnages intelligents et mémoriels.",
  },
  {
    icon: <PlugZap className="h-6 w-6" />,
    title: "Plug & Play créateurs",
    text: "Un studio pour créer, publier et monétiser vos univers et personnages.",
  },
  {
    icon: <Shield className="h-6 w-6" />,
    title: "Sécurité & contrôle",
    text:
      "Paramètres fins (SFW/NSFW), contrôle des données, outils anti-abus et respect des créateurs.",
  },
  {
    icon: <Cpu className="h-6 w-6" />,
    title: "Multi-moteurs",
    text: "Compatibilité avec plusieurs LLMs et modes hors-ligne à venir.",
  },
];

const roadmap = [
  { q: "Q3 2025", items: ["Landing + liste d’attente", "Pitch deck v1", "Prototype web"] },
  { q: "Q4 2025", items: ["Éditeur de personnages", "Galerie publique/privée", "Paiements créateurs (béta)"] },
  { q: "2026", items: ["App Android", "Monétisation avancée", "SDK créateurs"] },
];

export default function MythGeniusLanding() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      {/* Navbar */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-slate-950/60">
        <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-xl bg-gradient-to-tr from-fuchsia-500 to-cyan-400" />
            <span className="text-xl font-bold tracking-tight">MythGenius</span>
            <Badge variant="secondary" className="ml-2 bg-white/10 text-white">
              INPI en cours
            </Badge>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-300">
            <a href="#features" className="hover:text-white">
              Fonctionnalités
            </a>
            <a href="#roadmap" className="hover:text-white">
              Feuille de route
            </a>
            <a href="#creators" className="hover:text-white">
              Créateurs
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="secondary" className="hidden sm:inline-flex">
              Pitch deck
            </Button>
            <a href="#signup" className="inline-flex">
              <Button className="inline-flex gap-2">
                Rejoindre la liste <ArrowRight className="h-4 w-4" />
              </Button>
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-30" aria-hidden>
          <div className="absolute -top-24 left-1/2 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-fuchsia-500 blur-[120px]" />
          <div className="absolute top-64 left-1/3 h-[30rem] w-[30rem] -translate-x-1/3 rounded-full bg-cyan-400 blur-[120px]" />
        </div>
        <div className="mx-auto max-w-7xl px-4 py-20 md:py-28">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200">
              <Rocket className="h-3.5 w-3.5" />
              L’IA récréative qui met les créateurs au centre
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.05]">
              Donne vie à tes{" "}
              <span className="bg-gradient-to-tr from-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">
                mythes
              </span>
              .
            </h1>
            <p className="mt-5 text-lg text-slate-300">
              MythGenius est une plateforme pour créer, partager et vivre des expériences IA immersives.
              Personnages mémoriels, univers modulaires et outils de monétisation intégrés.
            </p>

            {/* Formspree form (Hero) */}
            <form
              action="https://formspree.io/f/mkgvknal"
              method="POST"
              className="mt-8 flex max-w-xl gap-3"
            >
              <Input
                type="email"
                name="email"
                required
                placeholder="ton@email.fr"
                className="bg-white/10 border-white/20 placeholder:text-slate-400"
              />
              <Button type="submit" className="gap-2">
                Rejoindre la liste <ArrowRight className="h-4 w-4" />
              </Button>
            </form>
            <p className="mt-3 text-xs text-slate-400">
              Pas de spam. Juste des mises à jour clés et des accès anticipés.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl px-4 py-14 md:py-20">
        <h2 className="text-2xl md:text-3xl font-bold">Ce que tu pourras faire</h2>
        <p className="mt-2 text-slate-300">
          Un socle solide, extensible, pensé pour les créateurs et les joueurs.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              viewport={{ once: true }}
            >
              <Card className="bg-white/5 border-white/10 h-full">
                <CardHeader>
                  <div className="flex items-center gap-2 text-fuchsia-300">
                    {f.icon}
                    <CardTitle>{f.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-300">{f.text}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Creators */}
      <section id="creators" className="mx-auto max-w-7xl px-4 py-14 md:py-20">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold">
              Un studio pour <span className="text-fuchsia-300">créer</span> et{" "}
              <span className="text-cyan-300">monétiser</span>
            </h3>
            <p className="mt-3 text-slate-300">
              Conçois des personnages complexes, des univers entiers, des règles de jeu et publie en un clic.
              Active des options payantes, partage public/privé, et garde le contrôle.
            </p>
            <div className="mt-6 flex gap-3">
              <Button>Voir l’éditeur (aperçu)</Button>
              <Button variant="secondary">Devenir créateur</Button>
            </div>
          </div>
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle>Exemple de fiche personnage</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="aspect-[4/5] rounded-xl bg-gradient-to-tr from-slate-800 to-slate-700" />
                <div className="space-y-2">
                  <Badge>Public</Badge>
                  <h4 className="font-semibold">Elara — Muse sensible</h4>
                  <p className="text-sm text-slate-300 line-clamp-4">
                    Une confidente immersive, mémoire évolutive, modes SFW/NSFW, univers attaché. Idéale
                    pour RP, narration, coaching créatif.
                  </p>
                  <div className="flex gap-2 pt-2">
                    <Badge variant="secondary">RP</Badge>
                    <Badge variant="secondary">Mémoire</Badge>
                    <Badge variant="secondary">Univers</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Roadmap */}
      <section id="roadmap" className="mx-auto max-w-7xl px-4 py-14 md:py-20">
        <h3 className="text-2xl md:text-3xl font-bold">Feuille de route</h3>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {roadmap.map((r, i) => (
            <Card key={i} className="bg-white/5 border-white/10">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Badge className="bg-white/10">{r.q}</Badge>
                  <span>Objectifs</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc pl-5 text-slate-300 space-y-2">
                  {r.items.map((it, j) => (
                    <li key={j}>{it}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="signup" className="mx-auto max-w-7xl px-4 py-16">
        <Card className="bg-gradient-to-tr from-slate-800 to-slate-700 border-white/10">
          <CardContent className="p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="text-xl md:text-2xl font-bold">Construisons MythGenius ensemble</h4>
              <p className="text-slate-300 mt-1">
                Inscris-toi pour l’accès anticipé créateurs et des updates produit ciblées.
              </p>
            </div>
            {/* Formspree form (CTA) */}
            <form
              action="https://formspree.io/f/mkgvknal"
              method="POST"
              className="flex w-full md:w-auto gap-3"
            >
              <Input
                type="email"
                name="email"
                required
                placeholder="email professionnel"
                className="bg-white/10 border-white/20 placeholder:text-slate-400"
              />
              <Button type="submit" className="gap-2">
                Je veux créer <Sparkles className="h-4 w-4" />
              </Button>
            </form>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-10 grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <div className="h-7 w-7 rounded-lg bg-gradient-to-tr from-fuchsia-500 to-cyan-400" />
              <span className="font-semibold">MythGenius</span>
            </div>
            <p className="mt-3 text-sm text-slate-400 max-w-sm">
              © {new Date().getFullYear()} MythGenius. Marque enregistrement INPI déposé. Tous droits
              réservés.
            </p>
          </div>
          <div>
            <h5 className="font-semibold mb-2">Légal</h5>
            <ul className="text-sm text-slate-400 space-y-1">
              <li>
                <a className="hover:text-white" href="/mentions-legales">
                  Mentions légales
                </a>
              </li>
              <li>
                <a className="hover:text-white" href="/cgu">
                  CGU
                </a>
              </li>
              <li>
                <a className="hover:text-white" href="/privacy">
                  Politique de confidentialité
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold mb-2">Réseaux</h5>
            <div className="flex items-center gap-3 text-slate-300">
              <a aria-label="X" href="https://x.com/mythgeniusai" className="hover:text-white">
                <Twitter className="h-5 w-5" />
              </a>
              <a
                aria-label="Instagram"
                href="https://instagram.com/mythgeniusai"
                className="hover:text-white"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a aria-label="GitHub" href="#" className="hover:text-white">
                <Github className="h-5 w-5" />
              </a>
              <a aria-label="Mail" href="mailto:contact@mythgenius.com" className="hover:text-white">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
