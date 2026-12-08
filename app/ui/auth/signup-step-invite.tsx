"use client";

import { useState } from "react";
import AuthInput from "./auth-input";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { sendWorkspaceInvitesAction } from "@/lib/auth/actions";

interface SignupStepInviteProps {
  onNext: () => void;
}

export default function SignupStepInvite({ onNext }: SignupStepInviteProps) {
  const [emails, setEmails] = useState(["", "", ""]);
  const [isSending, setIsSending] = useState(false);

  const addField = () => {
    setEmails((prev) => [...prev, ""]);
  };

  const updateEmail = (index: number, value: string) => {
    setEmails((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  };

  const handleSubmit = async () => {
    const filled = emails.map((e) => e.trim()).filter(Boolean);
    if (filled.length === 0) {
      onNext();
      return;
    }

    setIsSending(true);
    try {
      await sendWorkspaceInvitesAction({ emails: filled });
      onNext();
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "Failed to send invitations.";
      toast.error(msg);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div>
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-foreground">Invite your team</h1>
        <p className="text-sm text-muted mt-2">
          Start collaborating with your team.
        </p>
      </div>

      <div className="flex flex-col gap-3 mb-4">
        {emails.map((email, i) => (
          <AuthInput
            key={i}
            label={i === 0 ? "Email address" : ""}
            name={`invite-email-${i}`}
            type="email"
            placeholder="Enter an email address"
            value={email}
            onChange={(e) => updateEmail(i, e.target.value)}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={addField}
        disabled={isSending}
        className="flex items-center gap-1.5 text-sm font-medium text-accent
          mb-6 cursor-pointer bg-transparent border-none hover:opacity-80 transition-opacity disabled:opacity-50"
      >
        <Plus size={16} />
        Add more
      </button>

      <button
        type="button"
        onClick={handleSubmit}
        disabled={isSending}
        className="w-full py-2.5 px-4 rounded-(--radius-small)
          bg-accent text-accent-foreground font-medium text-sm
          hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-50"
      >
        {isSending ? "Sending invites..." : "Continue"}
      </button>
    </div>
  );
}
