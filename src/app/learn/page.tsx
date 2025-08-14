import { PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Medal, PlayCircle, Shield, HandCoins, Scale } from "lucide-react";

const categories = [
  { value: "self-defense", label: "Self-Defense", icon: Shield, skills: [
    { title: "Basic Stances & Blocks", duration: "5 min", image: "https://placehold.co/600x400.png", dataAiHint: "karate stance" },
    { title: "Escaping Grabs & Holds", duration: "7 min", image: "https://placehold.co/600x400.png", dataAiHint: "self defense" },
  ]},
  { value: "job-skills", label: "Job Skills", icon: HandCoins, skills: [
    { title: "Interview Confidence", duration: "4 min", image: "https://placehold.co/600x400.png", dataAiHint: "job interview" },
    { title: "Resume Writing 101", duration: "6 min", image: "https://placehold.co/600x400.png", dataAiHint: "writing resume" },
    { title: "Digital Payments", duration: "5 min", image: "https://placehold.co/600x400.png", dataAiHint: "mobile payment" },
  ]},
  { value: "rights-laws", label: "Rights & Laws", icon: Scale, skills: [
    { title: "Your Basic Rights", duration: "8 min", image: "https://placehold.co/600x400.png", dataAiHint: "law books" },
    { title: "Reporting Harassment", duration: "6 min", image: "https://placehold.co/600x400.png", dataAiHint: "woman police" },
  ]},
];

const badges = [
  { name: "First Step", color: "bg-green-500" },
  { name: "Interview Ready", color: "bg-blue-500" },
  { name: "Money Smart", color: "bg-yellow-500" },
  { name: "Safety Pro", color: "bg-red-500" },
];

export default function SkillHubPage() {
  return (
    <div className="flex flex-col">
      <PageHeader title="SkillHub Learn" description="Learn new skills to rise and shine." />
      
      <div className="p-4 sm:p-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold">My Progress</h3>
              <span className="text-sm font-bold text-primary">Level 3</span>
            </div>
            <Progress value={60} className="mt-2 h-2" />
            <div className="mt-4">
              <h4 className="mb-2 font-semibold text-sm">Badges Earned</h4>
              <div className="flex flex-wrap gap-2">
                {badges.map((badge) => (
                  <Badge key={badge.name} className="border-none text-white" style={{backgroundColor: badge.color}}>
                    <Medal className="mr-1.5 h-3 w-3" />
                    {badge.name}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="self-defense" className="w-full">
        <div className="px-4 sm:px-6">
          <TabsList className="grid w-full grid-cols-3">
            {categories.map((cat) => (
              <TabsTrigger key={cat.value} value={cat.value} className="flex-col h-auto p-2 gap-1">
                <cat.icon className="h-5 w-5" />
                <span className="text-xs">{cat.label}</span>
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        {categories.map((cat) => (
          <TabsContent key={cat.value} value={cat.value} className="p-4 pt-2 sm:p-6 sm:pt-2">
            <div className="grid grid-cols-1 gap-4">
              {cat.skills.map((skill) => (
                <Card key={skill.title} className="overflow-hidden group">
                  <div className="relative">
                    <img src={skill.image} alt={skill.title} className="aspect-video w-full object-cover" data-ai-hint={skill.dataAiHint} />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                       <PlayCircle className="h-12 w-12 text-white/80 transform transition-transform group-hover:scale-110" />
                    </div>
                     <Badge className="absolute bottom-2 left-2">{skill.duration}</Badge>
                  </div>
                  <CardContent className="p-3">
                    <h4 className="font-bold truncate">{skill.title}</h4>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
