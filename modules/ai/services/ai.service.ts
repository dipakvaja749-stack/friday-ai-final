
import { auth } from "@/auth";
import { GeminiProvider } from "../providers/gemini.provider";
import { GenerateResponseInput } from "../actions/generate-response.action";
import { MemoryController } from "@/modules/memory/controllers/memory.controller";

export class AIService {
  private provider = new GeminiProvider();
  private memoryController = new MemoryController();

  async generateResponse(input: GenerateResponseInput) {
    const session = await auth();

    let memoryPrompt = "";

    if (session?.user?.id) {
      memoryPrompt =
        await this.memoryController.buildMemoryPrompt(
          session.user.id
        );
    }

    const finalPrompt = `
${memoryPrompt}

Current User Message:

${input.prompt}
`;

    return this.provider.generate({
      ...input,
      prompt: finalPrompt,
    });
  }
}
