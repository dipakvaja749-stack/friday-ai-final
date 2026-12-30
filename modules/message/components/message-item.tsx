
// // "use client";

// // import { useState } from "react";
// // import { Message } from "@prisma/client";
// // import {
// //   Sparkles,
// //   Pencil,
// //   Trash,
// //   Check,
// //   X,
// //   Copy,
// // } from "lucide-react";
// // import { toast } from "sonner";

// // import { updateMessageAction } from "../actions/update-message.action";
// // import { deleteMessageAction } from "../actions/delete-message.action";

// // import MarkdownRenderer from "@/components/markdown-renderer";

// // interface Props {
// //   message: Message;
// //   chatId: string;
// // }

// // export default function MessageItem({
// //   message,
// //   chatId,
// // }: Props) {
// //   console.log("MESSAGE =", message);
// //   const isUser = message.role === "USER";

// //   const [isEditing, setIsEditing] = useState(false);
// //   const [editContent, setEditContent] = useState(message.content);
// //   const [isSubmitting, setIsSubmitting] = useState(false);
// //   const [copied, setCopied] = useState(false);

// //   const handleUpdate = async () => {
// //     if (
// //       !editContent.trim() ||
// //       editContent === message.content
// //     ) {
// //       setIsEditing(false);
// //       return;
// //     }

// //     try {
// //       setIsSubmitting(true);

// //       await updateMessageAction(
// //         message.id,
// //         chatId,
// //         editContent
// //       );

// //       setIsEditing(false);
// //     } catch (error) {
// //       console.error(error);
// //     } finally {
// //       setIsSubmitting(false);
// //     }
// //   };

// //   const handleDelete = async () => {
// //     if (
// //       confirm(
// //         "Are you sure you want to delete this message?"
// //       )
// //     ) {
// //       setIsSubmitting(true);

// //       await deleteMessageAction(
// //         message.id,
// //         chatId
// //       );

// //       setIsSubmitting(false);
// //     }
// //   };

// //   const handleCopy = async () => {
// //     await navigator.clipboard.writeText(
// //       message.content
// //     );

// //     setCopied(true);

// //     toast.success("Copied!");

// //     setTimeout(() => {
// //       setCopied(false);
// //     }, 1500);
// //   };

// //   return (
// //     <div
// //       className={`group flex w-full ${
// //         isUser ? "justify-end" : "justify-start"
// //       }`}
// //     >
// //       <div
// //         className={`flex max-w-[90%] flex-col gap-1 sm:max-w-[85%] ${
// //           isUser ? "items-end" : "items-start"
// //         }`}
// //       >
// //         {!isUser && (
// //           <div className="flex w-full items-center justify-between px-1">
// //             <div className="flex items-center gap-1.5 text-xs font-medium text-zinc-500">
// //               <Sparkles className="h-3.5 w-3.5 text-amber-300" />
// //               Friday
// //             </div>

// //             <button
// //               onClick={handleCopy}
// //               className="rounded-md p-1 text-zinc-500 transition hover:bg-zinc-800 hover:text-white"
// //             >
// //               {copied ? (
// //                 <Check className="h-4 w-4 text-green-400" />
// //               ) : (
// //                 <Copy className="h-4 w-4" />
// //               )}
// //             </button>
// //           </div>
// //         )}

// //         <div className="flex max-w-full items-center gap-1.5 sm:gap-2">
// //           {isUser && !isEditing && (
// //             <div className="mr-1 flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-800 p-1 opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
// //               <button
// //                 onClick={() =>
// //                   setIsEditing(true)
// //                 }
// //                 disabled={isSubmitting}
// //                 className="rounded p-1 text-zinc-400 transition hover:bg-zinc-700 hover:text-zinc-200"
// //               >
// //                 <Pencil className="h-3.5 w-3.5" />
// //               </button>

// //               <button
// //                 onClick={handleDelete}
// //                 disabled={isSubmitting}
// //                 className="rounded p-1 text-red-400 transition hover:bg-zinc-700 hover:text-red-300"
// //               >
// //                 <Trash className="h-3.5 w-3.5" />
// //               </button>
// //             </div>
// //           )}

// //           <div
// //             className={`w-full min-w-0 rounded-2xl px-3 py-2.5 text-sm leading-relaxed sm:px-4 sm:py-3 sm:text-base ${
// //               isUser
// //                 ? "bg-zinc-100 text-zinc-900"
// //                 : "border border-zinc-800 bg-zinc-900 text-zinc-100"
// //             }`}
// //           >
// //             {/* {isUser ? (
// //               isEditing ? (
// //                 <div className="flex w-full min-w-[200px] flex-col gap-2 sm:min-w-[320px]">
// //                   <textarea
// //                     value={editContent}
// //                     onChange={(e) =>
// //                       setEditContent(e.target.value)
// //                     }
// //                     rows={3}
// //                     disabled={isSubmitting}
// //                     className="w-full resize-none rounded-lg border border-zinc-300 bg-white p-2 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-500"
// //                   />

// //                   <div className="flex justify-end gap-2">
// //                     <button
// //                       onClick={() => {
// //                         setIsEditing(false);
// //                         setEditContent(
// //                           message.content
// //                         );
// //                       }}
// //                       className="rounded-md bg-zinc-200 p-1.5 text-zinc-700 hover:bg-zinc-300"
// //                     >
// //                       <X className="h-4 w-4" />
// //                     </button>

// //                     <button
// //                       onClick={handleUpdate}
// //                       disabled={
// //                         isSubmitting ||
// //                         !editContent.trim()
// //                       }
// //                       className="rounded-md bg-zinc-900 p-1.5 text-white hover:bg-zinc-800"
// //                     >
// //                       <Check className="h-4 w-4" />
// //                     </button>
// //                   </div>
// //                 </div>
// //               ) : (
// //                 <div className="space-y-3">
// //                   {message.imageUrl && (
// //                     <img
// //                       src={message.imageUrl}
// //                       alt="Uploaded"
// //                       className="max-h-60 w-full rounded-xl border border-zinc-300 object-cover sm:max-h-80"
// //                     />
// //                   )}

// //                   {message.content && (
// //                     <p className="whitespace-pre-wrap break-words">
// //                       {message.content}
// //                     </p>
// //                   )}
// //                 </div>
// //               )
// //             ) : (
// //               // <div className="min-w-0 space-y-3 overflow-x-auto">
// //               //   {message.imageUrl && (
// //               //     <img
// //               //       src={message.imageUrl}
// //               //       alt="Uploaded"
// //               //       className="max-h-60 w-full rounded-xl border border-zinc-700 object-cover sm:max-h-80"
// //               //     />
// //               //   )}

// //               //   <MarkdownRenderer
// //               //     content={message.content}
// //               //   />
// //               // </div>
// //               <div className="min-w-0 space-y-3 overflow-x-auto">

// //   {message.fileType === "image" && message.fileUrl && (
// //     <img
// //       src={message.fileUrl}
// //       alt="Uploaded"
// //       className="max-h-60 w-full rounded-xl border border-zinc-700 object-cover sm:max-h-80"
// //     />
// //   )}

// //   {message.fileType === "pdf" && message.fileUrl && (
// //     <a
// //       href={message.fileUrl}
// //       target="_blank"
// //       rel="noopener noreferrer"
// //       className="inline-flex items-center rounded-lg bg-zinc-800 px-3 py-2 text-sm text-blue-400 hover:bg-zinc-700"
// //     >
// //       📄 View PDF
// //     </a>
// //   )}

// //   <MarkdownRenderer content={message.content} />

// // </div>
// //             )} */}
// //             {isUser ? (
// //   isEditing ? (
// //     <div className="flex w-full min-w-[200px] flex-col gap-2 sm:min-w-[320px]">
// //       <textarea
// //         value={editContent}
// //         onChange={(e) => setEditContent(e.target.value)}
// //         rows={3}
// //         disabled={isSubmitting}
// //         className="w-full resize-none rounded-lg border border-zinc-300 bg-white p-2 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-500"
// //       />

// //       <div className="flex justify-end gap-2">
// //         <button
// //           onClick={() => {
// //             setIsEditing(false);
// //             setEditContent(message.content);
// //           }}
// //           className="rounded-md bg-zinc-200 p-1.5 text-zinc-700 hover:bg-zinc-300"
// //         >
// //           <X className="h-4 w-4" />
// //         </button>

// //         <button
// //           onClick={handleUpdate}
// //           disabled={isSubmitting || !editContent.trim()}
// //           className="rounded-md bg-zinc-900 p-1.5 text-white hover:bg-zinc-800"
// //         >
// //           <Check className="h-4 w-4" />
// //         </button>
// //       </div>
// //     </div>
// //   ) : (
// //     <div className="space-y-3">

// //       {message.fileType === "image" && message.fileUrl && (
// //         <img
// //           src={message.fileUrl}
// //           alt="Uploaded"
// //           className="max-h-60 w-full rounded-xl border border-zinc-300 object-cover sm:max-h-80"
// //         />
// //       )}

// //       {message.fileType === "pdf" && message.fileUrl && (
// //         <a
// //           href={message.fileUrl}
// //           target="_blank"
// //           rel="noopener noreferrer"
// //           className="inline-flex items-center rounded-lg bg-zinc-200 px-3 py-2 text-sm text-blue-700 hover:bg-zinc-300"
// //         >
// //           📄 View PDF
// //         </a>
// //       )}

// //       {message.content && (
// //         <p className="whitespace-pre-wrap break-words">
// //           {message.content}
// //         </p>
// //       )}
// //     </div>
// //   )
// // ) : (
// //   <div className="min-w-0 space-y-3 overflow-x-auto">

// //     {message.fileType === "image" && message.fileUrl && (
// //       <img
// //         src={message.fileUrl}
// //         alt="Uploaded"
// //         className="max-h-60 w-full rounded-xl border border-zinc-700 object-cover sm:max-h-80"
// //       />
// //     )}

// //     {message.fileType === "pdf" && message.fileUrl && (
// //       <a
// //         href={message.fileUrl}
// //         target="_blank"
// //         rel="noopener noreferrer"
// //         className="inline-flex items-center rounded-lg bg-zinc-800 px-3 py-2 text-sm text-blue-400 hover:bg-zinc-700"
// //       >
// //         📄 View PDF
// //       </a>
// //     )}

// //     <MarkdownRenderer content={message.content} />

// //   </div>
// // )}
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// "use client";

// import { useState } from "react";
// import { Message } from "@prisma/client";
// import { Sparkles, Pencil, Trash, Check, X, Copy } from "lucide-react";
// import { toast } from "sonner";

// import { updateMessageAction } from "../actions/update-message.action";
// import { deleteMessageAction } from "../actions/delete-message.action";
// import MarkdownRenderer from "@/components/markdown-renderer";

// interface Props {
//   message: Message;
//   chatId: string;
// }

// export default function MessageItem({ message, chatId }: Props) {
//   const isUser = message.role === "USER";

//   const [isEditing, setIsEditing] = useState(false);
//   const [editContent, setEditContent] = useState(message.content);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [copied, setCopied] = useState(false);

//   async function handleUpdate() {
//     if (!editContent.trim() || editContent === message.content) {
//       setIsEditing(false);
//       return;
//     }
//     try {
//       setIsSubmitting(true);
//       await updateMessageAction(message.id, chatId, editContent);
//       setIsEditing(false);
//     } catch {
//       toast.error("Failed to update message");
//     } finally {
//       setIsSubmitting(false);
//     }
//   }

//   async function handleDelete() {
//     if (!confirm("Are you sure you want to delete this message?")) return;
//     try {
//       setIsSubmitting(true);
//       await deleteMessageAction(message.id, chatId);
//     } catch {
//       toast.error("Failed to delete message");
//     } finally {
//       setIsSubmitting(false);
//     }
//   }

//   async function handleCopy() {
//     try {
//       await navigator.clipboard.writeText(message.content);
//       setCopied(true);
//       toast.success("Copied!");
//       setTimeout(() => setCopied(false), 1500);
//     } catch {
//       toast.error("Copy failed");
//     }
//   }

//   const attachment = message.fileUrl && (
//     <>
//       {message.fileType === "image" && (
//         <img
//           src={message.fileUrl}
//           alt="Uploaded"
//           className="max-h-60 max-w-full rounded-xl object-contain sm:max-h-80"
//         />
//       )}
//       {message.fileType === "pdf" && (
//         <a
//           href={message.fileUrl}
//           target="_blank"
//           rel="noopener noreferrer"
//           className="inline-flex rounded-lg bg-zinc-800 px-3 py-2 text-sm text-blue-400"
//         >
//           📄 View PDF
//         </a>
//       )}
//     </>
//   );

//   // AI jawab: ChatGPT jem bubble vagar, puri width
//   if (!isUser) {
//     return (
//       <div className="flex w-full min-w-0 flex-col gap-2">
//         <div className="flex items-center gap-1.5 text-xs font-medium text-zinc-500">
//           <Sparkles className="h-3.5 w-3.5 text-amber-300" />
//           Friday
//         </div>
//         <div className="w-full min-w-0 space-y-3 break-words text-[15px] leading-7 text-zinc-100 [&_pre]:max-w-full [&_pre]:overflow-x-auto [&_table]:block [&_table]:max-w-full [&_table]:overflow-x-auto">
//           {attachment}
//           <MarkdownRenderer content={message.content} />
//         </div>
//         <button
//           onClick={handleCopy}
//           aria-label="Copy response"
//           className="w-fit rounded-md p-1.5 text-zinc-500 hover:bg-zinc-800 hover:text-white"
//         >
//           {copied ? <Check className="h-4 w-4 text-green-400" /> : <Copy className="h-4 w-4" />}
//         </button>
//       </div>
//     );
//   }

//   if (isEditing) {
//     return (
//       <div className="flex w-full flex-col gap-2 rounded-2xl bg-zinc-800 p-3">
//         <textarea
//           autoFocus
//           value={editContent}
//           onChange={(e) => setEditContent(e.target.value)}
//           rows={3}
//           disabled={isSubmitting}
//           className="w-full resize-none bg-transparent text-base text-white outline-none sm:text-sm"
//         />
//         <div className="flex justify-end gap-2">
//           <button
//             aria-label="Cancel"
//             onClick={() => {
//               setIsEditing(false);
//               setEditContent(message.content);
//             }}
//             className="rounded-md p-2 text-zinc-300 hover:bg-zinc-700"
//           >
//             <X className="h-4 w-4" />
//           </button>
//           <button
//             aria-label="Save"
//             onClick={handleUpdate}
//             disabled={isSubmitting || !editContent.trim()}
//             className="rounded-md bg-white p-2 text-black disabled:opacity-50"
//           >
//             <Check className="h-4 w-4" />
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="group flex w-full flex-col items-end gap-1">
//       <div className="max-w-[85%] space-y-3 rounded-2xl bg-zinc-100 px-4 py-2.5 text-[15px] leading-7 text-zinc-900">
//         {attachment}
//         {message.content && (
//           <p className="whitespace-pre-wrap break-words [overflow-wrap:anywhere]">
//             {message.content}
//           </p>
//         )}
//       </div>
//       {/* phone par hamesha dekhay, desktop par hover karo tyare */}
//       <div className="flex gap-1 md:opacity-0 md:focus-within:opacity-100 md:group-hover:opacity-100">
//         <button
//           aria-label="Edit message"
//           onClick={() => setIsEditing(true)}
//           disabled={isSubmitting}
//           className="rounded-md p-1.5 text-zinc-500 hover:bg-zinc-800 hover:text-white"
//         >
//           <Pencil className="h-3.5 w-3.5" />
//         </button>
//         <button
//           aria-label="Delete message"
//           onClick={handleDelete}
//           disabled={isSubmitting}
//           className="rounded-md p-1.5 text-zinc-500 hover:bg-zinc-800 hover:text-red-400"
//         >
//           <Trash className="h-3.5 w-3.5" />
//         </button>
//       </div>
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import { Message } from "@prisma/client";
import { Sparkles, Pencil, Trash, Check, X, Copy, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { updateMessageAction } from "../actions/update-message.action";
import { deleteMessageAction } from "../actions/delete-message.action";
import MarkdownRenderer from "@/components/markdown-renderer";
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

interface Props {
  message: Message;
  chatId: string;
}

export default function MessageItem({ message, chatId }: Props) {
  const isUser = message.role === "USER";

  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(message.content);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  async function handleUpdate() {
    if (!editContent.trim() || editContent === message.content) {
      setIsEditing(false);
      return;
    }
    try {
      setIsSubmitting(true);
      await updateMessageAction(message.id, chatId, editContent);
      setIsEditing(false);
    } catch {
      toast.error("Failed to update message");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDelete() {
    try {
      setIsSubmitting(true);
      await deleteMessageAction(message.id, chatId);
      setDeleteOpen(false);
    } catch {
      toast.error("Failed to delete message");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      toast.success("Copied!");
      setTimeout(() => setCopied(false), 1500);
    } catch {
      toast.error("Copy failed");
    }
  }

  const attachment = message.fileUrl && (
    <>
      {message.fileType === "image" && (
        <img
          src={message.fileUrl}
          alt="Uploaded"
          className="max-h-60 max-w-full rounded-xl object-contain sm:max-h-80"
        />
      )}
      {message.fileType === "pdf" && (
        <a
          href={message.fileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex rounded-lg bg-zinc-800 px-3 py-2 text-sm text-blue-400"
        >
          📄 View PDF
        </a>
      )}
    </>
  );

  // AI jawab: ChatGPT jem bubble vagar, puri width
  if (!isUser) {
    return (
      <div className="flex w-full min-w-0 flex-col gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-zinc-500">
          <Sparkles className="h-3.5 w-3.5 text-amber-300" />
          Friday
        </div>
        <div className="w-full min-w-0 space-y-3 break-words text-[15px] leading-7 text-zinc-100 [&_pre]:max-w-full [&_pre]:overflow-x-auto [&_table]:block [&_table]:max-w-full [&_table]:overflow-x-auto">
          {attachment}
          <MarkdownRenderer content={message.content} />
        </div>
        <button
          onClick={handleCopy}
          aria-label="Copy response"
          className="w-fit rounded-md p-1.5 text-zinc-500 hover:bg-zinc-800 hover:text-white"
        >
          {copied ? <Check className="h-4 w-4 text-green-400" /> : <Copy className="h-4 w-4" />}
        </button>
      </div>
    );
  }

  if (isEditing) {
    return (
      <div className="flex w-full flex-col gap-2 rounded-2xl bg-zinc-800 p-3">
        <textarea
          autoFocus
          value={editContent}
          onChange={(e) => setEditContent(e.target.value)}
          rows={3}
          disabled={isSubmitting}
          className="w-full resize-none bg-transparent text-base text-white outline-none sm:text-sm"
        />
        <div className="flex justify-end gap-2">
          <button
            aria-label="Cancel"
            disabled={isSubmitting}
            onClick={() => {
              setIsEditing(false);
              setEditContent(message.content);
            }}
            className="rounded-md p-2 text-zinc-300 hover:bg-zinc-700 disabled:opacity-50"
          >
            <X className="h-4 w-4" />
          </button>
          <button
            aria-label="Save"
            onClick={handleUpdate}
            disabled={isSubmitting || !editContent.trim()}
            className="flex items-center gap-1.5 rounded-md bg-white px-3 py-2 text-sm font-medium text-black disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Check className="h-4 w-4" />
                Save
              </>
            )}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="group flex w-full flex-col items-end gap-1">
      <div className="max-w-[85%] space-y-3 rounded-2xl bg-zinc-100 px-4 py-2.5 text-[15px] leading-7 text-zinc-900">
        {attachment}
        {message.content && (
          <p className="whitespace-pre-wrap break-words [overflow-wrap:anywhere]">
            {message.content}
          </p>
        )}
      </div>
      {/* phone par hamesha dekhay, desktop par hover karo tyare */}
      <div className="flex gap-1 md:opacity-0 md:focus-within:opacity-100 md:group-hover:opacity-100">
        <button
          aria-label="Edit message"
          onClick={() => setIsEditing(true)}
          disabled={isSubmitting}
          className="rounded-md p-1.5 text-zinc-500 hover:bg-zinc-800 hover:text-white"
        >
          <Pencil className="h-3.5 w-3.5" />
        </button>
        <button
          aria-label="Delete message"
          onClick={() => setDeleteOpen(true)}
          disabled={isSubmitting}
          className="rounded-md p-1.5 text-zinc-500 hover:bg-zinc-800 hover:text-red-400"
        >
          <Trash className="h-3.5 w-3.5" />
        </button>
      </div>

      <AlertDialog
        open={deleteOpen}
        // delete chalu hoy tyare dialog bandh na thay
        onOpenChange={(open) => !isSubmitting && setDeleteOpen(open)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete message?</AlertDialogTitle>
            <AlertDialogDescription>
              This message will be permanently deleted.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isSubmitting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              disabled={isSubmitting}
              onClick={(e) => {
                e.preventDefault();
                handleDelete();
              }}
              className="bg-red-600 text-white hover:bg-red-700"
            >
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isSubmitting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}