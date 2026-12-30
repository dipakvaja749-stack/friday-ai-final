
// import * as React from "react";
// import { Sparkles, Plus } from "lucide-react";
// import {
//   Sidebar,
//   SidebarContent,
//   SidebarFooter,
//   SidebarHeader,
//   SidebarMenu,
//   SidebarMenuItem,
//   SidebarMenuButton,
//   SidebarRail,
// } from "@/components/ui/sidebar";

// import { NavUser } from "@/components/nav-user";
// import { ChatList } from "@/modules/chat/components/chat-list";
// import { getChatsAction } from "@/modules/chat/actions/get-chats.action";
// import NewChatButton from "@/modules/chat/components/new-chat-button";
// import { auth } from "@/auth";

// export async function AppSidebar(
//   props: React.ComponentProps<typeof Sidebar>
// ) {
//   const session = await auth();
//   const chats = await getChatsAction();

//   const user = {
//     name: session?.user?.name ?? "Guest",
//     email: session?.user?.email ?? "guest@example.com",
//     avatar: session?.user?.image ?? "/avatars/user.jpg",
//   };

//   return (
//     <Sidebar
//       collapsible="icon"
//       {...props}
//       className="border-r border-zinc-800 bg-zinc-950"
//     >
//       {/* Header */}
//       <SidebarHeader className="p-3 sm:p-4">
//         <SidebarMenu>
//           <SidebarMenuItem>
//             <div className="flex items-center gap-2.5 px-1 py-1 sm:gap-3 sm:px-1.5">
//               <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl bg-[#00A88F] text-white shadow-lg shadow-[#00A88F]/20 sm:h-9 sm:w-9">
//                 <Sparkles className="h-4 w-4 fill-white sm:h-5 sm:w-5" />
//               </div>

//               <span className="truncate font-serif text-lg font-semibold text-white group-data-[collapsible=icon]:hidden sm:text-xl">
//                 Friday
//               </span>
//             </div>
//           </SidebarMenuItem>
//         </SidebarMenu>
//       </SidebarHeader>

//       {/* Content */}
//       <SidebarContent className="gap-3 px-2 sm:gap-4">
//         {/* Expanded: full New Chat button. Collapsed: icon-only button. */}
//         <SidebarMenu>
//           <SidebarMenuItem className="group-data-[collapsible=icon]:hidden">
//             <NewChatButton />
//           </SidebarMenuItem>
//           <SidebarMenuItem className="hidden group-data-[collapsible=icon]:block">
//             <SidebarMenuButton tooltip="New Chat" className="justify-center">
//               <Plus className="h-4 w-4" />
//             </SidebarMenuButton>
//           </SidebarMenuItem>
//         </SidebarMenu>

//         {/* Chat list only makes sense expanded; hide entirely when collapsed to icons */}
//         <div className="flex min-w-0 flex-col gap-1 group-data-[collapsible=icon]:hidden">
//           <div className="px-3 py-1 text-xs font-semibold tracking-wider text-zinc-500">
//             Recent Chats
//           </div>

//           <ChatList chats={chats} />
//         </div>
//       </SidebarContent>

//       {/* Footer */}
//       <SidebarFooter className="border-t border-zinc-900 p-2">
//         <NavUser user={user} />
//       </SidebarFooter>

//       <SidebarRail />
//     </Sidebar>
//   );
// }
import * as React from "react";
import { Sparkles, Plus } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarRail,
} from "@/components/ui/sidebar";

import { NavUser } from "@/components/nav-user";
import { TeamSwitcher } from "@/components/team-switcher";
import { ChatList } from "@/modules/chat/components/chat-list";
import { getChatsAction } from "@/modules/chat/actions/get-chats.action";
import NewChatButton from "@/modules/chat/components/new-chat-button";
import { auth } from "@/auth";

export async function AppSidebar(
  props: React.ComponentProps<typeof Sidebar>
) {
  const session = await auth();
  const chats = await getChatsAction();

  const user = {
    name: session?.user?.name ?? "Guest",
    email: session?.user?.email ?? "guest@example.com",
    avatar: session?.user?.image ?? "/avatars/user.jpg",
  };

  const teams = [
    {
      name: "Friday",
      logo: <Sparkles className="size-4 fill-white" />,
      plan: "AI Chat",
    },
  ];

  return (
    <Sidebar
      collapsible="icon"
      {...props}
      className="border-r border-zinc-800 bg-zinc-950"
    >
      {/* Header */}
      <SidebarHeader className="p-2">
        <TeamSwitcher teams={teams} />
      </SidebarHeader>

      {/* Content */}
      <SidebarContent className="gap-3 px-2 sm:gap-4">
        {/* Expanded: full New Chat button. Collapsed: icon-only button. */}
        <SidebarMenu>
          <SidebarMenuItem className="group-data-[collapsible=icon]:hidden">
            <NewChatButton />
          </SidebarMenuItem>
          <SidebarMenuItem className="hidden group-data-[collapsible=icon]:block">
            <SidebarMenuButton tooltip="New Chat" className="justify-center">
              <Plus className="h-4 w-4" />
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>

        {/* Chat list only makes sense expanded; hide entirely when collapsed to icons */}
        <div className="flex min-w-0 flex-col gap-1 group-data-[collapsible=icon]:hidden">
          <div className="px-3 py-1 text-xs font-semibold tracking-wider text-zinc-500">
            Recent Chats
          </div>

          <ChatList chats={chats} />
        </div>
      </SidebarContent>

      {/* Footer */}
      <SidebarFooter className="border-t border-zinc-900 p-2">
        <NavUser user={user} />
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}