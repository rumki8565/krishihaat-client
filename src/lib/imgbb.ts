const MAX_BYTES: number = 5 * 1024 * 1024;
const API_KEY: string | undefined = process.env.NEXT_PUBLIC_IMGBB_API_KEY;

// the Upload button is shown only when a key exists
export const IMGBB_ENABLED: boolean = Boolean(API_KEY);

export type UploadErrorCode = "notImage" | "tooBig" | "failed";

export class UploadError extends Error {
  public code: UploadErrorCode;

  constructor(code: UploadErrorCode) {
    super(code);
    this.code = code;
  }
}

interface ImgbbResponse {
  success?: boolean;
  data?: { url?: string; display_url?: string };
}

export async function uploadImage(file: File): Promise<string> {
  if (!API_KEY) {
    throw new UploadError("failed");
  }
  if (!file.type.startsWith("image/")) {
    throw new UploadError("notImage");
  }
  if (file.size > MAX_BYTES) {
    throw new UploadError("tooBig");
  }

  const body: FormData = new FormData();
  body.append("image", file);

  let json: ImgbbResponse;
  try {
    const response: Response = await fetch(
      `https://api.imgbb.com/1/upload?key=${encodeURIComponent(API_KEY)}`,
      { method: "POST", body },
    );
    if (!response.ok) {
      throw new UploadError("failed");
    }
    json = (await response.json()) as ImgbbResponse;
  } catch {
    throw new UploadError("failed");
  }

  const url: string | undefined = json.data?.url ?? json.data?.display_url;
  if (!json.success || !url) {
    throw new UploadError("failed");
  }
  return url;
}
