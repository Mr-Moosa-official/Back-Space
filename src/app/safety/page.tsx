import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, MapPin, Siren, Footprints } from "lucide-react";

const safetyTools = [
    {
      title: "Share Live Location",
      description: "Send your location to 5 trusted contacts.",
      icon: MapPin,
      color: "text-green-500"
    },
    {
      title: "Fake Call Generator",
      description: "Simulate a call to get out of a situation.",
      icon: Phone,
      color: "text-blue-500"
    },
    {
      title: "Connect Police & NGO",
      description: "Auto-dial the nearest help center.",
      icon: Siren,
      color: "text-yellow-500"
    },
    {
      title: "Safe Walk Tracker",
      description: "Let a guardian monitor your live route.",
      icon: Footprints,
      color: "text-purple-500"
    },
]

export default function SafetyHubPage() {
  return (
    <div className="flex flex-col items-center">
      <PageHeader title="Safety Hub" description="Your safety is our priority. Help is one tap away." className="text-center" />
      
      <div className="my-8 flex items-center justify-center">
        <Button className="relative h-48 w-48 rounded-full border-8 border-red-500/30 bg-red-500 text-white shadow-2xl hover:bg-red-600">
            <span className="absolute h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
            <div className="relative z-10 flex flex-col items-center">
              <span className="font-headline text-6xl font-extrabold">SOS</span>
              <p className="font-semibold">Tap for Help</p>
            </div>
        </Button>
      </div>

      <div className="w-full p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {safetyTools.map(tool => (
            <Card key={tool.title} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-4 flex items-center gap-4">
                    <tool.icon className={`h-8 w-8 shrink-0 ${tool.color}`} />
                    <div>
                        <h3 className="font-bold">{tool.title}</h3>
                        <p className="text-sm text-muted-foreground">{tool.description}</p>
                    </div>
                </CardContent>
            </Card>
        ))}
      </div>

      <div className="p-4 w-full">
         <Card className="border-dashed">
            <CardContent className="p-4 text-center">
                <h3 className="font-bold">Panic Trigger</h3>
                <p className="text-sm text-muted-foreground">Press the power button 3 times quickly to send an alert. (Hardware simulation)</p>
            </CardContent>
         </Card>
      </div>

    </div>
  );
}
