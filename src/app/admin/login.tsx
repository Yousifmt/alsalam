"use client";

import { useState, type FormEvent } from "react";
import {
  createUserWithEmailAndPassword,
  deleteUser,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from "firebase/auth";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { Loader2 } from "lucide-react";
import { auth, db } from "@/lib/firebase";
import { latinDigits } from "@/lib/registrations";
import { cn } from "@/lib/utils";
import type { AdminCopy } from "./copy";

const FIELD =
  "h-12 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 text-start text-white outline-none transition-colors placeholder:text-white/30 hover:border-white/20 focus:border-primary/60";

type Problem = keyof AdminCopy["authErrors"];

const codeOf = (e: unknown) => (e as { code?: string }).code ?? "";

const problemOf = (code: string): Problem => {
  if (["auth/invalid-credential", "auth/wrong-password", "auth/user-not-found"].includes(code)) return "credentials";
  if (code === "auth/email-already-in-use") return "inUse";
  if (code === "auth/invalid-email" || code === "auth/missing-email") return "email";
  if (code === "auth/weak-password" || code === "auth/missing-password") return "password";
  if (code === "auth/too-many-requests") return "tooMany";
  if (code === "auth/operation-not-allowed") return "disabled";
  return "other";
};

/**
 * Creates (or finishes creating) a staff account. The security code is checked by the database
 * rules, not here: they only accept the staff record if the code matches settings/staff.
 */
async function createStaff(email: string, password: string, code: string) {
  let user: User;
  let isNew = true;
  try {
    user = (await createUserWithEmailAndPassword(auth(), email, password)).user;
  } catch (e) {
    if (codeOf(e) !== "auth/email-already-in-use") throw e;
    // An earlier attempt may have stopped half way: with the right password, finish it
    try {
      user = (await signInWithEmailAndPassword(auth(), email, password)).user;
      isNew = false;
    } catch {
      throw e;
    }
  }
  try {
    await setDoc(doc(db(), "admins", user.uid), { email: user.email, code, createdAt: serverTimestamp() });
  } catch (e) {
    // Don't leave a useless account behind after a wrong code
    if (isNew) await deleteUser(user).catch(() => signOut(auth()));
    else await signOut(auth());
    throw e;
  }
}

/** Sign in, or create a staff account with the security code. */
export function LoginForm({ t, onBusy }: { t: AdminCopy; onBusy: (creating: boolean) => void }) {
  const [creating, setCreating] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<Problem | null>(null);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setProblem(null);
    setBusy(true);
    try {
      if (creating) {
        if (!code.trim()) {
          setProblem("code");
          return;
        }
        onBusy(true); // hold the dashboard until the staff record is saved
        await createStaff(email.trim(), password, latinDigits(code.trim()));
        onBusy(false);
      } else {
        await signInWithEmailAndPassword(auth(), email.trim(), password);
      }
    } catch (err) {
      onBusy(false);
      const c = codeOf(err);
      if (c !== "permission-denied") console.warn("Staff sign-in failed", c);
      setProblem(c === "permission-denied" ? "code" : problemOf(c));
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <div className="mt-6 grid grid-cols-2 gap-1 rounded-xl border border-white/10 p-1">
        {[false, true].map((mode) => (
          <button
            key={String(mode)}
            type="button"
            aria-pressed={creating === mode}
            onClick={() => {
              setCreating(mode);
              setProblem(null);
            }}
            className={cn(
              "h-9 rounded-lg text-sm",
              creating === mode ? "bg-primary font-semibold text-[#170b02]" : "text-white/70 hover:text-white"
            )}
          >
            {mode ? t.createAccount : t.signIn}
          </button>
        ))}
      </div>

      <form onSubmit={submit} className="mt-4 space-y-3">
        <input
          type="email"
          required
          dir="ltr"
          autoComplete="username"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t.email}
          aria-label={t.email}
          className={FIELD}
        />
        <input
          type="password"
          required
          minLength={6}
          dir="ltr"
          autoComplete={creating ? "new-password" : "current-password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder={t.password}
          aria-label={t.password}
          className={FIELD}
        />
        {creating && (
          <input
            type="password"
            name="security-code"
            required
            dir="ltr"
            autoComplete="off"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder={t.securityCode}
            aria-label={t.securityCode}
            className={FIELD}
          />
        )}
        {problem && (
          <p role="alert" className="rounded-xl bg-red-500/10 p-3 text-sm text-red-300 ring-1 ring-red-500/30">
            {t.authErrors[problem]}
          </p>
        )}
        <button
          type="submit"
          disabled={busy}
          className="btn-glow inline-flex h-12 w-full items-center justify-center gap-2 rounded-full font-semibold disabled:opacity-70"
        >
          {busy && <Loader2 className="h-5 w-5 animate-spin" />}
          {creating ? t.createAccount : t.signIn}
        </button>
      </form>
    </>
  );
}
