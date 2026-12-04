"use client";

import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { COUNTRY_CODE, latinDigits } from "@/lib/registrations";
import { cn } from "@/lib/utils";

// The phone field of the registration form and the contact form: Bahrain's code is fixed on
// the left, and only the 8 digits after it are typed. The form's value is those 8 digits.

/** Keeps only the digits of the local number: letters and symbols can't be typed or pasted in. */
function localDigits(value: string) {
  let digits = latinDigits(value).replace(/\D/g, "");
  // A pasted or auto-filled full number: drop the country code, it is already shown
  if (digits.length > 8) digits = digits.replace(/^(00)?973/, "");
  return digits.slice(0, 8);
}

type Props = Omit<ComponentPropsWithoutRef<"input">, "onChange" | "className"> & {
  onChange: (digits: string) => void;
  /** Extra classes for the box around the code and the number */
  className?: string;
};

export const PhoneInput = forwardRef<HTMLInputElement, Props>(function PhoneInput({ onChange, className, ...props }, ref) {
  return (
    // Always left to right: the fixed code first, then the number
    <div
      dir="ltr"
      className={cn(
        "flex h-14 overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] transition-[border-color,box-shadow] duration-300 hover:border-white/20 focus-within:border-primary/70 focus-within:shadow-[0_0_24px_-8px_rgba(245,130,31,0.7)] focus-within:ring-1 focus-within:ring-primary/40",
        className
      )}
    >
      <span className="grid select-none place-items-center border-r border-white/10 bg-white/[0.05] px-4 font-medium tabular-nums text-white/70">
        {COUNTRY_CODE}
      </span>
      <input
        {...props}
        ref={ref}
        type="tel"
        inputMode="numeric"
        pattern="[0-9]*"
        autoComplete="tel-national"
        enterKeyHint="next"
        onChange={(e) => onChange(localDigits(e.target.value))}
        className="min-w-0 flex-1 bg-transparent px-4 text-base tabular-nums tracking-wider text-white outline-none"
      />
    </div>
  );
});
