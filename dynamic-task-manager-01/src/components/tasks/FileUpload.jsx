import { useRef, useState } from "react";

import {
  UploadCloud,
  Image as ImageIcon,
  FileText,
  File,
  X,
  Download,
  AlertCircle,
  Eye,
} from "lucide-react";

import { prepareAttachment } from "../../utils/fileStorage";

const ACCEPTED_FILES = ".jpg,.jpeg,.png,.gif,.webp,.svg,.pdf,.doc,.docx";

const MAX_TOTAL_SIZE = 3 * 1024 * 1024;

function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getFileIcon(type) {
  if (type.startsWith("image/")) return ImageIcon;

  if (type === "application/pdf") return FileText;

  if (type.includes("word") || type.includes("msword")) {
    return File;
  }

  return FileText;
}

export default function FileUpload({
  taskId,
  attachments = [],
  onAddAttachment,
  onRemoveAttachment,
  pendingMode = false,
  onPendingAttachmentsChange,
}) {
  const inputRef = useRef(null);

  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  // HANDLE FILE UPLOAD
  async function handleFiles(files) {
    const selectedFiles = Array.from(files);

    if (!selectedFiles.length) return;

    setError("");
    setUploading(true);

    try {
      if (pendingMode) {
        // NEW TASK: Store attachments temporarily
        if (!onPendingAttachmentsChange) {
          throw new Error("Attachment form handler is missing.");
        }

        const newAttachments = [];

        let totalSize = attachments.reduce(
          (total, item) => total + item.size,
          0,
        );

        for (const file of selectedFiles) {
          if (totalSize + file.size > MAX_TOTAL_SIZE) {
            setError("Total attachment limit of 3 MB exceeded.");
            break;
          }

          const attachment = await prepareAttachment(file);

          newAttachments.push(attachment);

          totalSize += file.size;
        }

        if (newAttachments.length > 0) {
          onPendingAttachmentsChange([...attachments, ...newAttachments]);
        }
      } else {
        // EXISTING TASK: Save attachment directly
        if (!taskId || !onAddAttachment) {
          throw new Error("Task attachment handler is missing.");
        }

        for (const file of selectedFiles) {
          const result = await onAddAttachment(taskId, file);

          if (!result?.success) {
            setError(`${file.name}: ${result?.error || "Upload failed."}`);
          }
        }
      }
    } catch (error) {
      console.error("File upload failed:", error);

      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong while uploading files.",
      );
    } finally {
      setUploading(false);

      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  }

  // DRAG AND DROP
  function handleDrop(event) {
    event.preventDefault();
    setIsDragging(false);

    handleFiles(event.dataTransfer.files);
  }

  function handleDragOver(event) {
    event.preventDefault();
    setIsDragging(true);
  }

  function handleDragLeave(event) {
    event.preventDefault();
    setIsDragging(false);
  }

  // REMOVE ATTACHMENT
  function handleRemove(attachmentId) {
    if (pendingMode) {
      onPendingAttachmentsChange(
        attachments.filter((item) => item.id !== attachmentId),
      );
    } else if (taskId && onRemoveAttachment) {
      onRemoveAttachment(taskId, attachmentId);
    }
  }

  // PREVIEW ATTACHMENT
  function openFile(attachment) {
    if (attachment.type.includes("word")) {
      setError("Download the Word document to view it.");
      return;
    }

    const newWindow = window.open();

    if (!newWindow) {
      setError("Please allow pop-ups to preview files.");
      return;
    }

    if (attachment.type.startsWith("image/")) {
      const image = newWindow.document.createElement("img");

      image.src = attachment.data;
      image.alt = attachment.name;

      Object.assign(image.style, {
        maxWidth: "100%",
        maxHeight: "100%",
        objectFit: "contain",
        display: "block",
        margin: "auto",
      });

      newWindow.document.body.appendChild(image);
    } else if (attachment.type === "application/pdf") {
      const frame = newWindow.document.createElement("iframe");

      frame.src = attachment.data;

      Object.assign(frame.style, {
        width: "100%",
        height: "100vh",
        border: "none",
      });

      newWindow.document.body.appendChild(frame);
    }
  }

  return (
    <div className="file-upload">
      {/* HEADER */}
      <div className="file-upload-heading">
        <div>
          <h3>Attachments</h3>
          <p>Add images, PDFs or Word documents</p>
        </div>

        <span className="attachment-count">{attachments.length} files</span>
      </div>

      {/* DROP ZONE */}
      <div
        className={`drop-zone ${isDragging ? "dragging" : ""}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            inputRef.current?.click();
          }
        }}
      >
        <div className="upload-icon">
          <UploadCloud size={30} />
        </div>

        <h4>
          {isDragging
            ? "Drop your files here"
            : "Drag and drop your files here"}
        </h4>

        <p>or click to browse files</p>

        <span className="supported-formats">
          JPG, PNG, GIF, WEBP, PDF, DOC, DOCX
        </span>

        <input
          ref={inputRef}
          type="file"
          accept={ACCEPTED_FILES}
          multiple
          hidden
          onChange={(event) => handleFiles(event.target.files)}
        />
      </div>

      {/* UPLOADING */}
      {uploading && <p className="upload-status">Uploading files...</p>}

      {/* ERROR */}
      {error && (
        <div className="upload-error">
          <AlertCircle size={17} />

          <span>{error}</span>

          <button
            type="button"
            onClick={() => setError("")}
            aria-label="Dismiss error"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* ATTACHMENT LIST */}
      {attachments.length > 0 && (
        <div className="attachment-list">
          <h4>Uploaded files</h4>

          {attachments.map((attachment) => {
            const Icon = getFileIcon(attachment.type);

            return (
              <div className="attachment-item" key={attachment.id}>
                <div className="attachment-preview">
                  {attachment.type.startsWith("image/") ? (
                    <img src={attachment.data} alt={attachment.name} />
                  ) : (
                    <Icon size={25} />
                  )}
                </div>

                <div className="attachment-info">
                  <span title={attachment.name}>{attachment.name}</span>

                  <small>{formatFileSize(attachment.size)}</small>
                </div>

                <div className="attachment-actions">
                  <button
                    type="button"
                    title="Preview file"
                    onClick={() => openFile(attachment)}
                  >
                    <Eye size={17} />
                  </button>

                  <a
                    href={attachment.data}
                    download={attachment.name}
                    title="Download file"
                  >
                    <Download size={17} />
                  </a>

                  <button
                    type="button"
                    title="Remove attachment"
                    onClick={() => handleRemove(attachment.id)}
                  >
                    <X size={17} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
