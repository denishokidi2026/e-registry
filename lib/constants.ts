import {
  FileTextIcon,
  FolderIcon,
  HouseIcon,
  InboxIcon,
  LucideIcon,
  MailMinusIcon,
  MailPlusIcon,
  Users2Icon,
  UsersIcon,
} from "lucide-react";
import { Role } from "./generated/prisma/enums";
import { useSession } from "./session-provider";

export const MOBILE_MAX_ITEMS = 10;
export const MAX_ATTACHMENTS = 5;
export const ANONYMOUS_BUYER_ID = "anonymous";
export const SUPER_ADMIN_USER = "super-admin";
export const DEFAULT_PASSWORD = "defaultPassword123!";
export type NavLink = { title: string; href: string; description: string };
export type NavLinkGroup = {
  title: string;
  href: string;
  showOnMediumScreen: boolean;
  description: string;
  children: NavLink[];
  icon?: LucideIcon;
};

export const userManagementNavLinkGroup: NavLinkGroup = {
  title: "Users & Mg't",
  href: "/users",
  description: "View all",
  icon: Users2Icon,
  children: [
    {
      title: "All users and managers",
      href: "/users",
      description: "",
    },
  ],
  showOnMediumScreen: true,
};
export const homeNavLinkGroup: NavLinkGroup = {
  title: "Home",
  href: "/",
  description: "View all",
  icon: HouseIcon,
  children: [],
  showOnMediumScreen: true,
};
export const locationCabinetNavLinkGroup: NavLinkGroup = {
  title: "Location/ Cabinet",
  href: "/location-cabinets",
  description: "View all",
  icon: InboxIcon,
  showOnMediumScreen: true,
  children: [
    {
      title: "All Locations/ Cabinets",
      href: "/location-cabinets",
      description: "",
    },
  ],
};
export const documentFilesNavLinkGroup: NavLinkGroup = {
  title: "Files",
  href: "/document-files",
  description: "View all",
  icon: FolderIcon,
  showOnMediumScreen: true,
  children: [
    {
      title: "All Document Files",
      href: "/document-files",
      description: "",
    },
  ],
};
export const documentsNavLinkGroup: NavLinkGroup = {
  title: "Documents",
  href: "/documents",
  description: "View all",
  icon: FileTextIcon,
  showOnMediumScreen: true,
  children: [
    {
      title: "All Documents",
      href: "/documents",
      description: "",
    },
  ],
};
export const incomingMailsNavLinkGroup: NavLinkGroup = {
  title: "Incoming mails",
  href: "/incoming-mails",
  description: "View all",
  icon: MailPlusIcon,
  children: [
    {
      title: "All Incoming mails",
      href: "/incoming-mails",
      description: "",
    },
    {
      title: "Dispatched",
      href: "/incoming-mails/dispatched",
      description: "",
    },
    {
      title: "Pending dispatch",
      href: "/incoming-mails/pending-dispatch",
      description: "",
    },
  ],
  showOnMediumScreen: true,
};
export const outgoingMailsNavLinkGroup: NavLinkGroup = {
  title: "Outgoing mails",
  href: "/outgoing-mails",
  description: "View all",
  icon: MailMinusIcon,
  children: [
    {
      title: "All Outgoing mails",
      href: "/outgoing-mails",
      description: "",
    },
    {
      title: "Dispatched",
      href: "/outgoing-mails/dispatched",
      description: "",
    },
    {
      title: "Pending dispatch",
      href: "/outgoing-mails/pending-dispatch",
      description: "",
    },
  ],
  showOnMediumScreen: true,
};

export const usersNavLinkGroup: NavLinkGroup = {
  title: "Users",
  href: "/users",
  description: "View all",
  icon: UsersIcon,
  children: [
    {
      title: "All Users",
      href: "/users",
      description: "",
    },
  ],
  showOnMediumScreen: true,
};

export const useRoleBasedNavLinks = (): NavLinkGroup[] | null => {
  const { user } = useSession();
  if (!user) throw Error("Please login to proceed");
  switch (user.role as Role) {
    case "SUPER_USER":
      return [
        homeNavLinkGroup,
        locationCabinetNavLinkGroup,
        documentFilesNavLinkGroup,
        documentsNavLinkGroup,
        incomingMailsNavLinkGroup,
        outgoingMailsNavLinkGroup,
        userManagementNavLinkGroup,
      ];
    case "ADMIN":
      return [
        homeNavLinkGroup,
        locationCabinetNavLinkGroup,
        documentFilesNavLinkGroup,
        documentsNavLinkGroup,
        incomingMailsNavLinkGroup,
        outgoingMailsNavLinkGroup,
        userManagementNavLinkGroup,
      ];
    default:
      return [
        homeNavLinkGroup,
        locationCabinetNavLinkGroup,
        documentFilesNavLinkGroup,
        documentsNavLinkGroup,
        incomingMailsNavLinkGroup,
        outgoingMailsNavLinkGroup,
      ];
  }
};
