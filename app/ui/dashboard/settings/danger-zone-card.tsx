"use client";

import { useState } from "react";
import { Button, Modal } from "@heroui/react";
import { AlertTriangle, Trash2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import {
  purgeVectorsAction,
  deleteAccountAction,
} from "@/lib/settings/actions";
import { useAuthStore } from "@/lib/stores/auth";

export default function DangerZoneCard() {
  const router = useRouter();
  const logout = useAuthStore((s) => s.logout);
  const [isPurgeModalOpen, setIsPurgeModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isPurging, setIsPurging] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [confirmText, setConfirmText] = useState("");

  const handlePurge = async () => {
    setIsPurging(true);
    try {
      await purgeVectorsAction();
      setIsPurgeModalOpen(false);
      router.refresh();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to purge vector data.";
      toast.error(msg);
    } finally {
      setIsPurging(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (confirmText.toLowerCase() !== "delete") {
      toast.error("Please type 'delete' to confirm account deletion.");
      return;
    }

    setIsDeleting(true);
    try {
      await deleteAccountAction();
      logout();
      setIsDeleteModalOpen(false);
      router.replace("/login");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to delete account.";
      toast.error(msg);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <div className="rounded-2xl border border-rose-200/70 bg-white p-6 shadow-xs space-y-6">
        {/* Section Header */}
        <div className="border-b border-rose-100 pb-4">
          <h2 className="text-base font-semibold text-rose-900">
            Danger Zone
          </h2>
          <p className="text-xs text-rose-600/80 mt-0.5">
            Irreversible actions regarding your workspace documents, vector embeddings, and account data.
          </p>
        </div>

        <div className="space-y-4 text-xs divide-y divide-zinc-100">
          {/* Action 1: Purge Vectors */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
            <div className="space-y-0.5">
              <h3 className="font-semibold text-zinc-900">
                Purge All Vector Data & Embeddings
              </h3>
              <p className="text-[11px] text-zinc-500">
                Permanently removes all indexed document chunks from the vector database. Documents will need to be re-uploaded.
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onPress={() => setIsPurgeModalOpen(true)}
              className="cursor-pointer shrink-0 self-start sm:self-auto rounded-xl border border-rose-200 text-rose-700 hover:bg-rose-50 px-3.5 py-1.5 font-medium shadow-2xs"
            >
              Purge Vector Data
            </Button>
          </div>

          {/* Action 2: Delete Account */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-4">
            <div className="space-y-0.5">
              <h3 className="font-semibold text-zinc-900">
                Delete Account & Workspace
              </h3>
              <p className="text-[11px] text-zinc-500">
                Permanently deletes your account, personal workspace, API keys, and conversation history. This cannot be undone.
              </p>
            </div>
            <Button
              size="sm"
              onPress={() => {
                setConfirmText("");
                setIsDeleteModalOpen(true);
              }}
              className="cursor-pointer shrink-0 self-start sm:self-auto rounded-xl bg-rose-600 text-white hover:bg-rose-700 px-3.5 py-1.5 font-medium shadow-xs"
            >
              Delete Account
            </Button>
          </div>
        </div>
      </div>

      {/* Purge Confirmation Modal */}
      {isPurgeModalOpen && (
        <Modal.Root isOpen={isPurgeModalOpen} onOpenChange={setIsPurgeModalOpen}>
          <Modal.Backdrop isDismissable={!isPurging}>
            <Modal.Container size="sm">
              <Modal.Dialog className="rounded-3xl border border-zinc-200/80 bg-white p-6 shadow-2xl">
                <Modal.Header className="flex flex-row items-center justify-between w-full text-left pb-3 border-b border-zinc-100 pr-8">
                  <div className="flex items-center gap-2.5 text-rose-600 text-left">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-50 border border-rose-200">
                      <AlertTriangle className="h-4 w-4" />
                    </div>
                    <div className="text-left">
                      <Modal.Heading className="text-base font-semibold text-zinc-900 text-left">
                        Purge All Vectors?
                      </Modal.Heading>
                      <p className="text-xs text-zinc-500 mt-0.5 text-left">
                        This action cannot be undone.
                      </p>
                    </div>
                  </div>
                  <Modal.CloseTrigger />
                </Modal.Header>

                <Modal.Body className="py-4 text-xs text-zinc-600 space-y-2">
                  <p>
                    Are you sure you want to purge all vector embeddings?
                  </p>
                  <p className="text-zinc-400">
                    Existing chat conversations will no longer be able to reference document context until files are re-processed.
                  </p>
                </Modal.Body>

                <Modal.Footer className="flex items-center justify-end gap-2 pt-3 border-t border-zinc-100">
                  <Button
                    variant="ghost"
                    size="sm"
                    onPress={() => setIsPurgeModalOpen(false)}
                    isDisabled={isPurging}
                    className="cursor-pointer text-xs rounded-xl px-3.5 py-1.5 text-zinc-600 border-0"
                  >
                    Cancel
                  </Button>
                  <Button
                    size="sm"
                    onPress={handlePurge}
                    isDisabled={isPurging}
                    className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-rose-700 shadow-xs disabled:opacity-50"
                  >
                    {isPurging ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        <span>Purging...</span>
                      </>
                    ) : (
                      <>
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Confirm Purge</span>
                      </>
                    )}
                  </Button>
                </Modal.Footer>
              </Modal.Dialog>
            </Modal.Container>
          </Modal.Backdrop>
        </Modal.Root>
      )}

      {/* Delete Account Confirmation Modal */}
      {isDeleteModalOpen && (
        <Modal.Root isOpen={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen}>
          <Modal.Backdrop isDismissable={!isDeleting}>
            <Modal.Container size="sm">
              <Modal.Dialog className="rounded-3xl border border-zinc-200/80 bg-white p-6 shadow-2xl">
                <Modal.Header className="flex flex-row items-center justify-between w-full text-left pb-3 border-b border-zinc-100 pr-8">
                  <div className="flex items-center gap-2.5 text-rose-600 text-left">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-50 border border-rose-200">
                      <Trash2 className="h-4 w-4" />
                    </div>
                    <div className="text-left">
                      <Modal.Heading className="text-base font-semibold text-zinc-900 text-left">
                        Delete Account Permanently
                      </Modal.Heading>
                      <p className="text-xs text-zinc-500 mt-0.5 text-left">
                        Irreversible workspace deletion.
                      </p>
                    </div>
                  </div>
                  <Modal.CloseTrigger />
                </Modal.Header>

                <Modal.Body className="py-4 text-xs text-zinc-600 space-y-3">
                  <p className="leading-relaxed">
                    This will permanently delete your user profile, active API keys, and all conversation history.
                  </p>
                  <div className="space-y-1.5">
                    <label htmlFor="confirm-delete-input" className="block text-[11px] font-medium text-zinc-700">
                      Type <span className="font-semibold text-zinc-900 font-mono">delete</span> to confirm:
                    </label>
                    <input
                      id="confirm-delete-input"
                      type="text"
                      value={confirmText}
                      onChange={(e) => setConfirmText(e.target.value)}
                      placeholder="delete"
                      disabled={isDeleting}
                      className="w-full rounded-xl border border-zinc-200 bg-zinc-50/50 px-3 py-1.5 text-xs text-zinc-900 focus:border-rose-400 focus:bg-white focus:outline-hidden transition-all shadow-2xs"
                      autoFocus
                    />
                  </div>
                </Modal.Body>

                <Modal.Footer className="flex items-center justify-end gap-2 pt-3 border-t border-zinc-100">
                  <Button
                    variant="ghost"
                    size="sm"
                    onPress={() => setIsDeleteModalOpen(false)}
                    isDisabled={isDeleting}
                    className="cursor-pointer text-xs rounded-xl px-3.5 py-1.5 text-zinc-600 border-0"
                  >
                    Cancel
                  </Button>
                  <Button
                    size="sm"
                    onPress={handleDeleteAccount}
                    isDisabled={isDeleting || confirmText.toLowerCase() !== "delete"}
                    className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-rose-700 shadow-xs disabled:opacity-40"
                  >
                    {isDeleting ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        <span>Deleting...</span>
                      </>
                    ) : (
                      <span>Delete My Account</span>
                    )}
                  </Button>
                </Modal.Footer>
              </Modal.Dialog>
            </Modal.Container>
          </Modal.Backdrop>
        </Modal.Root>
      )}
    </>
  );
}
