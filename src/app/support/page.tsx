import { PageHeader } from "@/components/page-header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { HandHeart } from "lucide-react";

const stories = [
    {
        name: "Neha S.",
        image: "https://placehold.co/100x100.png",
        dataAiHint: "indian woman portrait",
        story: "Needs ₹1,500 for her baby's formula and medicines for the month.",
        goal: 1500,
        raised: 950,
    },
    {
        name: "Rani K.",
        image: "https://placehold.co/100x100.png",
        dataAiHint: "smiling woman",
        story: "Funding her 2-week tailoring course to start her own small business.",
        goal: 999,
        raised: 450,
    },
    {
        name: "Sunita M.",
        image: "https://placehold.co/100x100.png",
        dataAiHint: "woman thinking",
        story: "Seeking ₹2,000 to repair her food cart and resume her livelihood.",
        goal: 2000,
        raised: 1800,
    },
];


export default function HelpNetPage() {
  return (
    <div className="flex flex-col">
      <PageHeader title="HelpNet Stories" description="Real women, real stories. Your small help can make a big change." />
      <div className="flex flex-col gap-6 p-4 pt-2 sm:p-6 sm:pt-2">
        {stories.map((woman, index) => {
          const progress = (woman.raised / woman.goal) * 100;
          return (
            <Card key={index} className="overflow-hidden">
                <CardHeader className="flex flex-row items-center gap-4">
                    <Avatar className="h-16 w-16 border-2 border-primary/50">
                        <AvatarImage src={woman.image} alt={woman.name} data-ai-hint={woman.dataAiHint} />
                        <AvatarFallback>{woman.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                        <CardTitle className="font-bold text-lg">{woman.name}</CardTitle>
                        <CardDescription className="mt-1">{woman.story}</CardDescription>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="mb-2 flex justify-between text-sm">
                        <span className="font-semibold text-muted-foreground">Raised: ₹{woman.raised.toLocaleString()}</span>
                        <span className="font-semibold text-muted-foreground">Goal: ₹{woman.goal.toLocaleString()}</span>
                    </div>
                    <Progress value={progress} className="h-3" />
                </CardContent>
                <CardFooter className="bg-muted/30 px-6 py-3">
                    <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/80">
                        <HandHeart className="mr-2 h-5 w-5" />
                        Donate Now
                    </Button>
                </CardFooter>
            </Card>
          )
        })}
      </div>
    </div>
  );
}
