import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BrandItem } from './../../../types/brandInterface';
import Link from "next/link";
import {

  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";




export function BrandCard({ brand: BrandItem }) {
  return (
    <Card className="relative mx-auto w-full max-w-sm pt-0">
      <div className="absolute inset-0 z-30 aspect-video bg-black/35" />
      <img
        src={BrandItem.image}
        alt={BrandItem.name}
        className="relative z-20 aspect-video w-full"
      />
      <CardHeader>
        <CardAction>
          <Badge variant="secondary">{BrandItem.name}</Badge>
        </CardAction>
        <CardTitle>{BrandItem.name}</CardTitle>
        <CardDescription>{BrandItem.slug}</CardDescription>
      </CardHeader>



      <Link href={`/branddetails/${BrandItem._id}`} className="w-full">
              <Button className="w-full bg-green-600">View Brand Details</Button>
            </Link>
      
    </Card>
  );
}
