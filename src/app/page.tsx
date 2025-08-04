import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Leaf, Camera, Users, AlertTriangle } from 'lucide-react';
import Image from 'next/image';
import { AppLogo } from '@/components/icons';

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <AppLogo className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold text-foreground">EcoSnap</span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          <Link href="#features" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            Features
          </Link>
          <Link href="/events" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            Events
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" asChild>
            <Link href="/login">Sign In</Link>
          </Button>
          <Button asChild>
            <Link href="/register">Sign Up</Link>
          </Button>
        </div>
      </header>

      <main className="flex-1">
        <section className="container mx-auto grid grid-cols-1 items-center gap-8 px-4 py-20 md:grid-cols-2 md:px-6 lg:py-32">
          <div className="space-y-6">
            <h1 className="font-headline text-4xl font-bold tracking-tighter text-foreground sm:text-5xl md:text-6xl">
              Turn Your Camera Into a Tool for a Cleaner Planet
            </h1>
            <p className="max-w-[600px] text-lg text-muted-foreground">
              With EcoSnap, identify recyclable materials with a single photo, find local cleanup events, and report environmental issues to make a real impact.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="/register">Join the Movement</Link>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <Link href="/detect">Try Waste Detection</Link>
              </Button>
            </div>
          </div>
          <div className="flex justify-center">
            <Image
              src="https://placehold.co/600x600.png"
              alt="Hero image showing a person using a phone to identify waste"
              width={500}
              height={500}
              className="rounded-xl shadow-2xl"
              data-ai-hint="phone nature clean"
            />
          </div>
        </section>

        <section id="features" className="w-full bg-secondary py-20 lg:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="mb-12 text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                Everything You Need to Make a Difference
              </h2>
              <p className="mx-auto mt-4 max-w-3xl text-muted-foreground md:text-xl">
                EcoSnap provides a powerful suite of tools for environmentally-conscious individuals.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              <FeatureCard
                icon={<Camera className="h-8 w-8 text-primary" />}
                title="Smart Waste Detection"
                description="Upload a photo of any item, and our AI will identify its material and provide proper disposal instructions."
              />
              <FeatureCard
                icon={<Users className="h-8 w-8 text-primary" />}
                title="Community Cleanups"
                description="Discover and join local cleanup events. See who's attending and make a collective impact."
              />
              <FeatureCard
                icon={<AlertTriangle className="h-8 w-8 text-primary" />}
                title="Report Issues"
                description="Flag environmental hazards like illegal dumping directly from the app. Your reports help authorities take action."
              />
              <FeatureCard
                icon={<Leaf className="h-8 w-8 text-primary" />}
                title="Earn Rewards"
                description="Gain points and badges for your contributions, from joining events to correctly identifying waste."
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t bg-background">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-8 md:flex-row md:px-6">
          <div className="flex items-center gap-2">
            <AppLogo className="h-6 w-6 text-primary" />
            <span className="text-md font-semibold">EcoSnap</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} EcoSnap. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <Card className="flex flex-col items-center text-center">
      <CardHeader>
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
          {icon}
        </div>
        <CardTitle className="font-headline">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
