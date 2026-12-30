

// "use client";

// import { useRef, useState, useTransition } from "react";
// import { useRouter } from "next/navigation";
// import {
//   ArrowUp,
//   Loader2,
//   Mic,
//   Pencil,
//   Plus,
//   X,
//   FileText,
// } from "lucide-react";

// import { useStreamContext } from "@/components/stream-context";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";

// import { sendMessageAction } from "../actions/send-message.action";
// import { uploadFileAction } from "../actions/upload-file.action";
// import { useChatContext } from "@/components/chat-context";
// import { streamChat } from "@/modules/ai/utils/stream-chat";

// interface Props {
//   chatId: string;
// }

// export default function ChatInput({ chatId }: Props) {
//   const [message, setMessage] = useState("");
//   const [isPending, startTransition] = useTransition();

//   const [file, setFile] = useState<File | null>(null);
//   const [preview, setPreview] = useState("");

//   const router = useRouter();

//   const inputRef = useRef<HTMLInputElement>(null);
//   const fileInputRef = useRef<HTMLInputElement>(null);
  
//   const { setStreamingMessage } = useStreamContext();
//   const { setIsPending } = useChatContext();

//   function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
//     const selected = e.target.files?.[0];

//     if (!selected) return;

//     setFile(selected);

//     // Preview only for image
//     if (selected.type.startsWith("image/")) {
//       setPreview(URL.createObjectURL(selected));
//     } else {
//       setPreview("");
//     }
//   }

//   function removeFile() {
//     setFile(null);
//     setPreview("");

//     if (fileInputRef.current) {
//       fileInputRef.current.value = "";
//     }
//   }

//   function handleSubmit() {
//     if ((!message.trim() && !file) || isPending) return;

//     const currentMessage = message;

//     // Clear input and start loading state
//     setMessage("");
//     setIsPending(true);

//     startTransition(async () => {
//       try {
//         let fileUrl = "";
//         let fileType: "image" | "pdf" | undefined = undefined;

//         // 1. Handle File Upload
//         if (file) {
//           const result = await uploadFileAction(file);
//           fileUrl = result.fileUrl;
//           fileType = result.fileType;
//         }

//         // 2. Save the user message first
//         await sendMessageAction({
//           content: currentMessage,
//           chatId,
//           fileUrl,
//           fileType,
//         });

//         // 3. Start streaming the assistant response
//         await streamChat(currentMessage, (chunk) => {
//           setStreamingMessage((prev) => prev + " " + chunk);
//         });

//         // 4. Cleanup and refresh
//         setStreamingMessage("");
//         removeFile();
//         router.refresh();
        
//       } catch (error) {
//         // PREVENTS CRASH: Handle the Cloudinary or Network error gracefully
//         console.error("Message/Upload Error:", error);
//         alert("Failed to upload file or send message. Please check your Cloudinary configuration.");
        
//         // Restore the message so the user doesn't lose their text
//         setMessage(currentMessage);
//       } finally {
//         setIsPending(false);
//         inputRef.current?.focus();
//       }
//     });
//   }

//   return (
//     <div className="mx-auto flex w-full max-w-4xl flex-col gap-2 sm:gap-3">
//       {/* Preview */}
//       {file && (
//         <div className="relative w-fit max-w-[85%] sm:max-w-xs">
//           {preview ? (
//             <img
//               src={preview}
//               alt="preview"
//               className="max-h-32 w-full rounded-xl border border-zinc-700 object-cover sm:max-h-48"
//             />
//           ) : (
//             <div className="flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-3 py-2.5 sm:gap-3 sm:px-4 sm:py-3">
//               <FileText className="h-6 w-6 flex-shrink-0 text-red-500 sm:h-8 sm:w-8" />
//               <span className="truncate text-xs text-white sm:text-sm">
//                 {file.name}
//               </span>
//             </div>
//           )}

//           <button
//             onClick={removeFile}
//             className="absolute right-1.5 top-1.5 rounded-full bg-black/70 p-1 text-white sm:right-2 sm:top-2 hover:bg-black/90 transition-colors"
//           >
//             <X className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
//           </button>
//         </div>
//       )}

//       {/* Hidden Input */}
//       <input
//         ref={fileInputRef}
//         type="file"
//         accept="image/*,.pdf"
//         hidden
//         onChange={handleFile}
//       />

//       {/* Chat Bar - Added suppressHydrationWarning here */}
//       <div 
//         suppressHydrationWarning 
//         className="flex w-full flex-wrap items-center gap-1 rounded-full border border-zinc-800 bg-zinc-900 px-2 py-1.5 sm:flex-nowrap sm:gap-2 sm:px-3 sm:py-2"
//       >
//         <Button
//           type="button"
//           variant="ghost"
//           size="icon"
//           disabled={isPending}
//           onClick={() => fileInputRef.current?.click()}
//           className="h-9 w-9 flex-shrink-0 sm:h-10 sm:w-10"
//         >
//           <Plus className="h-4 w-4 sm:h-5 sm:w-5" />
//         </Button>

//         <Input
//           ref={inputRef}
//           value={message}
//           disabled={isPending}
//           placeholder="Message Friday..."
//           className="min-w-0 flex-1 border-none bg-transparent text-sm shadow-none focus-visible:ring-0 focus-visible:ring-offset-0 sm:text-base"
//           onChange={(e) => setMessage(e.target.value)}
//           onKeyDown={(e) => {
//             if (e.key === "Enter" && !e.shiftKey) {
//               e.preventDefault();
//               handleSubmit();
//             }
//           }}
//         />

//         <Button
//           type="button"
//           variant="ghost"
//           size="icon"
//           className="hidden h-9 w-9 flex-shrink-0 sm:flex sm:h-10 sm:w-10"
//         >
//           <Pencil className="h-4 w-4 sm:h-5 sm:w-5" />
//         </Button>

//         <Button
//           type="button"
//           variant="ghost"
//           size="icon"
//           className="h-9 w-9 flex-shrink-0 sm:h-10 sm:w-10"
//         >
//           <Mic className="h-4 w-4 sm:h-5 sm:w-5" />
//         </Button>

//         <Button
//           type="button"
//           size="icon"
//           className="h-9 w-9 flex-shrink-0 rounded-full sm:h-10 sm:w-10"
//           onClick={handleSubmit}
//           disabled={isPending || (!message.trim() && !file)}
//         >
//           {isPending ? (
//             <Loader2 className="h-4 w-4 animate-spin sm:h-5 sm:w-5" />
//           ) : (
//             <ArrowUp className="h-4 w-4 sm:h-5 sm:w-5" />
//           )}
//         </Button>
//       </div>
//     </div>
//   );
// }

"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { ArrowUp, FileText, Loader2, Plus, X } from "lucide-react";
import { toast } from "sonner";

import { useChatContext } from "@/components/chat-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { sendMessageAction } from "../actions/send-message.action";
import { uploadFileAction } from "../actions/upload-file.action";

interface Props {
  chatId: string;
}

export default function ChatInput({ chatId }: Props) {
  const [message, setMessage] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [isPending, startTransition] = useTransition();

  const inputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { setIsPending } = useChatContext();

  // juni preview URL memory mathi kaadho
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files?.[0];
    if (!selected) return;

    setFile(selected);
    setPreview(
      selected.type.startsWith("image/") ? URL.createObjectURL(selected) : "",
    );
  }

  function removeFile() {
    setFile(null);
    setPreview("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function handleSubmit() {
    if ((!message.trim() && !file) || isPending) return;

    const currentMessage = message;
    setMessage("");
    setIsPending(true);

    startTransition(async () => {
      try {
        let fileUrl = "";
        let fileType: "image" | "pdf" | undefined;

        if (file) {
          const result = await uploadFileAction(file);
          fileUrl = result.fileUrl;
          fileType = result.fileType;
        }

        // message save + AI jawab banne aa action ma thay che
        await sendMessageAction({
          content: currentMessage,
          chatId,
          fileUrl,
          fileType,
        });

        removeFile();
      } catch (error) {
        console.error("Message/Upload Error:", error);
        toast.error("Failed to send message. Please try again.");
        setMessage((draft) => draft || currentMessage);
      } finally {
        setIsPending(false);
        inputRef.current?.focus();
      }
    });
  }

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-2 sm:gap-3">
      {file && (
        <div className="relative w-fit max-w-[85%] sm:max-w-xs">
          {preview ? (
            <img
              src={preview}
              alt="preview"
              className="max-h-32 w-full rounded-xl border border-zinc-700 object-cover sm:max-h-48"
            />
          ) : (
            <div className="flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 py-2.5 pl-3 pr-10">
              <FileText className="h-6 w-6 shrink-0 text-red-500" />
              <span className="truncate text-sm text-white">{file.name}</span>
            </div>
          )}

          <button
            type="button"
            onClick={removeFile}
            disabled={isPending}
            aria-label="Remove file"
            className="absolute right-1.5 top-1.5 rounded-full bg-black/70 p-1 text-white hover:bg-black/90"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,.pdf"
        hidden
        onChange={handleFile}
      />

      <div
        suppressHydrationWarning
        className="flex w-full items-center gap-1 rounded-full border border-zinc-800 bg-zinc-900 px-2 py-1.5 sm:gap-2 sm:px-3 sm:py-2"
      >
        <Button
          type="button"
          variant="ghost"
          size="icon"
          disabled={isPending}
          onClick={() => fileInputRef.current?.click()}
          aria-label="Attach file"
          className="h-10 w-10 shrink-0 rounded-full"
        >
          <Plus className="h-5 w-5" />
        </Button>

        <Input
          ref={inputRef}
          value={message}
          placeholder="Message Friday..."
          className="min-w-0 flex-1 border-none bg-transparent text-base shadow-none focus-visible:ring-0 focus-visible:ring-offset-0 dark:bg-transparent"
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              handleSubmit();
            }
          }}
        />

        <Button
          type="button"
          size="icon"
          onClick={handleSubmit}
          disabled={isPending || (!message.trim() && !file)}
          aria-label="Send message"
          className="h-10 w-10 shrink-0 rounded-full"
        >
          {isPending ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <ArrowUp className="h-5 w-5" />
          )}
        </Button>
      </div>
    </div>
  );
}