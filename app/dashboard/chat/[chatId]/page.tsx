

// // import ChatInput from "@/modules/message/components/chat-input";
// // import MessageList from "@/modules/message/components/message-list";
// // import { prisma } from "@/app/lib/prisma";
// // import ExportChat from "@/modules/message/components/export-chat";
// // import { ChatProvider } from "@/components/chat-context";

// // export default async function ChatPage({
// //   params,
// // }: {
// //   params: Promise<{ chatId: string }>;
// // }) {
// //   const { chatId } = await params;

// //   const chat = await prisma.chat.findUnique({
// //     where: { id: chatId },
// //     select: { title: true },
// //   });

// //   const chatTitle = chat?.title || "New Chat";

// //   return (
// //     <ChatProvider>
// //       <div className="relative flex h-screen w-full flex-col overflow-hidden">
// //         {/* Header */}
// //         <div className="flex items-center justify-between gap-2 border-b border-zinc-800 px-3 py-2.5 sm:px-4 sm:py-3 md:px-6">
// //           <h1 className="truncate text-sm font-medium text-zinc-300 sm:text-base">
// //             {chatTitle}
// //           </h1>
// //           <div className="flex-shrink-0">
// //             <ExportChat chatId={chatId} />
// //           </div>
// //         </div>

// //         {/* Scrollable message area */}
// //         <div className="flex-1 overflow-y-auto overflow-x-hidden p-3 pb-28 sm:p-4 sm:pb-32 md:p-6 md:pb-32">
// //           <MessageList chatId={chatId} />
// //         </div>

// //         {/* Fixed input bar - always stays at bottom, doesn't scroll */}
// //         <div className="absolute bottom-0 left-0 right-0 border-t bg-white/80 backdrop-blur-md p-2 sm:p-3 md:p-4 dark:bg-zinc-950/80">
// //           <ChatInput chatId={chatId} />
// //         </div>
// //       </div>
// //     </ChatProvider>
// //   );
// // }

// import ChatInput from "@/modules/message/components/chat-input";
// import MessageList from "@/modules/message/components/message-list";
// import { prisma } from "@/app/lib/prisma";
// import ExportChat from "@/modules/message/components/export-chat";
// import { ChatProvider } from "@/components/chat-context";

// export default async function ChatPage({
//   params,
// }: {
//   params: Promise<{ chatId: string }>;
// }) {
//   const { chatId } = await params;

//   const chat = await prisma.chat.findUnique({
//     where: { id: chatId },
//     select: { title: true },
//   });

//   const chatTitle = chat?.title || "New Chat";

//   return (
//     <ChatProvider>
//       <div className="flex min-h-0 w-full flex-1 flex-col overflow-hidden">
//         {/* Header */}
//         <div className="flex shrink-0 items-center justify-between gap-2 border-b border-zinc-800 px-3 py-2.5 sm:px-4 md:px-6">
//           <h1 className="truncate text-sm font-medium text-zinc-300 sm:text-base">
//             {chatTitle}
//           </h1>
//           <div className="shrink-0">
//             <ExportChat chatId={chatId} />
//           </div>
//         </div>

//         {/* Fakt aa j scroll thay */}
//         <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden p-3 sm:p-4 md:p-6">
//           <MessageList chatId={chatId} />
//         </div>

//         {/* Input hamesha niche */}
//         <div className="shrink-0 border-t border-zinc-800 bg-zinc-950 px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:px-3 md:px-4">
//           <ChatInput chatId={chatId} />
//         </div>
//       </div>
//     </ChatProvider>
//   );
// }
import { notFound, redirect } from "next/navigation";
import ChatInput from "@/modules/message/components/chat-input";
import MessageList from "@/modules/message/components/message-list";
import ExportChat from "@/modules/message/components/export-chat";
import { ChatProvider } from "@/components/chat-context";
import { prisma } from "@/app/lib/prisma";
import { auth } from "@/auth";

export default async function ChatPage({
  params,
}: {
  params: Promise<{ chatId: string }>;
}) {
  const { chatId } = await params;

  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  // Only the owner can open this chat
  const chat = await prisma.chat.findFirst({
    where: { id: chatId, userId: session.user.id },
    select: { title: true },
  });
  if (!chat) notFound();

  return (
    <ChatProvider>
      <div className="flex min-h-0 w-full flex-1 flex-col overflow-hidden">
        <div className="flex shrink-0 items-center justify-between gap-2 border-b border-zinc-800 px-3 py-1.5 md:px-4">
          <h1 className="min-w-0 truncate text-sm font-medium text-zinc-300">
            {chat.title || "New Chat"}
          </h1>
          <div className="shrink-0">
            <ExportChat chatId={chatId} />
          </div>
        </div>

        {/* only the messages scroll */}
        <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain">
          <div className="mx-auto w-full max-w-3xl break-words px-3 py-4">
            <MessageList chatId={chatId} />
          </div>
        </div>

        <div className="shrink-0 bg-background px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2">
          <div className="mx-auto w-full max-w-3xl">
            <ChatInput chatId={chatId} />
          </div>
        </div>
      </div>
    </ChatProvider>
  );
}