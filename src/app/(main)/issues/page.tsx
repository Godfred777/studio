import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUp, MessageSquare, PlusCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

const issues = [
  {
    id: 1,
    title: "Illegal dumping near Willow Creek",
    description: "A large pile of construction debris has been dumped at the entrance of the nature trail.",
    upvotes: 128,
    comments: 15,
    status: "In Progress",
    image: "https://placehold.co/600x400.png",
    hint: "trash forest"
  },
  {
    id: 2,
    title: "Overflowing trash can at Greenwood Park",
    description: "The main trash can near the playground has been overflowing for days.",
    upvotes: 76,
    comments: 8,
    status: "Resolved",
    image: "https://placehold.co/600x400.png",
    hint: "trashcan park"
  },
  {
    id: 3,
    title: "Graffiti on the community center wall",
    description: "Large amount of graffiti on the east-facing wall of the community center.",
    upvotes: 45,
    comments: 4,
    status: "Reported",
    image: "https://placehold.co/600x400.png",
    hint: "graffiti wall"
  },
    {
    id: 4,
    title: "Abandoned vehicle on 5th Street",
    description: "A rusty old sedan has been parked in the same spot for over a month.",
    upvotes: 22,
    comments: 2,
    status: "Reported",
    image: "https://placehold.co/600x400.png",
    hint: "abandoned car"
  },
];

const statusColors: { [key: string]: "default" | "secondary" | "destructive" | "outline" } = {
  "Reported": "outline",
  "In Progress": "default",
  "Resolved": "secondary"
}


export default function IssuesPage() {
  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-headline text-4xl font-bold">Community Issues</h1>
          <p className="text-muted-foreground">View and support issues reported by the community.</p>
        </div>
        <Button asChild>
          <Link href="/report-issue">
            <PlusCircle className="mr-2 h-4 w-4" />
            Report an Issue
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {issues.map((issue) => (
          <Card key={issue.id} className="flex flex-col">
            <CardHeader className="p-0">
                <div className="relative h-48 w-full">
                    <Image src={issue.image} alt={issue.title} layout="fill" objectFit="cover" className="rounded-t-lg" data-ai-hint={issue.hint} />
                </div>
            </CardHeader>
            <CardContent className="p-4 flex-1">
                <div className="mb-2 flex items-center justify-between">
                    <Badge variant={statusColors[issue.status]}>{issue.status}</Badge>
                </div>
                <h3 className="font-semibold text-lg">{issue.title}</h3>
                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{issue.description}</p>
            </CardContent>
            <CardFooter className="p-4 pt-0 flex justify-between items-center border-t mt-4">
                <div className="flex gap-4">
                    <Button variant="ghost" size="sm" className="flex items-center gap-1 text-muted-foreground">
                        <ArrowUp className="h-4 w-4" />
                        <span>{issue.upvotes}</span>
                    </Button>
                    <Button variant="ghost" size="sm" className="flex items-center gap-1 text-muted-foreground">
                        <MessageSquare className="h-4 w-4" />
                        <span>{issue.comments}</span>
                    </Button>
                </div>
                <Button variant="secondary" size="sm">View Details</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
