import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  ArrowUpRight,
  Trophy,
  Users,
  AlertTriangle,
  Leaf,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const ecoTips = [
  {
    title: "Reduce, Reuse, Recycle",
    description: "Follow the three R's to conserve natural resources and landfill space.",
    image: "https://placehold.co/600x400.png",
    hint: "recycling bins"
  },
  {
    title: "Compost Food Scraps",
    description: "Turn your food waste into nutrient-rich soil for your garden.",
    image: "https://placehold.co/600x400.png",
    hint: "compost pile"
  },
  {
    title: "Use Reusable Bags",
    description: "Avoid single-use plastic bags when shopping to reduce plastic pollution.",
    image: "https://placehold.co/600x400.png",
    hint: "reusable bag"
  },
];

const upcomingEvents = [
  { name: "Park Cleanup", date: "2024-08-15", location: "Greenwood Park" },
  { name: "Beach Sweep", date: "2024-08-22", location: "Sunnydale Beach" },
  { name: "River Restoration", date: "2024-09-01", location: "Willow Creek" },
]

export default function DashboardPage() {
  return (
    <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
      <Card className="xl:col-span-2">
        <CardHeader>
          <CardTitle>Welcome back, Eco-Warrior!</CardTitle>
          <CardDescription>
            Here's your progress and what's happening in your community.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6 sm:grid-cols-3">
          <div className="flex flex-col justify-between rounded-lg border p-4">
            <div>
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">
                  EcoPoints
                </p>
                <Trophy className="h-4 w-4 text-muted-foreground" />
              </div>
              <p className="text-2xl font-bold">1,250</p>
            </div>
            <p className="text-xs text-muted-foreground">+120 since last month</p>
          </div>
          <div className="flex flex-col justify-between rounded-lg border p-4">
            <div>
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">
                  Events Joined
                </p>
                <Users className="h-4 w-4 text-muted-foreground" />
              </div>
              <p className="text-2xl font-bold">5</p>
            </div>
            <p className="text-xs text-muted-foreground">+1 this month</p>
          </div>
          <div className="flex flex-col justify-between rounded-lg border p-4">
            <div>
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">
                  Issues Reported
                </p>
                <AlertTriangle className="h-4 w-4 text-muted-foreground" />
              </div>
              <p className="text-2xl font-bold">12</p>
            </div>
            <p className="text-xs text-muted-foreground">+3 this month</p>
          </div>
        </CardContent>
        <CardFooter>
          <div className="w-full">
            <div className="mb-2 flex justify-between text-sm font-medium">
              <span>Next Badge: Cleanup Champion</span>
              <span className="text-muted-foreground">1250 / 2000 XP</span>
            </div>
            <Progress value={(1250/2000)*100} />
          </div>
        </CardFooter>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Upcoming Events</CardTitle>
          <CardDescription>Join a cleanup event near you.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          {upcomingEvents.map((event) => (
            <div key={event.name} className="flex items-center justify-between">
              <div>
                <p className="font-medium">{event.name}</p>
                <p className="text-sm text-muted-foreground">{event.date} - {event.location}</p>
              </div>
              <Button variant="outline" size="sm">View</Button>
            </div>
          ))}
        </CardContent>
        <CardFooter>
           <Button className="w-full" asChild>
            <Link href="/events">
              Browse All Events
            </Link>
          </Button>
        </CardFooter>
      </Card>

      <Card className="xl:col-span-3">
        <CardHeader>
          <CardTitle>Eco-Friendly Tips</CardTitle>
          <CardDescription>Simple changes for a big impact.</CardDescription>
        </CardHeader>
        <CardContent>
          <Carousel
            opts={{
              align: "start",
            }}
            className="w-full"
          >
            <CarouselContent>
              {ecoTips.map((tip, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card>
                      <CardContent className="flex aspect-video items-center justify-center p-0 relative">
                        <Image src={tip.image} alt={tip.title} layout="fill" objectFit="cover" className="rounded-t-lg" data-ai-hint={tip.hint} />
                      </CardContent>
                      <div className="p-4">
                        <h4 className="font-semibold">{tip.title}</h4>
                        <p className="text-sm text-muted-foreground">{tip.description}</p>
                      </div>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </CardContent>
      </Card>
    </div>
  );
}
