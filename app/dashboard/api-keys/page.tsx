import ApiKeysHeader from "@/app/ui/dashboard/api-keys/api-keys-header";

export default function ApiKeysPage() {
  return (
    <div className="flex flex-col space-y-6">
      {/* Component 1: Header & Create Key Modal */}
      <ApiKeysHeader />

      {/* Component 2 Placeholder: Table */}
      <div className="rounded-2xl border border-dashed border-zinc-200 bg-white p-12 text-center">
        <p className="text-sm font-medium text-zinc-700">
          API Keys Table (Component 2)
        </p>
        <p className="mt-1 text-xs text-zinc-400">
          Component 1 (Header & Create Modal) is ready for review. Click &ldquo;Create Key&rdquo; above to test.
        </p>
      </div>
    </div>
  );
}
