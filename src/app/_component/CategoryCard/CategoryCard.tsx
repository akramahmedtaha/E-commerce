import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CategoryItem } from "./../../../types/categoryInterface";
import Link from "next/link";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";


export function CategoryCard({ category: CategoryItem }) {
  return (
    <Card className="relative mx-auto w-full max-w-sm pt-0">
      <div className="absolute inset-0 z-30 aspect-video" />
      <Image
        src={CategoryItem.image}
        alt={CategoryItem.name}
        className="relative z-20 aspect-video w-full"
        width={300}
        height={200} 
      />
      <CardHeader>
        <CardAction>
          <Badge variant="secondary">{CategoryItem.name}</Badge>
        </CardAction>
        <CardTitle>{CategoryItem.name}</CardTitle>
        <CardDescription>{CategoryItem.slug}</CardDescription>
      </CardHeader>
      
      
      <Link href={`/categorydetails/${CategoryItem._id}`} className="w-full">
        <Button className="w-full bg-green-600">View Category Details</Button>
      </Link>
      
      
    </Card>
  );
}
