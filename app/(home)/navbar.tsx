import { ModeToggle } from "@/components/mode-toggle";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon } from "@/components/ui/input-group";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { UserDropdown } from "@/components/user-dropdown";
import { getServerSession } from "@/lib/get-session";
import { siteConfig } from "@/lib/utils";
import { MenuIcon, SearchIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export async function Navbar() {
  const [session] = await Promise.all([await getServerSession()]);

  const user = session?.user;

  if (!user) return null;

  return (
    <header className="bg-card flex items-center border-b px-4 py-3">
      <SidebarTrigger>
        <MenuIcon />
      </SidebarTrigger>
      <div className="mx-auto flex-1 flex max-w-6xl items-center justify-between ">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Image
            src={siteConfig.logo}
            alt="Coding in Flow logo"
            width={32}
            height={32}
            className="border-muted rounded-full border"
          />
          <span>{siteConfig.name}</span>
        </Link>
        <InputGroup className="w-full max-w-2xs">
          <Input placeholder="search document" />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
        </InputGroup>
        <div className="flex items-center gap-2">
          <ModeToggle />
          <UserDropdown user={user} />
        </div>
      </div>
    </header>
  );
}
