
import { AIService } from "../services/ai.service";
import { GenerateResponseInput } from "../actions/generate-response.action";

export class AIController {
  private service = new AIService();

  async generateResponse(input: GenerateResponseInput) {
    return this.service.generateResponse(input);
  }
}