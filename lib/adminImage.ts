/**
 * Preparing a picture the client picked, in the browser, before it is
 * committed.
 *
 * Phone photographs are routinely 4000px and several megabytes. Committing
 * those would bloat the repository and slow every visitor down, so each one is
 * scaled to fit the largest box the site ever draws and re-encoded as JPEG —
 * the same treatment the existing photography got on the command line.
 */

export const MAX_EDGE = 1600;
export const QUALITY = 0.72;
export const UPLOAD_DIR = "public/photos/uploads";

export type PreparedImage = {
  /** Where it will live in the repository. */
  path: string;
  /** What the site will reference it by. */
  src: string;
  /** JPEG bytes, base64, ready for the git blob API. */
  base64: string;
  /** A blob URL so the editor can show it before it is saved. */
  localUrl: string;
  bytes: number;
};

function slug(name: string) {
  return (
    name
      .replace(/\.[^.]+$/, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 48) || "photo"
  );
}

export async function prepareImage(file: File): Promise<PreparedImage> {
  if (!file.type.startsWith("image/")) {
    throw new Error("That file is not a picture. Choose a JPG, PNG or WebP.");
  }

  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("This browser could not process the picture.");
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close?.();

  const blob: Blob = await new Promise((resolve, reject) => {
    canvas.toBlob(
      b => (b ? resolve(b) : reject(new Error("The picture could not be converted."))),
      "image/jpeg",
      QUALITY,
    );
  });

  const buffer = await blob.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  let binary = "";
  // chunked, because spreading a megabyte of bytes into one call overflows the stack
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }

  const name = `${slug(file.name)}-${Date.now().toString(36)}.jpg`;
  return {
    path: `${UPLOAD_DIR}/${name}`,
    src: `/photos/uploads/${name}`,
    base64: btoa(binary),
    localUrl: URL.createObjectURL(blob),
    bytes: blob.size,
  };
}
