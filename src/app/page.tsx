import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { School } from 'lucide-react';

const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" {...props}>
    <title>Google</title>
    <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.85 3.18-1.73 4.1-1.02 1.02-2.62 1.9-4.73 1.9-5.77 0-10.4-4.53-10.4-10.1s4.63-10.1 10.4-10.1c3.36 0 5.39 1.43 6.6 2.58l-2.5 2.5c-.8-.7-1.9-1.18-3.9-1.18-3.5 0-6.33 2.73-6.33 6.1s2.83 6.1 6.33 6.1c2.35 0 3.73-1.05 4-1.9h-4v-3.28z" />
  </svg>
);

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="flex flex-col items-center justify-center space-y-6">
        <Card className="w-full max-w-sm border-0 bg-transparent sm:border sm:bg-card sm:shadow-2xl">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <School className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="font-headline text-3xl">MyScholars SMP</CardTitle>
            <CardDescription>Welcome! Please sign in to continue.</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/dashboard" className="w-full">
              <Button variant="outline" className="w-full">
                <GoogleIcon className="mr-2 h-5 w-5" />
                Sign in with Google
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
