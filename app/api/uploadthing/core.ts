import { MAX_ATTACHMENTS } from "@/lib/constants";
import { getServerSession } from "@/lib/get-session";
import { prisma } from "@/lib/prisma";
import { createUploadthing, FileRouter } from "uploadthing/next";
import { UploadThingError, UTApi } from "uploadthing/server";
const f = createUploadthing();

//************************AVATAR ROUTER***************************************** */
const avatarRouter = f({
  image: { maxFileSize: "4MB" },
})
  .middleware(async () => {
    const { user } = await getServerSession();
    if (!user) throw new UploadThingError("Unauthorized");
    return { user };
  })
  .onUploadComplete(async ({ metadata, file }) => {
    const oldAvatarUrl = metadata.user.image;
    if (oldAvatarUrl) {
      const key = oldAvatarUrl.split(
        `/a/${process.env.NEXT_PUBLIC_UPLOADTHING_APP_ID}/`,
      )[1];
      await new UTApi().deleteFiles(key);
    }

    const newAvatarUrl = file.url.replace(
      "/f/",
      `/a/${process.env.NEXT_PUBLIC_UPLOADTHING_APP_ID}/`,
    );

    await prisma.user.update({
      where: { id: metadata.user.id },
      data: {
        image: newAvatarUrl,
      },
    });

    return { avatarUrl: newAvatarUrl };
  });
//************************FILE ROUTER***************************************** */
const file_document = f({
  image: { maxFileSize: "1MB", maxFileCount: MAX_ATTACHMENTS },
  video: { maxFileSize: "4MB", maxFileCount: MAX_ATTACHMENTS },
  pdf: { maxFileSize: "2MB", maxFileCount: MAX_ATTACHMENTS },
})
  .middleware(async () => {
    const { user } = await getServerSession();
    if (!user)
      throw new UploadThingError("Unauthorized. Seems your session expired");
    return { status: "ok" };
  })
  .onUploadError(({ error, fileKey }) => {
    console.error("FILE_UPLOAD_ERROR: ", { error: error.message, fileKey });
  })
  .onUploadComplete(async ({ file }) => {
    const extension = file.name.split(".").pop();
    const fileUrl = file.url.replace(
      "/f/",
      `/a/${process.env.NEXT_PUBLIC_UPLOADTHING_APP_ID}/`,
    );
    const media = await prisma.media.create({
      data: {
        fileUrl: file.url.replace(
          "/f/",
          `/a/${process.env.NEXT_PUBLIC_UPLOADTHING_APP_ID}/`,
        ),
        extension: extension!,
        title: file.name,
        mediaType:
          file.type === "application/pdf"
            ? "PDF"
            : file.type.startsWith("image")
              ? "IMAGE"
              : "VIDEO",
      },
    });
    return { fileUrl, mediaId: media.id };
  });

export const appFileRouter = {
  avatar: avatarRouter,
  fileDocumentRouter: file_document,
} satisfies FileRouter;

export type AppFileRouter = typeof appFileRouter;
