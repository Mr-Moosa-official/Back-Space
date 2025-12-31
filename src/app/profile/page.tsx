import { PageHeader } from "@/components/page-header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Edit, FileText, Settings, LogOut } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="flex flex-col">
      <PageHeader title="My Profile" description="Manage your account and settings." />
      
      <div className="flex flex-col items-center gap-2 p-4 sm:p-6">
        <Avatar className="h-24 w-24 border-4 border-primary/50">
          <AvatarImage src="https://placehold.co/150x150.png" alt="Rani" data-ai-hint="indian woman smiling" />
          <AvatarFallback>R</AvatarFallback>
        </Avatar>
        <h2 className="text-2xl font-bold">Rani</h2>
        <p className="text-muted-foreground">rani@example.com</p>
        <Button variant="outline">
            <Edit className="mr-2 h-4 w-4" />
            Edit Profile
        </Button>
      </div>

      <div className="flex flex-col gap-4 p-4 pt-0 sm:p-6 sm:pt-0">
        <Card>
            <CardHeader>
                <CardTitle>My Application</CardTitle>
            </CardHeader>
            <CardContent>
                <Button variant="secondary" className="w-full justify-start">
                    <FileText className="mr-2 h-4 w-4" />
                    View & Update Resume
                </Button>
            </CardContent>
        </Card>
        
        <Card>
             <CardHeader>
                <CardTitle>Account</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
                <Button variant="ghost" className="w-full justify-start">
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                </Button>
                 <Button variant="ghost" className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50">
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                </Button>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
