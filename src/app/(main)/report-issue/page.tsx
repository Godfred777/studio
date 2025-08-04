import { ReportIssueForm } from "@/components/issues/report-issue-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye, Flag, Users } from 'lucide-react';

export default function ReportIssuePage() {
  return (
    <div className="grid gap-8 md:grid-cols-3">
      <div className="md:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Report an Environmental Issue</CardTitle>
            <CardDescription>Help us by reporting problems like illegal dumping, pollution, or overflowing bins. Your report helps keep our community clean.</CardDescription>
          </CardHeader>
          <CardContent>
            <ReportIssueForm />
          </CardContent>
        </Card>
      </div>
      <div className="md:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Why Report?</CardTitle>
            <CardDescription>Your reports make a real difference.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Eye className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-semibold">Increase Visibility</h4>
                <p className="text-sm text-muted-foreground">Bring attention to problems that might go unnoticed.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Flag className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-semibold">Drive Action</h4>
                <p className="text-sm text-muted-foreground">Reports are sent to local authorities to get issues resolved.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-semibold">Build Community</h4>
                <p className="text-sm text-muted-foreground">Work together with your neighbors for a cleaner environment.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
