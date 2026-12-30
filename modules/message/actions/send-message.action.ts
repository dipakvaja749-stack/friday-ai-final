
// "use server";

// import { revalidatePath } from "next/cache";
// import { prisma } from "@/app/lib/prisma";
// import { auth } from "@/auth";

// import { generateResponseAction } from "@/modules/ai/actions/generate-response.action";
// import { ChatController } from "@/modules/chat/controllers/chat.controller";
// import { MessageController } from "../controllers/message.controller";
// import { CreateMessageSchema } from "../validations/create-message.schema";

// import { extractMemory } from "@/modules/memory/utils/memory-extractor";
// import { MemoryController } from "@/modules/memory/controllers/memory.controller";

// const controller = new MessageController();
// const chatController = new ChatController();
// const memoryController = new MemoryController();

// export async function sendMessageAction(values: unknown) {
//   const validatedFields = CreateMessageSchema.safeParse(values);

//   if (!validatedFields.success) {
//     throw new Error(
//       JSON.stringify(validatedFields.error.flatten())
//     );
//   }

//   const {
//     content,
//     chatId,
//     fileUrl,
//     fileType,
//   } = validatedFields.data;

//   // ============================
//   // Save User Memory (NEW)
//   // ============================

//   const session = await auth();

//   if (session?.user?.id) {
//     const memory = extractMemory(content);

//     if (memory) {
//       await memoryController.saveMemory(
//         session.user.id,
//         memory.key,
//         memory.value
//       );

//       console.log("Memory Saved:", memory);
//     }
//   }

//   // ============================
//   // USER MESSAGE
//   // ============================

//   const userMessage = await controller.createMessage({
//     content,
//     chatId,
//     role: "USER",
//     fileUrl,
//     fileType,
//   });

// console.log("USER MESSAGE SAVED =", userMessage);

//   // ============================
//   // Rename Chat
//   // ============================

//   const chat = await prisma.chat.findUnique({
//     where: {
//       id: chatId,
//     },
//   });

//   if (chat?.title === "New Chat") {
//     await chatController.renameChat(
//       chatId,
//       content.slice(0, 30)
//     );
//   }

//   // ============================
//   // AI RESPONSE
//   // ============================

//   const response = await generateResponseAction({
//     prompt: content,
//     fileUrl,
//     fileType,
//   });

//   console.log("SEND MESSAGE =>", {
//     content,
//     fileUrl,
//     fileType,
//   });

//   // ============================
//   // ASSISTANT MESSAGE
//   // ============================

//   await controller.createMessage({
//     content: response || "No response",
//     role: "ASSISTANT",
//     chatId,
//     parentId: userMessage.id,
//   });

//   revalidatePath(`/dashboard/chat/${chatId}`);
//   revalidatePath("/dashboard");

//   return {
//     success: true,
//     response,
//   };
// }

"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { auth } from "@/auth";
import { generateResponseAction } from "@/modules/ai/actions/generate-response.action";
import { ChatController } from "@/modules/chat/controllers/chat.controller";
import { MessageController } from "../controllers/message.controller";
import { CreateMessageSchema } from "../validations/create-message.schema";
import { extractMemory } from "@/modules/memory/utils/memory-extractor";
import { MemoryController } from "@/modules/memory/controllers/memory.controller";

const controller = new MessageController();
const chatController = new ChatController();
const memoryController = new MemoryController();

async function requireUserId() {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");
  return session.user.id;
}

export async function sendMessageAction(values: unknown) {
  const parsed = CreateMessageSchema.safeParse(values);
  if (!parsed.success) {
    throw new Error(JSON.stringify(parsed.error.flatten()));
  }
  const { content, chatId, fileUrl, fileType } = parsed.data;

  const userId = await requireUserId();
  const chat = await prisma.chat.findFirst({ where: { id: chatId, userId } });
  if (!chat) throw new Error("Chat not found");

  const memory = extractMemory(content);

  // These don't depend on each other, so run them together
  const [userMessage] = await Promise.all([
    controller.createMessage({ content, chatId, role: "USER", fileUrl, fileType }),
    memory ? memoryController.saveMemory(userId, memory.key, memory.value) : null,
    chat.title === "New Chat"
      ? chatController.renameChat(chatId, content.slice(0, 30))
      : null,
  ]);

  const response = await generateResponseAction({ prompt: content, fileUrl, fileType });

  await controller.createMessage({
    content: response || "No response",
    role: "ASSISTANT",
    chatId,
    parentId: userMessage.id,
  });

  revalidatePath(`/dashboard/chat/${chatId}`);
  revalidatePath("/dashboard");

  return { success: true, response };
}