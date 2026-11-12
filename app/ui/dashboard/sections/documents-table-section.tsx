import DocumentsTable from "@/app/ui/dashboard/documents/documents-table";
import { getDocumentsAction } from "@/lib/documents/actions";
import type { DocumentResponse } from "@/lib/api/client";

export default async function DocumentsTableSection() {
  let documents: DocumentResponse[] = [];

  try {
    const data = await getDocumentsAction();
    if (data?.documents) {
      documents = data.documents;
    }
  } catch (error) {
    console.error("Error fetching documents in DocumentsTableSection:", error);
  }

  return <DocumentsTable initialDocuments={documents} />;
}
