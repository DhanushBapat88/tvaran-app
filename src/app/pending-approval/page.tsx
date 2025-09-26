

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock } from "lucide-react";
import Link from "next/link";
import { AppLogo } from "@/components/app-logo";

export default function PendingApprovalPage() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
             <div className="mb-8 flex flex-col items-center text-center">
                <AppLogo className="h-16 w-16 mb-4 text-primary" />
                <h1 className="text-4xl font-bold font-headline text-primary">Tvaran</h1>
             </div>
            <Card className="w-full max-w-md text-center">
                <CardHeader>
                    <div className="mx-auto bg-muted rounded-full p-3 w-fit">
                        <Clock className="h-10 w-10 text-muted-foreground" />
                    </div>
                    <CardTitle className="mt-4">Application Under Review</CardTitle>
                    <CardDescription>
                        This typically takes 2-3 business days. We will notify you via email once your account has been approved.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Button variant="outline" asChild>
                        <Link href="/">Back to Login</Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
    )
}
