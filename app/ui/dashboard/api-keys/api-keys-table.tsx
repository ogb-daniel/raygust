"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Table, Button, Modal } from "@heroui/react";
import {
  Key,
  Search,
  X,
  Check,
  Trash2,
  AlertTriangle,
  Loader2,
  Copy,
  Plus,
} from "lucide-react";
import type { APIKeyResponse } from "@/lib/api/client";
import { revokeApiKeyAction } from "@/lib/api-keys/actions";
import CreateApiKeyModal from "./create-api-key-modal";
import { toast } from "sonner";

interface ApiKeysTableProps {
  initialApiKeys: APIKeyResponse[];
}

export default function ApiKeysTable({ initialApiKeys }: ApiKeysTableProps) {
  const router = useRouter();
  const [apiKeys, setApiKeys] = useState<APIKeyResponse[]>(initialApiKeys);
  const [searchQuery, setSearchQuery] = useState("");
  const [keyToRevoke, setKeyToRevoke] = useState<APIKeyResponse | null>(null);
  const [isRevoking, setIsRevoking] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  // Filter keys by search query
  const filteredKeys = useMemo(() => {
    if (!searchQuery.trim()) return apiKeys;
    const q = searchQuery.toLowerCase().trim();
    return apiKeys.filter(
      (k) =>
        k.name.toLowerCase().includes(q) ||
        k.id.toLowerCase().includes(q),
    );
  }, [apiKeys, searchQuery]);

  const isSingle = filteredKeys.length <= 1;

  const handleCopyId = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId((curr) => (curr === id ? null : curr));
    }, 2000);
  };

  const handleConfirmRevoke = async () => {
    if (!keyToRevoke) return;

    setIsRevoking(true);
    try {
      await revokeApiKeyAction(keyToRevoke.id);
      setApiKeys((prev) => prev.filter((k) => k.id !== keyToRevoke.id));
      setKeyToRevoke(null);
      router.refresh();
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "Failed to revoke API key. Please try again.";
      toast.error(msg);
    } finally {
      setIsRevoking(false);
    }
  };

  const handleKeyCreated = (newKey: APIKeyResponse) => {
    setApiKeys((prev) => [newKey, ...prev.filter((k) => k.id !== newKey.id)]);
    router.refresh();
  };

  return (
    <div className="flex flex-col rounded-2xl border border-zinc-200/80 bg-white shadow-xs overflow-hidden">
      {/* Top Search Bar */}
      <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between border-b border-zinc-100">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search API keys by name or ID..."
            className="w-full rounded-xl border border-zinc-200 bg-zinc-50/50 pl-9 pr-8 py-1.5 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white focus:outline-hidden transition-all shadow-2xs"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 cursor-pointer p-0.5"
              aria-label="Clear search"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-zinc-400 tabular-nums select-none">
            {apiKeys.length} {apiKeys.length === 1 ? "key total" : "keys total"}
          </span>
        </div>
      </div>

      {/* Content Area */}
      {apiKeys.length === 0 ? (
        // Empty State: No keys at all
        <div className="flex flex-col items-center justify-center py-16 px-4 text-center select-none">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-100/90 border border-zinc-200/70 text-zinc-500 mb-3 shadow-2xs">
            <Key className="h-6 w-6 text-zinc-600" />
          </div>
          <p className="text-base font-semibold text-zinc-900">
            No API keys yet
          </p>
          <p className="text-xs text-zinc-500 max-w-sm mt-1 mb-5 leading-relaxed">
            Generate a secret key to authenticate your applications with the Raygust Python SDK and API.
          </p>
          <Button
            size="sm"
            onPress={() => setIsCreateOpen(true)}
            className="cursor-pointer inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800 transition-all shadow-xs"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Create Secret Key</span>
          </Button>
        </div>
      ) : filteredKeys.length === 0 ? (
        // Filtered Empty State: Search yielded no matches
        <div className="flex flex-col items-center justify-center py-12 px-4 text-center select-none">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-100 text-zinc-400 mb-2">
            <Search className="h-5 w-5" />
          </div>
          <p className="text-sm font-semibold text-zinc-800">
            No matching API keys
          </p>
          <p className="text-xs text-zinc-400 mt-0.5 mb-3">
            No keys match &ldquo;{searchQuery}&rdquo;.
          </p>
          <Button
            variant="ghost"
            size="sm"
            onPress={() => setSearchQuery("")}
            className="cursor-pointer text-xs font-medium text-accent hover:underline border-0"
          >
            Clear search
          </Button>
        </div>
      ) : (
        // Plain Table matching HeroUI Light Theme
        <Table
          className={`w-full bg-transparent! p-0! rounded-none! [&_td]:rounded-none! [&_th]:rounded-none! ${
            isSingle ? "[&_td]:border-b-0!" : ""
          }`}
        >
          <Table.ScrollContainer className="bg-transparent!">
            <Table.Content aria-label="API Keys List" className="bg-transparent!">
              <Table.Header className="bg-transparent! border-b! border-zinc-100!">
                <Table.Column
                  isRowHeader
                  className="py-3 px-4 text-left text-xs font-semibold text-zinc-400 uppercase tracking-wider bg-transparent! after:hidden"
                >
                  Key Name
                </Table.Column>
                <Table.Column className="py-3 px-4 text-left text-xs font-semibold text-zinc-400 uppercase tracking-wider bg-transparent! after:hidden">
                  Key Identifier
                </Table.Column>
                <Table.Column className="py-3 px-4 text-left text-xs font-semibold text-zinc-400 uppercase tracking-wider bg-transparent! after:hidden">
                  Status
                </Table.Column>
                <Table.Column className="py-3 px-4 text-right text-xs font-semibold text-zinc-400 uppercase tracking-wider bg-transparent! after:hidden">
                  Actions
                </Table.Column>
              </Table.Header>
              <Table.Body>
                {filteredKeys.map((key) => {
                  const isCopied = copiedId === key.id;

                  return (
                    <Table.Row
                      key={key.id}
                      className={`group ${
                        isSingle ? "border-b-0" : "border-b border-zinc-100"
                      } transition-colors hover:bg-zinc-50/70 bg-transparent!`}
                    >
                      {/* Name Cell */}
                      <Table.Cell
                        className={`py-3.5 px-4 bg-transparent! ${
                          isSingle
                            ? "border-b-0!"
                            : "border-b border-zinc-100/80"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-zinc-100 text-zinc-600 border border-zinc-200/60 shadow-2xs">
                            <Key className="h-4 w-4" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-zinc-900 group-hover:text-zinc-950">
                              {key.name}
                            </p>
                          </div>
                        </div>
                      </Table.Cell>

                      {/* Key Identifier Cell */}
                      <Table.Cell
                        className={`py-3.5 px-4 bg-transparent! ${
                          isSingle
                            ? "border-b-0!"
                            : "border-b border-zinc-100/80"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <code className="font-mono text-xs text-zinc-600 bg-zinc-100/80 px-2 py-0.5 rounded-md border border-zinc-200/60 select-all">
                            rg_live_••••••••{key.id.slice(0, 4)}
                          </code>
                          <button
                            type="button"
                            onClick={() => handleCopyId(key.id)}
                            title="Copy Key ID"
                            className="cursor-pointer inline-flex items-center gap-1 rounded-md p-1 text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 transition-colors"
                          >
                            {isCopied ? (
                              <Check className="h-3.5 w-3.5 text-emerald-600" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                          </button>
                        </div>
                      </Table.Cell>

                      {/* Status Cell */}
                      <Table.Cell
                        className={`py-3.5 px-4 bg-transparent! ${
                          isSingle
                            ? "border-b-0!"
                            : "border-b border-zinc-100/80"
                        }`}
                      >
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200/80 bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                          <Check className="h-3 w-3 stroke-[2.5]" />
                          Active
                        </span>
                      </Table.Cell>

                      {/* Actions Cell */}
                      <Table.Cell
                        className={`py-3.5 px-4 text-right bg-transparent! ${
                          isSingle
                            ? "border-b-0!"
                            : "border-b border-zinc-100/80"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setKeyToRevoke(key)}
                          title="Revoke API Key"
                          className="cursor-pointer inline-flex items-center justify-center h-8 w-8 rounded-lg text-zinc-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </Table.Cell>
                    </Table.Row>
                  );
                })}
              </Table.Body>
            </Table.Content>
          </Table.ScrollContainer>
        </Table>
      )}

      {/* Revoke Confirmation Modal */}
      {keyToRevoke && (
        <Modal.Root
          isOpen={!!keyToRevoke}
          onOpenChange={(open) => !open && !isRevoking && setKeyToRevoke(null)}
        >
          <Modal.Backdrop isDismissable={!isRevoking}>
            <Modal.Container size="sm">
              <Modal.Dialog className="rounded-3xl border border-zinc-200/80 bg-white p-6 shadow-2xl">
                <Modal.Header className="flex flex-row items-center justify-between w-full text-left pb-3 border-b border-zinc-100 pr-8">
                  <div className="flex items-center gap-3 text-left">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-50 border border-rose-200 text-rose-600">
                      <AlertTriangle className="h-5 w-5" />
                    </div>
                    <div className="text-left">
                      <Modal.Heading className="text-base font-semibold text-zinc-900 text-left">
                        Revoke API Key
                      </Modal.Heading>
                      <p className="text-xs text-zinc-500 mt-0.5 text-left">
                        This action cannot be undone.
                      </p>
                    </div>
                  </div>
                </Modal.Header>

                <Modal.Body className="py-4 text-xs text-zinc-600 space-y-2">
                  <p>
                    Are you sure you want to revoke{" "}
                    <strong className="text-zinc-900 font-semibold">
                      &ldquo;{keyToRevoke.name}&rdquo;
                    </strong>
                    ?
                  </p>
                  <p className="text-zinc-400">
                    Any application, integration, or script using this key will immediately lose access.
                  </p>
                </Modal.Body>

                <Modal.Footer className="flex items-center justify-end gap-2 pt-3 border-t border-zinc-100">
                  <Button
                    variant="outline"
                    size="sm"
                    onPress={() => setKeyToRevoke(null)}
                    isDisabled={isRevoking}
                    className="cursor-pointer rounded-xl border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50 shadow-2xs"
                  >
                    Cancel
                  </Button>
                  <Button
                    size="sm"
                    onPress={handleConfirmRevoke}
                    isDisabled={isRevoking}
                    className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700 transition-all shadow-xs disabled:opacity-40"
                  >
                    {isRevoking ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        <span>Revoking...</span>
                      </>
                    ) : (
                      <span>Revoke Key</span>
                    )}
                  </Button>
                </Modal.Footer>
              </Modal.Dialog>
            </Modal.Container>
          </Modal.Backdrop>
        </Modal.Root>
      )}

      {/* Create Key Modal from Table Empty State */}
      <CreateApiKeyModal
        isOpen={isCreateOpen}
        onOpenChange={setIsCreateOpen}
        onSuccess={handleKeyCreated}
      />
    </div>
  );
}
