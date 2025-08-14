import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, BarChart3, BrainCircuit, Calendar } from "lucide-react";

export default function Home() {
  return (
    <div className="space-y-8 animate-in fade-in-50">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl font-headline">
          Selamat Datang Ke Kejohanan Sukan Tahunan SRK Sacred Heart Kota Kinabalu
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Platform Pengurusan Acara Sukan Sekolah Anda
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="flex flex-col transition-transform hover:scale-[1.02]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-6 w-6 text-primary" />
              Jadual Acara
            </CardTitle>
            <CardDescription>Lihat semua acara sukan yang akan datang.</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow flex items-end">
            <Button asChild className="w-full">
              <Link href="/schedule">Lihat Jadual <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="flex flex-col transition-transform hover:scale-[1.02]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-6 w-6 text-primary" />
              Papan Pendahulu
            </CardTitle>
            <CardDescription>Jejaki peserta terbaik dalam setiap kategori.</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow flex items-end">
            <Button asChild className="w-full">
              <Link href="/leaderboard">Lihat Papan Pendahulu <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="flex flex-col transition-transform hover:scale-[1.02]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BrainCircuit className="h-6 w-6 text-primary" />
              Ramalan Prestasi AI
            </CardTitle>
            <CardDescription>Gunakan AI untuk meramal prestasi atlet.</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow flex items-end">
            <Button asChild className="w-full">
              <Link href="/predict">Cuba Ramalan AI <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
