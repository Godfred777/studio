import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { MapPin, Users, Calendar } from "lucide-react";

const events = [
  {
    id: 1,
    title: "Greenwood Park Cleanup",
    date: "August 15, 2024",
    location: "Greenwood Park, Springfield",
    participants: 24,
    maxParticipants: 50,
    image: "https://placehold.co/600x400.png",
    hint: "park nature"
  },
  {
    id: 2,
    title: "Sunnydale Beach Sweep",
    date: "August 22, 2024",
    location: "Sunnydale Beach",
    participants: 45,
    maxParticipants: 100,
    image: "https://placehold.co/600x400.png",
    hint: "beach sand"
  },
  {
    id: 3,
    title: "Willow Creek Restoration",
    date: "September 1, 2024",
    location: "Willow Creek Nature Preserve",
    participants: 12,
    maxParticipants: 30,
    image: "https://placehold.co/600x400.png",
    hint: "river forest"
  },
  {
    id: 4,
    title: "Downtown Recycling Drive",
    date: "September 5, 2024",
    location: "City Hall Square",
    participants: 30,
    maxParticipants: 60,
    image: "https://placehold.co/600x400.png",
    hint: "city street"
  },
];


export default function EventsPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-headline text-4xl font-bold">Community Events</h1>
        <p className="text-muted-foreground">Find and join cleanup events happening near you.</p>
      </div>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {events.map((event) => (
                    <Card key={event.id} className="overflow-hidden">
                        <CardHeader className="p-0">
                            <div className="relative h-48 w-full">
                                <Image src={event.image} alt={event.title} layout="fill" objectFit="cover" data-ai-hint={event.hint} />
                            </div>
                        </CardHeader>
                        <CardContent className="p-4">
                            <CardTitle className="mb-2 text-xl">{event.title}</CardTitle>
                            <div className="space-y-2 text-sm text-muted-foreground">
                                <div className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4"/>
                                    <span>{event.date}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <MapPin className="h-4 w-4"/>
                                    <span>{event.location}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Users className="h-4 w-4"/>
                                    <span>{event.participants} / {event.maxParticipants} participants</span>
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="p-4 pt-0">
                            <Button className="w-full">Join Event</Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
        <div className="lg:col-span-1">
            <Card className="sticky top-20">
                <CardHeader>
                    <CardTitle>Events Map</CardTitle>
                    <CardDescription>Visual overview of event locations.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="relative h-96 w-full overflow-hidden rounded-lg">
                        <Image src="https://placehold.co/800x600.png" layout="fill" objectFit="cover" alt="Map of events" data-ai-hint="map city" />
                         {/* In a real app, this would be an interactive map component like react-map-gl or @vis.gl/react-google-maps */}
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
