import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, GraduationCap, Heart, Shield, LifeBuoy } from "lucide-react";
import Link from "next/link";

const quickLinks = [
  {
    title: "Find Jobs",
    icon: Briefcase,
    href: "/jobs",
    color: "text-blue-500",
    bgColor: "bg-blue-50",
  },
  {
    title: "Support Women",
    icon: Heart,
    href: "/support",
    color: "text-pink-500",
    bgColor: "bg-pink-50",
  },
  {
    title: "SkillHub Learn",
    icon: GraduationCap,
    href: "/learn",
    color: "text-green-500",
    bgColor: "bg-green-50",
  },
  {
    title: "Emergency Tools",
    icon: Shield,
    href: "/safety",
    color: "text-red-500",
    bgColor: "bg-red-50",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col gap-6 p-4 pt-6 sm:p-6">
      <div className="space-y-1">
        <h1 className="font-headline text-3xl font-extrabold tracking-tight">
          Hello, Rani 👋
        </h1>
        <p className="text-muted-foreground">Ready to Rise?</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {quickLinks.map((link) => (
          <Link href={link.href} key={link.title}>
            <Card className="group transform transition-transform duration-200 hover:-translate-y-1 hover:shadow-xl">
              <CardContent className="flex flex-col items-center justify-center p-6 text-center">
                <div
                  className={`mb-4 rounded-full p-3 ${link.bgColor} transition-colors group-hover:bg-primary/10`}
                >
                  <link.icon className={`h-8 w-8 ${link.color} transition-colors group-hover:text-primary`} />
                </div>
                <h3 className="font-bold text-foreground">{link.title}</h3>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <Card className="border-accent bg-accent/20">
        <CardHeader>
          <CardTitle className="font-headline text-lg font-extrabold text-accent-foreground">
            Daily Tip
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="italic text-accent-foreground/90">
            "The most courageous act is still to think for yourself. Aloud." -
            Coco Chanel
          </p>
        </CardContent>
      </Card>
      
      <Link href="/safety">
        <Button
          size="lg"
          className="fixed bottom-24 right-6 z-30 h-16 w-16 rounded-full bg-red-600 p-0 text-white shadow-2xl ring-4 ring-white/20 hover:bg-red-700 focus:ring-red-400 dark:ring-black/20"
          aria-label="SOS Emergency"
        >
          <div className="flex flex-col items-center">
            <LifeBuoy className="h-8 w-8" />
            <span className="text-xs font-bold">SOS</span>
          </div>
        </Button>
      </Link>
    </div>
  );
}
