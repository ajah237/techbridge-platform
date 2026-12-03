import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ShieldCheck, Lock, AlertTriangle, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { getMfaLockoutState, verifyAdminMfaCode } from "@/integrations/supabase/localBackend";

interface MfaChallengeProps {
  open: boolean;
  onVerified: () => void;
  onCancel: () => void;
}

/**
 * Hardened Step-up MFA dialog for the System Admin Dashboard (/admin):
 * - Uses a rock-solid native numeric 6-digit PIN input (works cleanly on all desktop & mobile browsers + paste + Enter).
 * - Verifies the 6-digit Admin Security PIN against a salted SHA-256 hash.
 * - Enforces a 15-minute brute-force lockout after 5 failed attempts with a live countdown banner.
 * - Grants an unforgeable in-memory cryptographic session token that expires on tab close or 30m inactivity.
 */
export const MfaChallenge = ({ open, onVerified, onCancel }: MfaChallengeProps) => {
  const { user } = useAuth();
  const [code, setCode] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lockout, setLockout] = useState(() => getMfaLockoutState(user?.id));
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setCode("");
      const currentLockout = getMfaLockoutState(user?.id);
      setLockout(currentLockout);
      if (currentLockout.locked) {
        const mins = Math.max(1, Math.ceil(currentLockout.remainingMs / 60000));
        setErrorMsg(`Too many failed PIN attempts. Admin MFA is locked for ${mins} more minute(s).`);
      } else {
        setErrorMsg(null);
      }
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open, user?.id]);

  // Live lockout countdown refresh while modal is open
  useEffect(() => {
    if (!open || !lockout.locked) return;
    const timer = window.setInterval(() => {
      const next = getMfaLockoutState(user?.id);
      setLockout(next);
      if (!next.locked) {
        setErrorMsg(null);
      } else {
        const mins = Math.max(1, Math.ceil(next.remainingMs / 60000));
        setErrorMsg(`Too many failed PIN attempts. Admin MFA is locked for ${mins} more minute(s).`);
      }
    }, 5_000);
    return () => window.clearInterval(timer);
  }, [open, lockout.locked, user?.id]);

  const verify = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleaned = code.replace(/\D/g, "").slice(0, 6);
    if (cleaned.length !== 6) return;

    setLoading(true);
    const res = verifyAdminMfaCode(cleaned, user?.id, user?.email);
    setLoading(false);
    setLockout(getMfaLockoutState(user?.id));

    if (!res.ok) {
      setErrorMsg(res.error || "Invalid 6-digit Admin Security PIN.");
      toast.error(res.error || "Invalid 6-digit Admin Security PIN.");
      setCode("");
      window.setTimeout(() => inputRef.current?.focus(), 40);
      return;
    }

    toast.success("Admin MFA verified (active for 30 minutes of activity).");
    onVerified();
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onCancel()}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="mx-auto mb-2 h-11 w-11 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <DialogTitle className="text-center text-xl font-heading">
            Admin Multi-Factor Verification
          </DialogTitle>
          <DialogDescription className="text-center">
            Enter your <strong>6-digit Admin Security PIN</strong> to unlock the System Admin Dashboard for{" "}
            <span className="font-medium text-foreground">{user?.email}</span>.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={verify} className="space-y-5 pt-2">
          <div className="space-y-3">
            <div className="relative">
              <Input
                ref={inputRef}
                type={showPin ? "text" : "password"}
                inputMode="numeric"
                pattern="[0-9]{6}"
                autoComplete="one-time-code"
                maxLength={6}
                disabled={lockout.locked || loading}
                placeholder="• • • • • •"
                aria-label="6-digit Admin Security PIN"
                value={code}
                onChange={(e) => {
                  const digits = e.target.value.replace(/\D/g, "").slice(0, 6);
                  setCode(digits);
                  if (errorMsg && !lockout.locked) setErrorMsg(null);
                }}
                className="h-14 text-center font-mono text-2xl font-bold tracking-[0.5em] pr-11"
              />
              <button
                type="button"
                onClick={() => setShowPin((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-1"
                aria-label={showPin ? "Hide PIN" : "Show PIN"}
                tabIndex={-1}
              >
                {showPin ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            {/* 6-slot visual indicator */}
            <div className="flex justify-center gap-2" aria-hidden>
              {[0, 1, 2, 3, 4, 5].map((idx) => (
                <span
                  key={idx}
                  className={`h-2 w-8 rounded-full transition-colors ${
                    idx < code.length ? "bg-primary" : "bg-muted"
                  }`}
                />
              ))}
            </div>
          </div>

          {errorMsg && (
            <div className="rounded-lg bg-destructive/10 border border-destructive/30 p-3 text-xs text-destructive flex items-start gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="rounded-lg bg-muted/50 border border-border/60 p-3 text-xs text-muted-foreground space-y-1">
            <div className="flex items-center gap-1.5 font-medium text-foreground">
              <Lock className="h-3.5 w-3.5 text-primary" />
              Cryptographic MFA &amp; Brute-Force Protection
            </div>
            <p>
              Protected by SHA-256 PIN verification, a 5-attempt / 15-minute brute-force lockout, and automatic
              30-minute inactivity &amp; tab-close session lock.
            </p>
          </div>

          <div className="flex gap-2 justify-end">
            <Button type="button" variant="ghost" onClick={onCancel} disabled={loading}>
              Return to Site
            </Button>
            <Button
              type="submit"
              disabled={loading || lockout.locked || code.length !== 6}
              className="bg-gradient-primary text-primary-foreground"
            >
              {loading ? "Verifying…" : lockout.locked ? "Temporarily Locked" : "Unlock Admin Dashboard"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default MfaChallenge;
