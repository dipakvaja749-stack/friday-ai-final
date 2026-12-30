

// // // "use client";

// // // import { useState } from "react";
// // // import {
// // //   MoreHorizontal,
// // //   Pencil,
// // //   Trash2,
// // //   Check,
// // //   X as XIcon,
// // // } from "lucide-react";
// // // import { cn } from "@/lib/utils";
// // // import type { Chat } from "@/types";
// // // import {
// // //   DropdownMenu,
// // //   DropdownMenuTrigger,
// // //   DropdownMenuContent,
// // //   DropdownMenuItem,
// // //   DropdownMenuSeparator,
// // // } from "@/components/ui/dropdown-menu";
// // // import Link from "next/link";

// // // interface ChatItemProps {
// // //   chat: Chat;
// // //   active?: boolean;
// // //   onSelect: (id: string) => void;
// // //   onRename: (id: string, title: string) => void;
// // //   onDelete: (id: string) => void;
// // // }

// // // export function ChatItem({
// // //   chat,
// // //   active,
// // //   onSelect,
// // //   onRename,
// // //   onDelete,
// // // }: ChatItemProps) {
// // //   const [isRenaming, setIsRenaming] = useState(false);
// // //   const [draftTitle, setDraftTitle] = useState(chat.title);
// // //   const [menuOpen, setMenuOpen] = useState(false);

// // //   function commitRename() {
// // //     const trimmed = draftTitle.trim();

// // //     if (trimmed) {
// // //       onRename(chat.id, trimmed);
// // //     }

// // //     setIsRenaming(false);
// // //   }

// // //   if (isRenaming) {
// // //     return (
// // //       <div className="flex items-center gap-1.5 rounded-xl border border-primary/40 bg-white/[0.04] px-2.5 py-1.5">
// // //         <input
// // //           autoFocus
// // //           value={draftTitle}
// // //           onChange={(e) => setDraftTitle(e.target.value)}
// // //           onKeyDown={(e) => {
// // //             if (e.key === "Enter") commitRename();
// // //             if (e.key === "Escape") setIsRenaming(false);
// // //           }}
// // //           className="flex-1 bg-transparent text-[13px] text-foreground outline-none"
// // //         />

// // //         <button
// // //           onClick={commitRename}
// // //           className="text-primary hover:text-primary-hover"
// // //           aria-label="Save rename"
// // //         >
// // //           <Check className="h-3.5 w-3.5" />
// // //         </button>

// // //         <button
// // //           onClick={() => setIsRenaming(false)}
// // //           className="text-muted-foreground hover:text-foreground"
// // //           aria-label="Cancel rename"
// // //         >
// // //           <XIcon className="h-3.5 w-3.5" />
// // //         </button>
// // //       </div>
// // //     );
// // //   }

// // //   return (
// // //     <Link
// // //       href={`/dashboard/chat/${chat.id}`}
// // //       className={cn(
// // //         "group relative flex items-center gap-2 rounded-xl px-2.5 py-2 cursor-pointer transition-colors duration-150",
// // //         active
// // //           ? "bg-primary/10 text-foreground"
// // //           : "text-foreground/80 hover:bg-white/[0.05]",
// // //       )}
// // //     >
// // //       {active && (
// // //         <span className="absolute left-0 top-1/2 h-4 w-[3px] -translate-y-1/2 rounded-full bg-primary" />
// // //       )}

// // //       <span className="flex-1 truncate text-[13px] leading-none">
// // //         {chat.title}
// // //       </span>

// // //       <DropdownMenu open={menuOpen} onOpenChange={setMenuOpen}>
// // //         <DropdownMenuTrigger asChild>
// // //           <button
// // //             onClick={(e) => e.stopPropagation()}
// // //             className={cn(
// // //               "shrink-0 rounded-lg p-1 text-muted-foreground transition-opacity hover:bg-white/10 hover:text-foreground",
// // //               menuOpen
// // //                 ? "opacity-100"
// // //                 : "opacity-0 group-hover:opacity-100",
// // //             )}
// // //             aria-label="Chat options"
// // //           >
// // //             <MoreHorizontal className="h-3.5 w-3.5" />
// // //           </button>
// // //         </DropdownMenuTrigger>

// // //         <DropdownMenuContent
// // //           align="end"
// // //           onClick={(e) => e.stopPropagation()}
// // //         >
// // //           <DropdownMenuItem
// // //             onSelect={() => setIsRenaming(true)}
// // //           >
// // //             <Pencil className="h-3.5 w-3.5" />
// // //             Rename
// // //           </DropdownMenuItem>

// // //           <DropdownMenuSeparator />

// // //           <DropdownMenuItem
// // //             className="text-red-500 focus:text-red-500"
// // //             onSelect={() => onDelete(chat.id)}
// // //           >
// // //             <Trash2 className="h-3.5 w-3.5" />
// // //             Delete
// // //           </DropdownMenuItem>
// // //         </DropdownMenuContent>
// // //       </DropdownMenu>
// // //     </Link>
// // //   );
// // // }

// // "use client";

// // import { useRef, useState } from "react";
// // import { MoreHorizontal, Pencil, Trash2 } from "lucide-react";
// // import Link from "next/link";

// // import { cn } from "@/lib/utils";
// // import type { Chat } from "@/types";
// // import { useSidebar } from "@/components/ui/sidebar";
// // import {
// //   DropdownMenu,
// //   DropdownMenuTrigger,
// //   DropdownMenuContent,
// //   DropdownMenuItem,
// //   DropdownMenuSeparator,
// // } from "@/components/ui/dropdown-menu";
// // import {
// //   AlertDialog,
// //   AlertDialogAction,
// //   AlertDialogCancel,
// //   AlertDialogContent,
// //   AlertDialogDescription,
// //   AlertDialogFooter,
// //   AlertDialogHeader,
// //   AlertDialogTitle,
// // } from "@/components/ui/alert-dialog";

// // interface ChatItemProps {
// //   chat: Chat;
// //   active?: boolean;
// //   onSelect: (id: string) => void;
// //   onRename: (id: string, title: string) => void;
// //   onDelete: (id: string) => void;
// // }

// // export function ChatItem({ chat, active, onRename, onDelete }: ChatItemProps) {
// //   const { setOpenMobile } = useSidebar();
// //   const [isRenaming, setIsRenaming] = useState(false);
// //   const [draftTitle, setDraftTitle] = useState(chat.title);
// //   const [deleteOpen, setDeleteOpen] = useState(false);
// //   const cancelRename = useRef(false);

// //   function startRename() {
// //     cancelRename.current = false;
// //     setDraftTitle(chat.title);
// //     setIsRenaming(true);
// //   }

// //   function commitRename() {
// //     const trimmed = draftTitle.trim();
// //     if (!cancelRename.current && trimmed && trimmed !== chat.title) {
// //       onRename(chat.id, trimmed);
// //     }
// //     setIsRenaming(false);
// //   }

// //   return (
// //     <div
// //       className={cn(
// //         "group relative flex items-center rounded-xl pr-1 transition-colors",
// //         active ? "bg-primary/10 text-foreground" : "text-foreground/80 hover:bg-white/[0.05]",
// //       )}
// //     >
// //       {active && (
// //         <span className="absolute left-0 top-1/2 h-4 w-[3px] -translate-y-1/2 rounded-full bg-primary" />
// //       )}

// //       {isRenaming ? (
// //         <input
// //           autoFocus
// //           aria-label="Chat title"
// //           value={draftTitle}
// //           onChange={(e) => setDraftTitle(e.target.value)}
// //           onFocus={(e) => e.target.select()}
// //           onBlur={commitRename}
// //           onKeyDown={(e) => {
// //             if (e.key === "Escape") cancelRename.current = true;
// //             if (e.key === "Enter" || e.key === "Escape") e.currentTarget.blur();
// //           }}
// //           className="min-w-0 flex-1 border-0 bg-transparent px-2.5 py-2.5 text-base !outline-none !ring-0 md:py-2 md:text-[13px]"
// //         />
// //       ) : (
// //         <Link
// //           href={`/dashboard/chat/${chat.id}`}
// //           onClick={() => setOpenMobile(false)}
// //           className="min-w-0 flex-1 truncate px-2.5 py-2.5 text-sm md:py-2 md:text-[13px]"
// //         >
// //           {chat.title}
// //         </Link>
// //       )}

// //       <DropdownMenu modal={false}>
// //         <DropdownMenuTrigger asChild>
// //           <button
// //             className={cn(
// //               "shrink-0 rounded-lg p-2 text-muted-foreground hover:bg-white/10 hover:text-foreground focus-visible:opacity-100 data-[state=open]:opacity-100 md:p-1 md:opacity-0 md:group-hover:opacity-100",
// //               isRenaming && "hidden",
// //             )}
// //             aria-label="Chat options"
// //           >
// //             <MoreHorizontal className="h-4 w-4" />
// //           </button>
// //         </DropdownMenuTrigger>

// //         {/* menu bandh thay tyare input mathi focus na jay */}
// //         <DropdownMenuContent align="end" onCloseAutoFocus={(e) => e.preventDefault()}>
// //           <DropdownMenuItem onSelect={startRename}>
// //             <Pencil className="h-3.5 w-3.5" />
// //             Rename
// //           </DropdownMenuItem>
// //           <DropdownMenuSeparator />
// //           <DropdownMenuItem
// //             className="text-red-500 focus:text-red-500"
// //             onSelect={() => setDeleteOpen(true)}
// //           >
// //             <Trash2 className="h-3.5 w-3.5" />
// //             Delete
// //           </DropdownMenuItem>
// //         </DropdownMenuContent>
// //       </DropdownMenu>

// //       <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
// //         <AlertDialogContent>
// //           <AlertDialogHeader>
// //             <AlertDialogTitle>Delete chat?</AlertDialogTitle>
// //             <AlertDialogDescription className="break-words">
// //               “{chat.title}” will be permanently deleted.
// //             </AlertDialogDescription>
// //           </AlertDialogHeader>
// //           <AlertDialogFooter>
// //             <AlertDialogCancel>Cancel</AlertDialogCancel>
// //             <AlertDialogAction
// //               className="bg-red-600 text-white hover:bg-red-700"
// //               onClick={() => onDelete(chat.id)}
// //             >
// //               Delete
// //             </AlertDialogAction>
// //           </AlertDialogFooter>
// //         </AlertDialogContent>
// //       </AlertDialog>
// //     </div>
// //   );
// // }

// "use client";

// import { useRef, useState } from "react";
// import { Check, MoreHorizontal, Pencil, Trash2, X } from "lucide-react";
// import Link from "next/link";

// import { cn } from "@/lib/utils";
// import type { Chat } from "@/types";
// import { useSidebar } from "@/components/ui/sidebar";
// import {
//   DropdownMenu,
//   DropdownMenuTrigger,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuSeparator,
// } from "@/components/ui/dropdown-menu";
// import {
//   AlertDialog,
//   AlertDialogAction,
//   AlertDialogCancel,
//   AlertDialogContent,
//   AlertDialogDescription,
//   AlertDialogFooter,
//   AlertDialogHeader,
//   AlertDialogTitle,
// } from "@/components/ui/alert-dialog";

// interface ChatItemProps {
//   chat: Chat;
//   active?: boolean;
//   onSelect: (id: string) => void;
//   onRename: (id: string, title: string) => void;
//   onDelete: (id: string) => void;
// }

// export function ChatItem({ chat, active, onRename, onDelete }: ChatItemProps) {
//   const { setOpenMobile } = useSidebar();
//   const [isRenaming, setIsRenaming] = useState(false);
//   const [draftTitle, setDraftTitle] = useState(chat.title);
//   const [deleteOpen, setDeleteOpen] = useState(false);
//   const cancelRename = useRef(false);
//   const renameRequested = useRef(false);

//   function startRename() {
//     cancelRename.current = false;
//     setDraftTitle(chat.title);
//     setIsRenaming(true);
//   }

//   function commitRename() {
//     const trimmed = draftTitle.trim();
//     if (!cancelRename.current && trimmed && trimmed !== chat.title) {
//       onRename(chat.id, trimmed);
//     }
//     setIsRenaming(false);
//   }

//   return (
//     <div
//       className={cn(
//         "group relative flex items-center rounded-xl pr-1 transition-colors",
//         active ? "bg-primary/10 text-foreground" : "text-foreground/80 hover:bg-white/[0.05]",
//       )}
//     >
//       {active && (
//         <span className="absolute left-0 top-1/2 h-4 w-[3px] -translate-y-1/2 rounded-full bg-primary" />
//       )}

//       {isRenaming ? (
//         <div className="flex min-w-0 flex-1 items-center gap-1 py-1 pl-2">
//           <input
//             autoFocus
//             aria-label="Chat title"
//             value={draftTitle}
//             onChange={(e) => setDraftTitle(e.target.value)}
//             onFocus={(e) => e.target.select()}
//             onBlur={commitRename}
//             onKeyDown={(e) => {
//               if (e.key === "Escape") cancelRename.current = true;
//               if (e.key === "Enter" || e.key === "Escape") e.currentTarget.blur();
//             }}
//             className="min-w-0 flex-1 rounded-md border border-emerald-500 bg-zinc-950 px-2 py-1 text-base text-white outline-none ring-2 ring-emerald-500/20 md:text-[13px]"
//           />
//           {/* preventDefault keeps the input from blurring before the click */}
//           <button
//             type="button"
//             aria-label="Save name"
//             title="Save (Enter)"
//             onMouseDown={(e) => e.preventDefault()}
//             onClick={commitRename}
//             className="shrink-0 rounded-md p-1.5 text-emerald-500 hover:bg-emerald-500/15"
//           >
//             <Check className="h-4 w-4" />
//           </button>
//           <button
//             type="button"
//             aria-label="Cancel rename"
//             title="Cancel (Esc)"
//             onMouseDown={(e) => e.preventDefault()}
//             onClick={() => {
//               cancelRename.current = true;
//               setIsRenaming(false);
//             }}
//             className="shrink-0 rounded-md p-1.5 text-zinc-400 hover:bg-white/10"
//           >
//             <X className="h-4 w-4" />
//           </button>
//         </div>
//       ) : (
//         <Link
//           href={`/dashboard/chat/${chat.id}`}
//           onClick={() => setOpenMobile(false)}
//           className="min-w-0 flex-1 truncate px-2.5 py-2.5 text-sm md:py-2 md:text-[13px]"
//         >
//           {chat.title}
//         </Link>
//       )}

//       <DropdownMenu modal={false}>
//         <DropdownMenuTrigger asChild>
//           <button
//             type="button"
//             className={cn(
//               "shrink-0 rounded-lg p-2 text-muted-foreground hover:bg-white/10 hover:text-foreground focus-visible:opacity-100 data-[state=open]:opacity-100 md:p-1 md:opacity-0 md:group-hover:opacity-100",
//               isRenaming && "hidden",
//             )}
//             aria-label="Chat options"
//           >
//             <MoreHorizontal className="h-4 w-4" />
//           </button>
//         </DropdownMenuTrigger>

//         {/* Start renaming only after the menu has fully closed */}
//         <DropdownMenuContent
//           align="end"
//           onCloseAutoFocus={(e) => {
//             if (!renameRequested.current) return;
//             e.preventDefault();
//             renameRequested.current = false;
//             startRename();
//           }}
//         >
//           <DropdownMenuItem onSelect={() => (renameRequested.current = true)}>
//             <Pencil className="h-3.5 w-3.5" />
//             Rename
//           </DropdownMenuItem>
//           <DropdownMenuSeparator />
//           <DropdownMenuItem
//             className="text-red-500 focus:text-red-500"
//             onSelect={() => setDeleteOpen(true)}
//           >
//             <Trash2 className="h-3.5 w-3.5" />
//             Delete
//           </DropdownMenuItem>
//         </DropdownMenuContent>
//       </DropdownMenu>

//       <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle>Delete chat?</AlertDialogTitle>
//             <AlertDialogDescription className="break-words">
//               “{chat.title}” will be permanently deleted.
//             </AlertDialogDescription>
//           </AlertDialogHeader>
//           <AlertDialogFooter>
//             <AlertDialogCancel>Cancel</AlertDialogCancel>
//             <AlertDialogAction
//               className="bg-red-600 text-white hover:bg-red-700"
//               onClick={() => onDelete(chat.id)}
//             >
//               Delete
//             </AlertDialogAction>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>
//     </div>
//   );
// }
"use client";

import { useRef, useState } from "react";
import { Check, MoreHorizontal, Pencil, Trash2, X } from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";
import type { Chat } from "@/types";
import { useSidebar } from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface ChatItemProps {
  chat: Pick<Chat, "id" | "title">;
  active?: boolean;
  onSelect: (id: string) => void;
  onRename: (id: string, title: string) => void;
  onDelete: (id: string) => void;
}

export function ChatItem({ chat, active, onRename, onDelete }: ChatItemProps) {
  const { setOpenMobile } = useSidebar();
  const [isRenaming, setIsRenaming] = useState(false);
  const [draftTitle, setDraftTitle] = useState(chat.title);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const cancelRename = useRef(false);
  const renameRequested = useRef(false);

  function startRename() {
    cancelRename.current = false;
    setDraftTitle(chat.title);
    setIsRenaming(true);
  }

  function commitRename() {
    const trimmed = draftTitle.trim();
    if (!cancelRename.current && trimmed && trimmed !== chat.title) {
      onRename(chat.id, trimmed);
    }
    setIsRenaming(false);
  }

  return (
    <div
      className={cn(
        "group relative flex items-center rounded-xl pr-1 transition-colors",
        active ? "bg-primary/10 text-foreground" : "text-foreground/80 hover:bg-white/[0.05]",
      )}
    >
      {active && (
        <span className="absolute left-0 top-1/2 h-4 w-[3px] -translate-y-1/2 rounded-full bg-primary" />
      )}

      {isRenaming ? (
        <div className="flex min-w-0 flex-1 items-center gap-1 py-1 pl-2">
          <input
            autoFocus
            aria-label="Chat title"
            value={draftTitle}
            onChange={(e) => setDraftTitle(e.target.value)}
            onFocus={(e) => e.target.select()}
            onBlur={commitRename}
            onKeyDown={(e) => {
              if (e.key === "Escape") cancelRename.current = true;
              if (e.key === "Enter" || e.key === "Escape") e.currentTarget.blur();
            }}
            className="min-w-0 flex-1 rounded-md border border-emerald-500 bg-zinc-950 px-2 py-1 text-base text-white outline-none ring-2 ring-emerald-500/20 md:text-[13px]"
          />
          {/* preventDefault keeps the input from blurring before the click */}
          <button
            type="button"
            aria-label="Save name"
            title="Save (Enter)"
            onMouseDown={(e) => e.preventDefault()}
            onClick={commitRename}
            className="shrink-0 rounded-md p-1.5 text-emerald-500 hover:bg-emerald-500/15"
          >
            <Check className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Cancel rename"
            title="Cancel (Esc)"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => {
              cancelRename.current = true;
              setIsRenaming(false);
            }}
            className="shrink-0 rounded-md p-1.5 text-zinc-400 hover:bg-white/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <Link
          href={`/dashboard/chat/${chat.id}`}
          onClick={() => setOpenMobile(false)}
          className="min-w-0 flex-1 truncate px-2.5 py-2.5 text-sm md:py-2 md:text-[13px]"
        >
          {chat.title}
        </Link>
      )}

      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            className={cn(
              "shrink-0 rounded-lg p-2 text-muted-foreground hover:bg-white/10 hover:text-foreground focus-visible:opacity-100 data-[state=open]:opacity-100 md:p-1 md:opacity-0 md:group-hover:opacity-100",
              isRenaming && "hidden",
            )}
            aria-label="Chat options"
          >
            <MoreHorizontal className="h-4 w-4" />
          </button>
        </DropdownMenuTrigger>

        {/* Start renaming only after the menu has fully closed */}
        <DropdownMenuContent
          align="end"
          onCloseAutoFocus={(e) => {
            if (!renameRequested.current) return;
            e.preventDefault();
            renameRequested.current = false;
            startRename();
          }}
        >
          <DropdownMenuItem onSelect={() => (renameRequested.current = true)}>
            <Pencil className="h-3.5 w-3.5" />
            Rename
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            className="text-red-500 focus:text-red-500"
            onSelect={() => setDeleteOpen(true)}
          >
            <Trash2 className="h-3.5 w-3.5" />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete chat?</AlertDialogTitle>
            <AlertDialogDescription className="break-words">
              “{chat.title}” will be permanently deleted.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-red-600 text-white hover:bg-red-700"
              onClick={() => onDelete(chat.id)}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}