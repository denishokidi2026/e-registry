import { Media } from "@/lib/generated/prisma/client";
import { Attachment } from "@/lib/types";
import ky from "ky";

export const singleMediaToAttachment = async (
  media: Media | undefined,
): Promise<Attachment> => {
  if (!media) {
    return {
      file: new File([], ""),
      isUploading: false,
    };
  }
  const res = await ky(media.fileUrl);
  const blob = await res.blob();

  const file = new File([blob], media.title || "file", {
    type: blob.type,
  });

  return {
    file,
    isUploading: false,
    extension: media.extension,
    mediaId: media.id,
  };
};

export const multipleMediaToAttachments = async (
  media: Media[],
): Promise<Attachment[]> => {
  if (!media.length) return [];
  return Promise.all(media.map(async (m) => await singleMediaToAttachment(m)));
};
