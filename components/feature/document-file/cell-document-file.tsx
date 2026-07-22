import { DocumentFileData } from "@/lib/types";

interface Props {
  documentFile: DocumentFileData;
}

export default function CellDocumentFile({ documentFile }: Props) {
  const { fileClassification, fileLocation, fileType } = documentFile;

  return (
    <div>
      <div>{fileClassification}</div>
      <div className="text-muted-foreground flex flex-col items-center flex-wrap text-xs">
        <span>{fileType}</span>
        {fileLocation && (
          <div className="flex flex-wrap items-center">
            {fileLocation.location} · Row: {fileLocation.row} · Col:{" "}
            {fileLocation.column}
          </div>
        )}
      </div>
    </div>
  );
}
