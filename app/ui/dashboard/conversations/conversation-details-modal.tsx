"use client";

import { Modal, Button } from "@heroui/react";
import {
  MessageSquare,
  Calendar,
  Layers,
  Clock,
} from "lucide-react";
import type { ConversationSession } from "@/lib/stores/conversations";

interface ConversationDetailsModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  conversation: ConversationSession | null;
}

function formatDate(isoString?: string): string {
  if (!isoString) return "N/A";
  try {
    const d = new Date(isoString);
    return d.toLocaleString([], {
      dateStyle: "medium",
      timeStyle: "short",
    });
  } catch {
    return isoString;
  }
}

export default function ConversationDetailsModal({
  isOpen,
  onOpenChange,
  conversation,
}: ConversationDetailsModalProps) {
  if (!conversation) return null;

  return (
    <Modal.Root isOpen={isOpen} onOpenChange={onOpenChange}>
      <Modal.Backdrop>
        <Modal.Container size="md">
          <Modal.Dialog className="rounded-3xl border border-zinc-200/80 bg-white p-6 shadow-2xl">
            {/* Header */}
            <Modal.Header className="flex flex-row items-center justify-between w-full text-left pb-4 border-b border-zinc-100 pr-8">
              <div className="flex items-center gap-3 text-left">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-zinc-700">
                  <MessageSquare className="h-4 w-4" />
                </div>
                <div className="text-left">
                  <Modal.Heading className="text-base font-semibold tracking-tight text-zinc-900 text-left">
                    Chat Details
                  </Modal.Heading>
                  <p className="text-xs text-zinc-500 text-left">
                    Information about this conversation.
                  </p>
                </div>
              </div>
              <Modal.CloseTrigger />
            </Modal.Header>

            {/* Body */}
            <Modal.Body className="py-5 space-y-4 text-xs">
              {/* Title & Status */}
              <div className="rounded-2xl border border-zinc-100 bg-zinc-50/70 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-zinc-500 font-medium">Chat Name</span>
                  <span className="font-semibold text-zinc-900 truncate max-w-[200px]">
                    {conversation.title}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-zinc-500 font-medium">Messages</span>
                  <span className="inline-flex items-center gap-1 rounded-md bg-zinc-100 px-2 py-0.5 font-semibold text-zinc-800">
                    <Layers className="h-3 w-3 text-zinc-500" />
                    {conversation.messages.length}
                  </span>
                </div>
              </div>

              {/* Timestamps */}
              <div className="rounded-2xl border border-zinc-100 bg-white p-4 space-y-2.5">
                <div className="flex items-center justify-between text-zinc-600">
                  <span className="flex items-center gap-1.5 text-zinc-400">
                    <Calendar className="h-3.5 w-3.5" />
                    Created
                  </span>
                  <span>{formatDate(conversation.createdAt)}</span>
                </div>
                <div className="flex items-center justify-between text-zinc-600">
                  <span className="flex items-center gap-1.5 text-zinc-400">
                    <Clock className="h-3.5 w-3.5" />
                    Last Active
                  </span>
                  <span>{formatDate(conversation.updatedAt)}</span>
                </div>
              </div>
            </Modal.Body>

            {/* Footer */}
            <Modal.Footer className="flex justify-end pt-3 border-t border-zinc-100">
              <Button
                variant="outline"
                size="sm"
                onPress={() => onOpenChange(false)}
                className="cursor-pointer rounded-xl border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50 shadow-2xs"
              >
                Close
              </Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal.Root>
  );
}
