import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Award, CheckCircle, Leaf, Edit } from "lucide-react";
import Image from "next/image";

const badges = [
    { name: "First Snap", icon: <Award />, unlocked: true, description: "Analyzed your first item." },
    { name: "Recycling Rookie", icon: <Leaf />, unlocked: true, description: "Analyzed 10 items." },
    { name: "Cleanup Starter", icon: <CheckCircle />, unlocked: true, description: "Joined your first event." },
    { name: "Community Helper", icon: <Award />, unlocked: true, description: "Reported an issue." },
    { name: "Recycling Pro", icon: <Leaf />, unlocked: false, description: "Analyzed 50 items." },
    { name: "Cleanup Champion", icon: <CheckCircle />, unlocked: false, description: "Joined 5 events." },
];

export default function ProfilePage() {
    return (
        <div className="grid gap-8 md:grid-cols-3">
            <div className="md:col-span-1">
                <Card>
                    <CardContent className="pt-6 flex flex-col items-center text-center">
                        <Avatar className="h-24 w-24 mb-4">
                            <AvatarImage src="https://placehold.co/100x100.png" alt="User Avatar" data-ai-hint="user avatar" />
                            <AvatarFallback>JD</AvatarFallback>
                        </Avatar>
                        <h2 className="text-2xl font-bold">John Doe</h2>
                        <p className="text-muted-foreground">john.doe@example.com</p>
                        <Badge variant="secondary" className="mt-2">Volunteer</Badge>
                        <Button variant="outline" size="sm" className="mt-4">
                          <Edit className="mr-2 h-3 w-3" />
                          Edit Profile
                        </Button>
                    </CardContent>
                    <Separator />
                    <CardContent className="pt-4">
                        <div className="space-y-2 text-sm text-muted-foreground">
                            <p><span className="font-semibold text-foreground">Joined:</span> August 2023</p>
                            <p><span className="font-semibold text-foreground">Total Points:</span> 1,250</p>
                            <p><span className="font-semibold text-foreground">Events Attended:</span> 5</p>
                            <p><span className="font-semibold text-foreground">Issues Reported:</span> 12</p>
                        </div>
                    </CardContent>
                </Card>
            </div>
            <div className="md:col-span-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Achievements & Badges</CardTitle>
                        <CardDescription>Your collection of unlocked badges. Keep up the great work!</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                            {badges.map(badge => (
                                <div key={badge.name} className={`flex flex-col items-center text-center p-4 rounded-lg border ${badge.unlocked ? 'bg-card' : 'bg-muted/50'}`}>
                                    <div className={`h-16 w-16 rounded-full flex items-center justify-center mb-2 ${badge.unlocked ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'}`}>
                                        <div className="scale-150">{badge.icon}</div>
                                    </div>
                                    <h4 className={`font-semibold text-sm ${badge.unlocked ? 'text-foreground' : 'text-muted-foreground'}`}>{badge.name}</h4>
                                    <p className="text-xs text-muted-foreground mt-1">{badge.description}</p>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
