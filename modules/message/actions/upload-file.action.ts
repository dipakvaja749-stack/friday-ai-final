

// "use server";

// import cloudinary from "@/app/lib/cloudinary";

// export async function uploadFileAction(file: File) {
//   console.log("🚀 uploadFileAction started");

//   try {
//     // 1. Basic file information
//     console.log("📁 File received:", {
//       name: file.name,
//       type: file.type,
//       size: file.size,
//       sizeInMB: (file.size / 1024 / 1024).toFixed(2),
//     });

//     if (!file || file.size === 0) {
//       throw new Error("Invalid or empty file");
//     }

//     // 2. Detect file type
//     const isPdf = file.type === "application/pdf";
//     const isImage = file.type.startsWith("image/");

//     console.log("🔍 File type detection:", {
//       isPdf,
//       isImage,
//       mimeType: file.type,
//     });

//     // 3. Allow only images and PDFs
//     if (!isPdf && !isImage) {
//       throw new Error("Only image and PDF files are allowed");
//     }

//     // 4. Convert File → Buffer
//     console.log("🔄 Converting file to buffer...");

//     const bytes = await file.arrayBuffer();
//     const buffer = Buffer.from(bytes);

//     console.log("✅ Buffer created:", {
//       bufferSize: buffer.length,
//     });

//     // 5. Upload to Cloudinary
//     console.log("☁️ Starting Cloudinary upload...", {
//       folder: "friday-ai",
//       resource_type: isPdf ? "raw" : "image",
//     });

//     return await new Promise<{
//       fileUrl: string;
//       fileType: "image" | "pdf";
//     }>((resolve, reject) => {
//       const stream = cloudinary.uploader.upload_stream(
//         {
//           folder: "friday-ai",
//           resource_type: isPdf ? "raw" : "image",
//         },

//         (error, result) => {
//           // Cloudinary error
//           if (error) {
//             console.error("❌ Cloudinary Upload Error:", error);
//             reject(error);
//             return;
//           }

//           // No result
//           if (!result) {
//             console.error("❌ Cloudinary returned no result");
//             reject(new Error("Cloudinary returned no result"));
//             return;
//           }

//           // Success
//           console.log("✅ Cloudinary Upload Success:", {
//             public_id: result.public_id,
//             secure_url: result.secure_url,
//             resource_type: result.resource_type,
//             format: result.format,
//             bytes: result.bytes,
//           });

//           resolve({
//             fileUrl: result.secure_url,
//             fileType: isPdf ? "pdf" : "image",
//           });
//         }
//       );

//       // Stream error
//       stream.on("error", (error) => {
//         console.error("❌ Cloudinary Stream Error:", error);
//         reject(error);
//       });

//       // Send buffer to Cloudinary
//       console.log("📤 Sending buffer to Cloudinary...");

//       stream.end(buffer);
//     });
//   } catch (error) {
//     console.error("❌ Upload File Action Error:", error);

//     if (error instanceof Error) {
//       console.error("Error message:", error.message);
//       console.error("Error stack:", error.stack);
//     }

//     throw error;
//   }
// }
"use server";

import cloudinary from "@/app/lib/cloudinary";
import { auth } from "@/auth";

export async function uploadFileAction(file: File) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  if (!file || file.size === 0) throw new Error("Invalid or empty file");
  if (file.size > 4 * 1024 * 1024) throw new Error("File must be under 4 MB");

  const isPdf = file.type === "application/pdf";
  if (!isPdf && !file.type.startsWith("image/")) {
    throw new Error("Only image and PDF files are allowed");
  }

  const buffer = Buffer.from(await file.arrayBuffer());

  return new Promise<{ fileUrl: string; fileType: "image" | "pdf" }>(
    (resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: "friday-ai", resource_type: isPdf ? "raw" : "image" },
        (error, result) => {
          if (error || !result) {
            console.error("Cloudinary upload error:", error);
            reject(error ?? new Error("Cloudinary returned no result"));
            return;
          }
          resolve({ fileUrl: result.secure_url, fileType: isPdf ? "pdf" : "image" });
        }
      );
      stream.end(buffer);
    }
  );
}