import { PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Search, Verified, ShieldCheck, Baby } from "lucide-react";

const jobs = [
  {
    title: "Tailoring Specialist",
    company: "Stitch & Co.",
    location: "Mumbai, MH",
    pay: "₹15,000 - ₹18,000/month",
    tags: [
      { text: "Verified", icon: Verified, variant: "default" },
      { text: "Safe Space", icon: ShieldCheck, variant: "secondary" },
    ],
    image: "https://placehold.co/100x100.png",
    dataAiHint: "sewing machine",
  },
  {
    title: "Home Cook (Part-Time)",
    company: "HealthyBites",
    location: "Delhi, DL",
    pay: "₹8,000/month",
    tags: [
        { text: "Verified", icon: Verified, variant: "default" },
    ],
    image: "https://placehold.co/100x100.png",
    dataAiHint: "kitchen cooking",
  },
  {
    title: "Daycare Assistant",
    company: "TinyTots Playschool",
    location: "Bengaluru, KA",
    pay: "₹12,000/month",
    tags: [
      { text: "Verified", icon: Verified, variant: "default" },
      { text: "Safe Space", icon: ShieldCheck, variant: "secondary" },
      { text: "Free Childcare", icon: Baby, variant: "destructive" },
    ],
    image: "https://placehold.co/100x100.png",
    dataAiHint: "children playing",
  },
    {
    title: "Packaging Associate",
    company: "QuickBox Packers",
    location: "Pune, MH",
    pay: "₹10,000/month",
    tags: [
        { text: "Verified", icon: Verified, variant: "default" },
    ],
    image: "https://placehold.co/100x100.png",
    dataAiHint: "cardboard boxes",
  },
];

export default function JobFinderPage() {
  return (
    <div className="flex flex-col">
      <PageHeader title="Find Jobs" description="Verified opportunities to help you grow." />
      
      <div className="sticky top-16 z-10 bg-background/95 p-4 backdrop-blur-sm sm:p-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Search jobs by skill..." className="pl-10" />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
            <Select>
              <SelectTrigger className="w-auto flex-grow">
                <SelectValue placeholder="Distance" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="<5km">&lt; 5 km</SelectItem>
                <SelectItem value="<10km">&lt; 10 km</SelectItem>
                <SelectItem value="any">Any Distance</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">Safe Spaces Only</Button>
            <Button variant="outline">Kids-Friendly</Button>
        </div>
      </div>

      <div className="flex flex-col gap-4 p-4 pt-0 sm:p-6 sm:pt-0">
        {jobs.map((job, index) => (
          <Card key={index} className="overflow-hidden transition-shadow hover:shadow-lg">
            <CardHeader className="flex flex-row items-start gap-4 space-y-0 p-4">
               <img src={job.image} alt={job.title} className="h-16 w-16 rounded-lg object-cover" data-ai-hint={job.dataAiHint} />
               <div className="flex-1">
                <CardTitle className="text-lg font-bold">{job.title}</CardTitle>
                <p className="text-sm font-semibold text-primary">{job.company}</p>
                <div className="flex items-center text-sm text-muted-foreground mt-1">
                    <MapPin className="mr-1.5 h-4 w-4" />
                    <span>{job.location}</span>
                </div>
               </div>
            </CardHeader>
            <CardContent className="px-4 pb-2">
              <p className="font-semibold text-green-600">{job.pay}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {job.tags.map((tag) => (
                  <Badge key={tag.text} variant={tag.variant}>
                    <tag.icon className="mr-1.5 h-3 w-3" />
                    {tag.text}
                  </Badge>
                ))}
              </div>
            </CardContent>
            <CardFooter className="bg-muted/50 p-4">
              <Button className="w-full bg-primary hover:bg-primary/90">Apply Instantly</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
