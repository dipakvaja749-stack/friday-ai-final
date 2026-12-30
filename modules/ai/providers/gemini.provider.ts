


// import axios from "axios";
// import { GenerateResponseInput } from "../actions/generate-response.action";

// const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;

// const OPENROUTER_URL =
//   "https://openrouter.ai/api/v1/chat/completions";

// const MODEL = "openrouter/free";

// export class GeminiProvider {
//   async generate({
//     prompt,
//     fileUrl,
//     fileType,
//   }: GenerateResponseInput) {
//     try {
//       if (!OPENROUTER_API_KEY) {
//         throw new Error("OPENROUTER_API_KEY is not defined");
//       }

//       // =========================
//       // TEXT ONLY
//       // =========================
//       if (!fileUrl) {
//         const response = await axios.post(
//           OPENROUTER_URL,
//           {
//             model: MODEL,
//             max_tokens: 2000,
//             messages: [
//               {
//                 role: "user",
//                 content: prompt,
//               },
//             ],
//           },
//           {
//             headers: {
//               Authorization: `Bearer ${OPENROUTER_API_KEY}`,
//               "Content-Type": "application/json",
//             },
//           }
//         );

//         return (
//           response.data?.choices?.[0]?.message?.content ??
//           "No response"
//         );
//       }

//       // =========================
//       // IMAGE
//       // =========================
//       if (fileType === "image") {
//         const imageResponse = await axios.get(fileUrl, {
//           responseType: "arraybuffer",
//         });

//         const base64 = Buffer.from(
//           imageResponse.data
//         ).toString("base64");

//         const mimeType =
//           imageResponse.headers["content-type"] ||
//           "image/jpeg";

//         const response = await axios.post(
//           OPENROUTER_URL,
//           {
//             model: MODEL,
//             max_tokens: 2000,
//             messages: [
//               {
//                 role: "user",
//                 content: [
//                   {
//                     type: "text",
//                     text: prompt,
//                   },
//                   {
//                     type: "image_url",
//                     image_url: {
//                       url: `data:${mimeType};base64,${base64}`,
//                     },
//                   },
//                 ],
//               },
//             ],
//           },
//           {
//             headers: {
//               Authorization: `Bearer ${OPENROUTER_API_KEY}`,
//               "Content-Type": "application/json",
//             },
//           }
//         );

//         return (
//           response.data?.choices?.[0]?.message?.content ??
//           "No response"
//         );
//       }

//       // =========================
//       // PDF
//       // =========================
//       if (fileType === "pdf") {
//         const pdfResponse = await axios.get(fileUrl, {
//           responseType: "arraybuffer",
//         });

//         const base64 = Buffer.from(
//           pdfResponse.data
//         ).toString("base64");

//         const response = await axios.post(
//           OPENROUTER_URL,
//           {
//             model: MODEL,
//             max_tokens: 2000,
//             messages: [
//               {
//                 role: "user",
//                 content: [
//                   {
//                     type: "text",
//                     text: prompt,
//                   },
//                   {
//                     type: "file",
//                     file: {
//                       filename: "document.pdf",
//                       file_data: `data:application/pdf;base64,${base64}`,
//                     },
//                   },
//                 ],
//               },
//             ],
//           },
//           {
//             headers: {
//               Authorization: `Bearer ${OPENROUTER_API_KEY}`,
//               "Content-Type": "application/json",
//             },
//           }
//         );

//         return (
//           response.data?.choices?.[0]?.message?.content ??
//           "No response"
//         );
//       }

//       return "Unsupported file type.";
//     } catch (error: unknown) {
//       if (axios.isAxiosError(error)) {
//         console.error(
//           "OpenRouter failed:",
//           error.response?.data ?? error.message
//         );
//       } else if (error instanceof Error) {
//         console.error(
//           "OpenRouter failed:",
//           error.message
//         );
//       } else {
//         console.error(
//           "OpenRouter failed:",
//           error
//         );
//       }

//       return "AI response generation failed.";
//     }
//   }
// }

import axios from "axios";
import { GenerateResponseInput } from "../actions/generate-response.action";

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";

// Tried in order: fast paid Gemini first, then the free router
const MODELS = ["google/gemini-3.1-flash-lite", "openrouter/free"];

export class GeminiProvider {
  async generate({ prompt, fileUrl, fileType }: GenerateResponseInput) {
    try {
      if (!OPENROUTER_API_KEY) {
        throw new Error("OPENROUTER_API_KEY is not defined");
      }

      // Send the file's URL, so our server doesn't download and re-encode it
      let content: unknown = prompt;
      if (fileUrl) {
        if (fileType === "image") {
          content = [
            { type: "text", text: prompt },
            { type: "image_url", image_url: { url: fileUrl } },
          ];
        } else if (fileType === "pdf") {
          content = [
            { type: "text", text: prompt },
            { type: "file", file: { filename: "document.pdf", file_data: fileUrl } },
          ];
        } else {
          return "Unsupported file type.";
        }
      }

      for (const model of MODELS) {
        try {
          const response = await axios.post(
            OPENROUTER_URL,
            {
              model,
              max_tokens: 2000,
              ...(model.startsWith("google/") && { reasoning: { effort: "minimal" } }),
              messages: [{ role: "user", content }],
            },
            {
              headers: { Authorization: `Bearer ${OPENROUTER_API_KEY}` },
              timeout: 60_000,
            }
          );

          const text = response.data?.choices?.[0]?.message?.content;
          if (text) return text;
          console.warn(`${model} returned no text`, response.data?.error);
        } catch (error) {
          // Limit reached, no credits, model down: try the next one
          console.warn(
            `${model} failed:`,
            axios.isAxiosError(error) ? error.response?.data ?? error.message : error
          );
        }
      }

      return "AI response generation failed.";
    } catch (error) {
      console.error(
        "OpenRouter failed:",
        axios.isAxiosError(error) ? error.response?.data ?? error.message : error
      );
      return "AI response generation failed.";
    }
  }
}