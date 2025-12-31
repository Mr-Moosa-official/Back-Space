import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Briefcase } from "lucide-react";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <PageHeader title="Hello, Rani 👋" description="Ready to find your next opportunity?" />
      
      <div className="p-4 sm:p-6">
        <Link href="/jobs">
            <Card className="group transform transition-transform duration-200 hover:-translate-y-1 hover:shadow-xl">
              <CardContent className="flex flex-col items-center justify-center p-6 text-center">
                <div
                  className={`mb-4 rounded-full p-4 bg-blue-50 transition-colors group-hover:bg-primary/10`}
                >
                  <Briefcase className={`h-10 w-10 text-blue-500 transition-colors group-hover:text-primary`} />
                </div>
                <h3 className="text-lg font-bold text-foreground">Find Jobs</h3>
                <p className="text-sm text-muted-foreground">Browse verified openings</p>
              </CardContent>
            </Card>
          </Link>
      </div>

       <div className="p-4 sm:p-6">
        <Card>
          <CardContent className="p-6">
              <h3 className="font-bold text-lg mb-2">Coming Soon</h3>
              <p className="text-muted-foreground">We're working on adding more features to help you succeed. Stay tuned for updates on resume building, interview tips, and more!</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
