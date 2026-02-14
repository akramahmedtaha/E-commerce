import { Button } from "@/components/ui/button";
import { Link } from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";


export function DropdownMenuBasic() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuItem>
            {/* <Link href={'/products'}>Pproducts</Link> */}
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span className="cursor-pointer" onClick={logout}>Logout</span>
          </DropdownMenuItem>
          
        </DropdownMenuGroup>
       
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
