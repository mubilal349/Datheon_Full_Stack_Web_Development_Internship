const MAX_FILE_SIZE = 1 * 1024 * 1024; // 1 MB per file

const ALLOWED_EXTENSIONS = [
  "jpg",
  "jpeg",
  "png",
  "gif",
  "webp",
  "svg",
  "pdf",
  "doc",
  "docx",
];

const ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
  "image/svg+xml",
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

// Convert File into Base64
export function convertFileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result !== "string") {
        reject(new Error("Unable to convert file."));
        return;
      }

      resolve(reader.result);
    };

    reader.onerror = () => {
      reject(new Error("File reading failed."));
    };

    reader.onabort = () => {
      reject(new Error("File reading was cancelled."));
    };

    reader.readAsDataURL(file);
  });
}

// Validate uploaded file
export function validateFile(file) {
  if (!(file instanceof File)) {
    return "Invalid file.";
  }

  if (!file.size) {
    return "Empty files are not allowed.";
  }

  const extension = file.name.split(".").pop().toLowerCase();

  if (!ALLOWED_EXTENSIONS.includes(extension)) {
    return "Unsupported file format.";
  }

  if (!ALLOWED_TYPES.includes(file.type)) {
    return "Invalid file type.";
  }

  if (file.size > MAX_FILE_SIZE) {
    return "File size must not exceed 1 MB.";
  }

  return null;
}

// Prepare attachment for LocalStorage
export async function prepareAttachment(file) {
  const error = validateFile(file);

  if (error) {
    throw new Error(error);
  }

  const base64Data = await convertFileToBase64(file);

  return {
    id: crypto.randomUUID(),
    name: file.name,
    type: file.type,
    size: file.size,
    data: base64Data,
    uploadedAt: new Date().toISOString(),
  };
}

// Check whether a file is an image
export function isImageFile(file) {
  return file.type.startsWith("image/");
}

// Check whether a file is a PDF
export function isPdfFile(file) {
  return file.type === "application/pdf";
}

// Check whether a file is a Word document
export function isWordFile(file) {
  return (
    file.type === "application/msword" ||
    file.type ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  );
}

// Format file size
export function formatFileSize(bytes) {
  if (bytes < 1024) {
    return `${bytes} B`;
  }

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
