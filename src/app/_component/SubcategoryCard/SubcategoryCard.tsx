import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { Subcategory } from './../../../types/productInterface';
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";



export function SubCategoryCard(subcategory: Subcategory) {
  return (
    <Card className="relative mx-auto w-full max-w-sm pt-0">
      <div className="absolute inset-0 z-30 " />
      <CardHeader>
        <CardAction>
          <Badge variant="secondary">{subcategory.name}</Badge>
        </CardAction>
        <CardTitle>{subcategory.name}</CardTitle>
        <CardDescription>{subcategory.slug}</CardDescription>
      </CardHeader>
      
      
      <Link href={`/subcatdetails/${subcategory._id}`} className="w-full">
        <Button className="w-full bg-green-600">View SubCategory Details</Button>
      </Link>
      
      
    </Card>
  );
}
