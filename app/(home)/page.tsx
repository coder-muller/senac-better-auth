import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="relative flex flex-col items-center justify-center h-screen gap-6">

      <div className="absolute top-4 right-4">
        <ModeToggle />
      </div>

      <div className="flex flex-col items-center justify-center ">
        <Label className="text-2xl font-bold">Projeto BetterAuth Unisenac</Label>
        <Label className="text-sm text-muted-foreground">Projeto de autenticação usando o BetterAuth e Next.js 16</Label>
      </div>
      <div className="flex items-center justify-center gap-2">
        <Link href="/login">
          <Button variant="outline">
            Login
          </Button>
        </Link>
        <Link href="/register">
          <Button className="group">
            Register
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
