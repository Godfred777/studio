import { WasteDetector } from "@/components/detect/waste-detector";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Camera, Lightbulb, Recycle } from 'lucide-react';

export default function WasteDetectionPage() {
  return (
    <div className="grid gap-8 md:grid-cols-3">
      <div className="md:col-span-2">
        <WasteDetector />
      </div>
      <div className="md:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>How it Works</CardTitle>
            <CardDescription>Get disposal recommendations in 3 easy steps.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Camera className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-semibold">1. Snap a Photo</h4>
                <p className="text-sm text-muted-foreground">Upload a clear picture of the waste item.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Lightbulb className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-semibold">2. AI Analysis</h4>
                <p className="text-sm text-muted-foreground">Our AI identifies the material type.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Recycle className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-semibold">3. Get Guidance</h4>
                <p className="text-sm text-muted-foreground">Receive responsible disposal recommendations.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
