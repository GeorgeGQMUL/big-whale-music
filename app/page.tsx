import Image from "next/image";

import { Button, buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
} from "@/components/ui/card"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
  NavigationMenuPositioner,
} from "@/components/ui/navigation-menu"

export default function Home() {
  return (
    <main>
      <h1>Big Whale Music</h1>

      <Button>
        Listen now
      </Button>

      <Card>
        <CardHeader>WE ARE BIG WHALE</CardHeader>
        
      </Card>


    </main>
  );
}
