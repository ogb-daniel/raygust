import ApiKeysTable from "@/app/ui/dashboard/api-keys/api-keys-table";
import { listApiKeysAction } from "@/lib/api-keys/actions";
import type { APIKeyResponse } from "@/lib/api/client";

export default async function ApiKeysTableSection() {
  let apiKeys: APIKeyResponse[] = [];

  try {
    const data = await listApiKeysAction();
    if (Array.isArray(data)) {
      apiKeys = data;
    }
  } catch (error) {
    console.error("Error fetching API keys in ApiKeysTableSection:", error);
  }

  return <ApiKeysTable initialApiKeys={apiKeys} />;
}
