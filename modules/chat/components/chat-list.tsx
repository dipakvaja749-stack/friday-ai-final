

// // "use client";

// // import { useMemo, useState } from "react";
// // import { Search } from "lucide-react";
// // import { usePathname, useRouter } from "next/navigation";
// // import { toast } from "sonner";

// // import { useSidebar } from "@/components/ui/sidebar";
// // import type { Chat } from "@/types";
// // import { ChatItem } from "./chat-item";
// // import { deleteChatAction } from "../actions/delete-chat.action";
// // import { renameChatAction } from "../actions/rename-chat.action";

// // interface ChatListProps {
// //   chats?: Chat[];
// // }

// // export function ChatList({ chats = [] }: ChatListProps) {
// //   const router = useRouter();
// //   const pathname = usePathname();
// //   const { setOpenMobile } = useSidebar();
// //   const [search, setSearch] = useState("");

// //   const filteredChats = useMemo(() => {
// //     const query = search.trim().toLowerCase();
// //     return chats.filter((chat) => chat.title.toLowerCase().includes(query));
// //   }, [chats, search]);

// //   function handleSelect(id: string) {
// //     setOpenMobile(false); // mobile par chat select karta sidebar bandh
// //     router.push(`/dashboard/chat/${id}`);
// //   }

// //   async function handleDelete(id: string) {
// //     try {
// //       await deleteChatAction(id);
// //       toast.success("Chat deleted successfully");
// //       // khulli chat delete thay to dashboard par jao
// //       if (pathname === `/dashboard/chat/${id}`) router.push("/dashboard");
// //       router.refresh();
// //     } catch {
// //       toast.error("Failed to delete chat");
// //     }
// //   }

// //   async function handleRename(id: string, title: string) {
// //     try {
// //       await renameChatAction(id, title);
// //       toast.success("Chat renamed successfully");
// //       router.refresh();
// //     } catch {
// //       toast.error("Failed to rename chat");
// //     }
// //   }

// //   if (chats.length === 0) {
// //     return (
// //       <div className="px-3 py-8 text-center">
// //         <p className="text-[13px] text-muted-foreground">No chats found</p>
// //         <p className="mt-1 text-xs text-muted-foreground/70">
// //           Start a new conversation
// //         </p>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="flex min-w-0 flex-col gap-3 px-1">
// //       <div className="relative">
// //         <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
// //         {/* text-base: iPhone par input tap karta zoom na thay */}
// //         <input
// //           type="search"
// //           aria-label="Search chats"
// //           placeholder="Search chats..."
// //           value={search}
// //           onChange={(e) => setSearch(e.target.value)}
// //           className="h-10 w-full rounded-lg border border-zinc-800 bg-zinc-900 pl-10 pr-3 text-base text-white placeholder:text-zinc-500 focus:border-emerald-500 focus:outline-none md:text-sm"
// //         />
// //       </div>

// //       {filteredChats.length === 0 ? (
// //         <p className="break-words py-8 text-center text-sm text-zinc-500">
// //           No chats found for <span className="text-white">{search}</span>
// //         </p>
// //       ) : (
// //         <div className="flex min-w-0 flex-col gap-0.5">
// //           {filteredChats.map((chat) => (
// //             <ChatItem
// //               key={chat.id}
// //               chat={chat}
// //               active={pathname === `/dashboard/chat/${chat.id}`}
// //               onSelect={handleSelect}
// //               onRename={handleRename}
// //               onDelete={handleDelete}
// //             />
// //           ))}
// //         </div>
// //       )}
// //     </div>
// //   );
// // }


// "use client";

// import { startTransition, useOptimistic, useState } from "react";
// import { Search } from "lucide-react";
// import { usePathname, useRouter } from "next/navigation";
// import { toast } from "sonner";

// import { useSidebar } from "@/components/ui/sidebar";
// import type { Chat } from "@/types";
// import { ChatItem } from "./chat-item";
// import { deleteChatAction } from "../actions/delete-chat.action";
// import { renameChatAction } from "../actions/rename-chat.action";

// interface ChatListProps {
//   chats?: Chat[];
// }

// type Change = { id: string; title?: string }; // no title means delete

// export function ChatList({ chats = [] }: ChatListProps) {
//   const router = useRouter();
//   const pathname = usePathname();
//   const { setOpenMobile } = useSidebar();
//   const [search, setSearch] = useState("");

//   // Shows the change at once; rolls back by itself if the server call fails
//   const [list, applyChange] = useOptimistic(chats, (current, { id, title }: Change) =>
//     title === undefined
//       ? current.filter((chat) => chat.id !== id)
//       : current.map((chat) => (chat.id === id ? { ...chat, title } : chat))
//   );

//   const query = search.trim().toLowerCase();
//   const filteredChats = list.filter((chat) => chat.title.toLowerCase().includes(query));

//   function handleSelect(id: string) {
//     setOpenMobile(false);
//     router.push(`/dashboard/chat/${id}`);
//   }

//   function handleDelete(id: string) {
//     startTransition(async () => {
//       applyChange({ id });
//       try {
//         await deleteChatAction(id);
//         toast.success("Chat deleted successfully");
//         if (pathname === `/dashboard/chat/${id}`) router.push("/dashboard");
//         router.refresh();
//       } catch {
//         toast.error("Failed to delete chat");
//       }
//     });
//   }

//   function handleRename(id: string, title: string) {
//     startTransition(async () => {
//       applyChange({ id, title });
//       try {
//         await renameChatAction(id, title);
//         toast.success("Chat renamed successfully");
//         router.refresh();
//       } catch {
//         toast.error("Failed to rename chat");
//       }
//     });
//   }

//   if (list.length === 0) {
//     return (
//       <div className="px-3 py-8 text-center">
//         <p className="text-[13px] text-muted-foreground">No chats found</p>
//         <p className="mt-1 text-xs text-muted-foreground/70">Start a new conversation</p>
//       </div>
//     );
//   }

//   return (
//     <div className="flex min-w-0 flex-col gap-3 px-1">
//       <div className="relative">
//         <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
//         <input
//           type="search"
//           aria-label="Search chats"
//           placeholder="Search chats..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           className="h-10 w-full rounded-lg border border-zinc-800 bg-zinc-900 pl-10 pr-3 text-base text-white placeholder:text-zinc-500 focus:border-emerald-500 focus:outline-none md:text-sm"
//         />
//       </div>

//       {filteredChats.length === 0 ? (
//         <p className="break-words py-8 text-center text-sm text-zinc-500">
//           No chats found for <span className="text-white">{search}</span>
//         </p>
//       ) : (
//         <div className="flex min-w-0 flex-col gap-0.5">
//           {filteredChats.map((chat) => (
//             <ChatItem
//               key={chat.id}
//               chat={chat}
//               active={pathname === `/dashboard/chat/${chat.id}`}
//               onSelect={handleSelect}
//               onRename={handleRename}
//               onDelete={handleDelete}
//             />
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }
"use client";

import { startTransition, useOptimistic, useState } from "react";
import { Search } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";

import { useSidebar } from "@/components/ui/sidebar";
import type { Chat } from "@/types";
import { ChatItem } from "./chat-item";
import { deleteChatAction } from "../actions/delete-chat.action";
import { renameChatAction } from "../actions/rename-chat.action";

interface ChatListProps {
  chats?: Pick<Chat, "id" | "title">[];
}

type Change = { id: string; title?: string }; // no title means delete

export function ChatList({ chats = [] }: ChatListProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();
  const [search, setSearch] = useState("");

  // Shows the change at once; rolls back by itself if the server call fails
  const [list, applyChange] = useOptimistic(chats, (current, { id, title }: Change) =>
    title === undefined
      ? current.filter((chat) => chat.id !== id)
      : current.map((chat) => (chat.id === id ? { ...chat, title } : chat))
  );

  const query = search.trim().toLowerCase();
  const filteredChats = list.filter((chat) => chat.title.toLowerCase().includes(query));

  function handleSelect(id: string) {
    setOpenMobile(false);
    router.push(`/dashboard/chat/${id}`);
  }

  function handleDelete(id: string) {
    startTransition(async () => {
      applyChange({ id });
      try {
        await deleteChatAction(id);
        toast.success("Chat deleted successfully");
        if (pathname === `/dashboard/chat/${id}`) router.push("/dashboard");
        router.refresh();
      } catch {
        toast.error("Failed to delete chat");
      }
    });
  }

  function handleRename(id: string, title: string) {
    startTransition(async () => {
      applyChange({ id, title });
      try {
        await renameChatAction(id, title);
        toast.success("Chat renamed successfully");
        router.refresh();
      } catch {
        toast.error("Failed to rename chat");
      }
    });
  }

  if (list.length === 0) {
    return (
      <div className="px-3 py-8 text-center">
        <p className="text-[13px] text-muted-foreground">No chats found</p>
        <p className="mt-1 text-xs text-muted-foreground/70">Start a new conversation</p>
      </div>
    );
  }

  return (
    <div className="flex min-w-0 flex-col gap-3 px-1">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
        <input
          type="search"
          aria-label="Search chats"
          placeholder="Search chats..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-10 w-full rounded-lg border border-zinc-800 bg-zinc-900 pl-10 pr-3 text-base text-white placeholder:text-zinc-500 focus:border-emerald-500 focus:outline-none md:text-sm"
        />
      </div>

      {filteredChats.length === 0 ? (
        <p className="break-words py-8 text-center text-sm text-zinc-500">
          No chats found for <span className="text-white">{search}</span>
        </p>
      ) : (
        <div className="flex min-w-0 flex-col gap-0.5">
          {filteredChats.map((chat) => (
            <ChatItem
              key={chat.id}
              chat={chat}
              active={pathname === `/dashboard/chat/${chat.id}`}
              onSelect={handleSelect}
              onRename={handleRename}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}