"use client";

import * as React from "react";
import { Mic, PhoneOff } from "lucide-react";
import type { RetellClient, WebCallSession } from "retell-client-js-sdk";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type Status = "idle" | "connecting" | "live" | "error";

/** Hard stop in the browser, as a backstop to the limit set on the Retell agent. */
const MAX_CALL_MS = 3 * 60 * 1000;

export const voiceDemoReady = Boolean(site.retellKey && site.retellAgentId);

let clientPromise: Promise<RetellClient> | null = null;
/** The SDK is only downloaded when someone is about to call. */
function getClient() {
  clientPromise ??= import("retell-client-js-sdk").then((m) => new m.RetellClient({ key: site.retellKey }));
  return clientPromise;
}

type Grecaptcha = { ready: (cb: () => void) => void; execute: (key: string, o: { action: string }) => Promise<string> };

/** A fresh reCAPTCHA v3 token, if a site key is configured. */
async function recaptchaToken(): Promise<string | undefined> {
  const key = site.recaptchaSiteKey;
  if (!key) return undefined;
  const w = window as unknown as { grecaptcha?: Grecaptcha };
  if (!w.grecaptcha) {
    await new Promise<void>((resolve, reject) => {
      const s = document.createElement("script");
      s.src = `https://www.google.com/recaptcha/api.js?render=${key}`;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error("reCAPTCHA failed to load"));
      document.head.appendChild(s);
    });
  }
  const g = w.grecaptcha!;
  await new Promise<void>((resolve) => g.ready(resolve));
  return g.execute(key, { action: "demo_call" });
}

/**
 * Starts a real voice call with the AI receptionist in the browser.
 * Renders `fallback` instead until the Retell key and agent are configured.
 */
export function DemoCallButton({
  business,
  niche,
  variant = "outline",
  className,
  fallback = null,
}: {
  business: string;
  niche: string;
  variant?: "primary" | "outline";
  className?: string;
  fallback?: React.ReactNode;
}) {
  const call = React.useRef<WebCallSession | null>(null);
  const timer = React.useRef(0);
  const [status, setStatus] = React.useState<Status>("idle");

  const end = React.useCallback(() => {
    window.clearTimeout(timer.current);
    const c = call.current;
    call.current = null;
    void c?.end().catch(() => {});
  }, []);

  React.useEffect(() => end, [end]); // hang up if the visitor leaves the page

  if (!voiceDemoReady) return <>{fallback}</>;

  async function toggle() {
    if (call.current) {
      end();
      setStatus("idle");
      return;
    }
    setStatus("connecting");
    try {
      const [client, token] = await Promise.all([getClient(), recaptchaToken()]);
      const session = client.createWebCall({
        agent_id: site.retellAgentId,
        retell_llm_dynamic_variables: { business_name: business, niche },
        ...(token ? { recaptchaToken: token } : {}),
        hooks: {
          onStatus: (s) => {
            if (s === "live") setStatus("live");
          },
          onEnd: () => {
            if (call.current === session) {
              call.current = null;
              window.clearTimeout(timer.current);
              setStatus("idle");
            }
          },
          onError: () => {
            if (call.current === session) {
              call.current = null;
              window.clearTimeout(timer.current);
              setStatus("error");
            }
          },
        },
      });
      call.current = session;
      timer.current = window.setTimeout(() => {
        end();
        setStatus("idle");
      }, MAX_CALL_MS);
    } catch {
      call.current = null;
      setStatus("error");
    }
  }

  const live = status === "live";
  return (
    <span className={cn("inline-flex flex-col items-center gap-2", className)}>
      <Button
        type="button"
        variant={live ? "outline" : variant}
        onClick={toggle}
        onPointerEnter={() => void getClient()}
        onFocus={() => void getClient()}
        aria-pressed={status !== "idle" && status !== "error"}
        className={cn("w-full", live && "border-rose-400/60 text-rose-200")}
      >
        {live ? <PhoneOff aria-hidden="true" className="h-4 w-4" /> : <Mic aria-hidden="true" className={cn("h-4 w-4", status === "connecting" && "ring-wiggle")} />}
        {live ? "End call" : status === "connecting" ? "Connecting…" : "Talk to the AI receptionist"}
      </Button>
      <span role="status" className={cn("text-[0.8rem]", status === "error" ? "text-danger" : "text-ink-3")}>
        {status === "error"
          ? "Couldn't start the call. Please allow the microphone and try again."
          : live
            ? "You're live. Just start talking."
            : "Uses your microphone. You'll be speaking to an AI."}
      </span>
    </span>
  );
}
