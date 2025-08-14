
'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';
import { Dumbbell, Calendar, Trophy, BarChart3, Medal, UserPlus, BrainCircuit, History, ListChecks, Users, Award, ClipboardList, Target, Printer, FileUp } from 'lucide-react';

const links = [
  { href: '/schedule', label: 'Jadual Acara', icon: Calendar },
  { href: '/results', label: 'Keputusan Balapan', icon: Trophy },
  { href: '/acara-padang', label: 'Keputusan Padang', icon: Target },
  { href: '/pendaftaran-atlet', label: 'Pendaftaran Atlet', icon: UserPlus },
  { href: '/leaderboard', label: 'Papan Pendahulu', icon: BarChart3 },
  { href: '/event-results', label: 'Paparan Keputusan', icon: ListChecks },
  { href: '/medals', label: 'Pungutan Pingat', icon: Medal },
  { href: '/olahragawan', label: 'Olahragawan', icon: Award },
  { href: '/import-data', label: 'Import Data', icon: FileUp },
  { href: '/athletes-by-house', label: 'Senarai Atlet', icon: Users },
  { href: '/manage-events', label: 'Urus Acara', icon: ClipboardList },
  { href: '/predict', label: 'Ramalan Prestasi', icon: BrainCircuit },
  { href: '/history', label: 'Rekod Lepas', icon: History },
  { href: '/winners-list', label: 'Senarai Pemenang', icon: Printer },
];

export default function AppSidebar() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <Link href="/" className="flex items-center gap-2">
          <Dumbbell className="h-8 w-8 text-primary" />
          <h1 className="text-xl font-bold font-headline text-foreground">Kejohanan Sukan Tahunan SRK Sacred Heart Kota Kinabalu</h1>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {links.map((link) => (
            <SidebarMenuItem key={link.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(link.href)}
                className="justify-start"
              >
                <Link href={link.href}>
                  <link.icon className="h-4 w-4" />
                  <span>{link.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </>
  );
}
