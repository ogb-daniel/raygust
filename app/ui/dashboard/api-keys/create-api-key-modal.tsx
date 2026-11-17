"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Modal, Button } from "@heroui/react";
import {
  Key,
  Copy,
  Check,
  AlertTriangle,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { createApiKeyAction } from "@/lib/api-keys/actions";
import type { APIKeyResponse } from "@/lib/api/client";
import { toast } from "sonner";

interface CreateApiKeyModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSuccess?: (key: APIKeyResponse) => void;
}

export default function CreateApiKeyModal({
  isOpen,
  onOpenChange,
  onSuccess,
}: CreateApiKeyModalProps) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createdKey, setCreatedKey] = useState<APIKeyResponse | null>(null);
  const [isCopied, setIsCopied] = useState(false);

  const handleClose = () => {
    if (!isCreating) {
      if (createdKey) {
        router.refresh();
      }
      setName("");
      setError(null);
      setCreatedKey(null);
      setIsCopied(false);
      onOpenChange(false);
    }
  };

  const handleCreate = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError("Please provide a name for this API key.");
      return;
    }

    setIsCreating(true);
    setError(null);

    try {
      const response = await createApiKeyAction({ name: trimmed });
      setCreatedKey(response);
      onSuccess?.(response);
      router.refresh();
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "Failed to create API key. Please try again.";
      setError(msg);
      toast.error(msg);
    } finally {
      setIsCreating(false);
    }
  };

  const handleCopyKey = () => {
    if (createdKey?.raw_key) {
      navigator.clipboard.writeText(createdKey.raw_key);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  return (
    <Modal.Root isOpen={isOpen} onOpenChange={handleClose}>
      <Modal.Backdrop isDismissable={!isCreating}>
        <Modal.Container size="md">
          <Modal.Dialog className="rounded-3xl border border-zinc-200/80 bg-white p-6 shadow-2xl">
            {/* Header */}
            <Modal.Header className="flex flex-row items-center justify-between w-full text-left pb-4 border-b border-zinc-100 pr-8">
              <div className="flex items-center gap-3 text-left">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-zinc-700">
                  <Key className="h-4 w-4" />
                </div>
                <div className="text-left">
                  <Modal.Heading className="text-base font-semibold tracking-tight text-zinc-900 text-left">
                    {createdKey ? "Save Secret Key" : "Create Secret Key"}
                  </Modal.Heading>
                  <p className="text-xs text-zinc-500 text-left">
                    {createdKey
                      ? "Store this key safely. It will not be shown again."
                      : "Generate an API key to connect your applications."}
                  </p>
                </div>
              </div>
              <Modal.CloseTrigger />
            </Modal.Header>

            {/* Body */}
            <Modal.Body className="py-5 space-y-4 text-xs">
              {!createdKey ? (
                // Step 1: Form View
                <form onSubmit={handleCreate} className="space-y-4">
                  {error && (
                    <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-700">
                      <AlertTriangle className="h-4 w-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <label
                      htmlFor="api-key-name"
                      className="block text-xs font-semibold text-zinc-800"
                    >
                      Key Name
                    </label>
                    <input
                      id="api-key-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      disabled={isCreating}
                      placeholder="e.g. Python Backend, Staging CLI"
                      className="w-full rounded-xl border border-zinc-200 bg-zinc-50/50 px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white focus:outline-hidden transition-all shadow-2xs"
                      autoFocus
                    />
                    <p className="text-[11px] text-zinc-400 leading-relaxed">
                      A clear name helps you identify where this key is being used.
                    </p>
                  </div>
                </form>
              ) : (
                // Step 2: Revealed Key View
                <div className="space-y-4">
                  {/* Security Notice */}
                  <div className="flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-900">
                    <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                    <p className="leading-relaxed">
                      Please copy your secret key now. For your security, you will not be able to view it again once you close this dialog.
                    </p>
                  </div>

                  {/* Copyable Key Box */}
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-semibold text-zinc-600 uppercase tracking-wider block">
                      Secret Key
                    </span>
                    <div className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50/80 p-2.5">
                      <code className="flex-1 font-mono text-xs text-zinc-900 select-all break-all px-1">
                        {createdKey.raw_key}
                      </code>
                      <button
                        type="button"
                        onClick={handleCopyKey}
                        className="cursor-pointer inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50 transition-colors shadow-2xs shrink-0"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-600" />
                            <span className="text-emerald-700">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-zinc-500" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </Modal.Body>

            {/* Footer */}
            <Modal.Footer className="flex items-center justify-end gap-2 pt-3 border-t border-zinc-100">
              {!createdKey ? (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    onPress={handleClose}
                    isDisabled={isCreating}
                    className="cursor-pointer rounded-xl border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50 shadow-2xs"
                  >
                    Cancel
                  </Button>
                  <Button
                    size="sm"
                    onPress={() => handleCreate()}
                    isDisabled={isCreating || !name.trim()}
                    className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800 transition-all shadow-xs disabled:opacity-40"
                  >
                    {isCreating ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        <span>Creating...</span>
                      </>
                    ) : (
                      <span>Create Secret Key</span>
                    )}
                  </Button>
                </>
              ) : (
                <Button
                  size="sm"
                  onPress={handleClose}
                  className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-5 py-2 text-xs font-semibold text-white hover:bg-zinc-800 transition-all shadow-xs"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Done</span>
                </Button>
              )}
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal.Root>
  );
}
