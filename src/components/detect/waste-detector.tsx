"use client";

import { useState } from "react";
import Image from "next/image";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Loader2, Upload, AlertCircle, Recycle, Info } from 'lucide-react';
import { detectWasteType, DetectWasteTypeOutput } from "@/ai/flows/detect-waste-type";

export function WasteDetector() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<DetectWasteTypeOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setResult(null);
      setError(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleDetect = async () => {
    if (!file || !preview) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const output = await detectWasteType({ photoDataUri: preview });
      setResult(output);
    } catch (err) {
      setError("Failed to analyze the image. Please try again with a clearer picture.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setPreview(null);
    setResult(null);
    setError(null);
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Smart Waste Detection</CardTitle>
        <CardDescription>Upload a photo of your waste to get instant disposal guidance.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {!preview && (
          <div className="flex items-center justify-center w-full">
              <Label htmlFor="picture" className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-secondary hover:bg-muted">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <Upload className="w-10 h-10 mb-3 text-muted-foreground" />
                      <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                      <p className="text-xs text-muted-foreground">PNG, JPG, or WEBP (MAX. 5MB)</p>
                  </div>
                  <Input id="picture" type="file" className="hidden" accept="image/png, image/jpeg, image/webp" onChange={handleFileChange} />
              </Label>
          </div> 
        )}

        {preview && (
          <div className="space-y-4">
            <div className="relative w-full h-64 rounded-lg overflow-hidden border">
              <Image src={preview} alt="Waste preview" layout="fill" objectFit="contain" />
            </div>
            
            {!result && !loading && (
              <div className="flex gap-2">
                <Button onClick={handleDetect} className="w-full" disabled={loading}>
                  <Recycle className="mr-2 h-4 w-4" />
                  Detect Material
                </Button>
                <Button onClick={handleReset} variant="outline" className="w-full">
                  Choose another image
                </Button>
              </div>
            )}
          </div>
        )}

        {loading && (
          <div className="flex items-center justify-center h-24">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="ml-4 text-muted-foreground">Analyzing image...</p>
          </div>
        )}

        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {result && (
          <Card className="bg-secondary">
            <CardHeader>
                <CardTitle>Analysis Complete</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold flex items-center gap-2 mb-2">
                  <Recycle className="h-5 w-5 text-primary" />
                  Detected Materials
                </h4>
                <div className="flex flex-wrap gap-2">
                  {result.materialTypes.map((material, index) => (
                    <Badge key={index} variant="default">{material}</Badge>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-semibold flex items-center gap-2 mb-2">
                  <Info className="h-5 w-5 text-primary" />
                  Disposal Recommendations
                </h4>
                <p className="text-sm text-muted-foreground">{result.disposalRecommendations}</p>
              </div>
            </CardContent>
            <CardFooter>
                <Button onClick={handleReset} variant="outline" className="w-full">Analyze Another Item</Button>
            </CardFooter>
          </Card>
        )}
      </CardContent>
    </Card>
  );
}
