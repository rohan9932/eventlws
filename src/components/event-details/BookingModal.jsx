import { useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { useForm } from "react-hook-form";
import { LoadingSpinner } from "../common/LoadingSpinner";
import { useAuth } from "../../hooks/useAuth";

export default function BookingModal({
  isOpen,
  onClose,
  event,
  onConfirmPayment,
}) {
  const handleClose = useCallback(() => {
    onClose();
  }, [onClose]);

  const { user } = useAuth();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      cardHolder: user.name,
      billingCountry: "BD",
      cardNumber: "4242 4242 4242 4242",
      cardExpiry: "12/28",
      cardCvc: "884",
      billingZip: "1209",
      note: "",
    },
  });

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleClose]);

  if (!isOpen || !event) return null;

  const priceNum = Number(event.price) || 0;
  const priceDisplay = priceNum === 0 ? "Free" : `$${priceNum.toFixed(2)}`;

  const onSubmit = (data) => {
    onConfirmPayment({
      card_holder_name: data.cardHolder,
      card_number: data.cardNumber.replace(/[\s-]/g, ""),
      exp_date: data.cardExpiry,
      cvc: data.cardCvc,
      billing_postal_code: data.billingZip,
      billing_country: data.billingCountry,
      note: data.note,
    });
    reset();
  };

  return createPortal(
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md overflow-y-auto p-4 flex items-center justify-center transition-all animate-in fade-in duration-200"
      onClick={handleClose}
    >
      <div
        className="relative bg-[#171825] rounded-[2rem] shadow-2xl max-w-lg w-full p-5 sm:p-6 border border-white/10 my-auto max-h-[92vh] overflow-y-auto animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Subtle Glows */}
        <div className="absolute -top-12 -right-12 w-36 h-36 bg-[#d4f831]/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-12 -left-12 w-36 h-36 bg-[#7c5cfc]/15 rounded-full blur-2xl pointer-events-none" />

        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#d4f831]/10 text-[#d4f831] flex items-center justify-center text-sm font-bold border border-[#d4f831]/20 shrink-0">
              💳
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black uppercase text-white font-display leading-tight">
                Confirm Seat Booking
              </h3>
              <p className="text-[10px] text-slate-400">
                Stripe 256-bit Encrypted Checkout
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-[#d4f831]/15 text-[#d4f831] border border-[#d4f831]/30">
              Total: {priceDisplay}
            </span>
            <button
              type="button"
              onClick={handleClose}
              className="w-7 h-7 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white flex items-center justify-center transition border border-white/5 text-xs font-bold cursor-pointer"
              title="Close"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Compact Event Strip */}
        <div className="mt-3 px-3 py-2 rounded-xl bg-[#0e0f17] border border-white/5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="px-1.5 py-0.5 rounded text-[8px] font-black uppercase bg-[#7c5cfc]/20 text-[#7c5cfc] shrink-0">
              Pass
            </span>
            <span className="text-[11px] font-bold text-slate-200 truncate">
              {event.title}
            </span>
          </div>
          <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wider bg-[#d4f831]/10 text-[#d4f831] border border-[#d4f831]/20">
            <span>Standard Pass ({priceDisplay})</span>
          </span>
        </div>

        {/* Stripe Input Fields Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="mt-3 space-y-2.5">
          {/* Row 1: Name on Card & Country */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label
                htmlFor="cardHolder"
                className="block text-[10px] font-bold uppercase tracking-wider text-slate-300 mb-1"
              >
                Name on Card <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                id="cardHolder"
                {...register("cardHolder", {
                  required: "Cardholder name is required",
                })}
                className={`w-full text-xs bg-[#0e0f17] border rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none transition ${
                  errors.cardHolder
                    ? "border-rose-500 focus:border-rose-500"
                    : "border-white/10 focus:border-[#d4f831]"
                }`}
              />
              {errors.cardHolder && (
                <p className="text-rose-400 text-[10px] mt-0.5">
                  {errors.cardHolder.message}
                </p>
              )}
            </div>
            <div>
              <label
                htmlFor="billingCountry"
                className="block text-[10px] font-bold uppercase tracking-wider text-slate-300 mb-1"
              >
                Billing Country <span className="text-rose-400">*</span>
              </label>
              <select
                id="billingCountry"
                {...register("billingCountry")}
                className="w-full text-xs bg-[#0e0f17] border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#d4f831] focus:ring-1 focus:ring-[#d4f831] transition"
              >
                <option value="BD">Bangladesh</option>
                <option value="US">United States</option>
                <option value="GB">United Kingdom</option>
                <option value="CA">Canada</option>
                <option value="DE">Germany</option>
                <option value="SG">Singapore</option>
                <option value="IN">India</option>
              </select>
            </div>
          </div>

          {/* Row 2: Card Information */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label
                htmlFor="cardNumber"
                className="text-[10px] font-bold uppercase tracking-wider text-slate-300"
              >
                Card Information <span className="text-rose-400">*</span>
              </label>
              <div className="flex items-center gap-1">
                <span className="px-1 py-0.2 rounded bg-[#0e0f17] border border-[#d4f831]/40 text-[8px] font-black text-[#d4f831]">
                  VISA
                </span>
                <span className="px-1 py-0.2 rounded bg-[#0e0f17] border border-white/10 text-[8px] font-black text-slate-400">
                  MC
                </span>
                <span className="px-1 py-0.2 rounded bg-[#0e0f17] border border-white/10 text-[8px] font-black text-slate-400">
                  AMEX
                </span>
              </div>
            </div>

            <div className="relative">
              <input
                type="text"
                id="cardNumber"
                {...register("cardNumber", {
                  required: "Card number is required",
                  validate: (val) => {
                    const clean = val.replace(/[\s-]/g, "");
                    return (
                      (/^\d{12,19}$/.test(clean)) ||
                      "Card number must be 12 to 19 digits"
                    );
                  },
                })}
                maxLength={19}
                className={`w-full font-mono text-xs bg-[#0e0f17] border rounded-xl px-3 py-2 pl-9 pr-8 text-white placeholder-slate-500 focus:outline-none tracking-wider transition ${
                  errors.cardNumber
                    ? "border-rose-500 focus:border-rose-500"
                    : "border-white/10 focus:border-[#d4f831]"
                }`}
              />
              <div className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#d4f831]">
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                  />
                </svg>
              </div>
              <span
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500"
                title="Protected by 256-bit encryption"
              >
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </span>
            </div>
            {errors.cardNumber && (
              <p className="text-rose-400 text-[10px] mt-0.5">
                {errors.cardNumber.message}
              </p>
            )}
          </div>

          {/* Row 3: Expiry, CVC, Postal Code */}
          <div className="grid grid-cols-3 gap-2.5">
            <div>
              <label
                htmlFor="cardExpiry"
                className="block text-[10px] font-bold uppercase tracking-wider text-slate-300 mb-1"
              >
                Expiry <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                id="cardExpiry"
                placeholder="MM/YY"
                {...register("cardExpiry", {
                  required: "Required",
                  pattern: {
                    value: /^(0[1-9]|1[0-2])\/\d{2}$/,
                    message: "MM/YY format",
                  },
                })}
                maxLength={5}
                className={`w-full font-mono text-xs bg-[#0e0f17] border rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none tracking-wider transition ${
                  errors.cardExpiry
                    ? "border-rose-500 focus:border-rose-500"
                    : "border-white/10 focus:border-[#d4f831]"
                }`}
              />
              {errors.cardExpiry && (
                <p className="text-rose-400 text-[10px] mt-0.5">
                  {errors.cardExpiry.message}
                </p>
              )}
            </div>
            <div>
              <label
                htmlFor="cardCvc"
                className="block text-[10px] font-bold uppercase tracking-wider text-slate-300 mb-1"
              >
                CVC / CVV <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                id="cardCvc"
                placeholder="123"
                {...register("cardCvc", {
                  required: "Required",
                  pattern: {
                    value: /^\d{3,4}$/,
                    message: "3-4 digits",
                  },
                })}
                maxLength={4}
                className={`w-full font-mono text-xs bg-[#0e0f17] border rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none tracking-widest transition ${
                  errors.cardCvc
                    ? "border-rose-500 focus:border-rose-500"
                    : "border-white/10 focus:border-[#d4f831]"
                }`}
              />
              {errors.cardCvc && (
                <p className="text-rose-400 text-[10px] mt-0.5">
                  {errors.cardCvc.message}
                </p>
              )}
            </div>
            <div>
              <label
                htmlFor="billingZip"
                className="block text-[10px] font-bold uppercase tracking-wider text-slate-300 mb-1"
              >
                Postal Code <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                id="billingZip"
                placeholder="1209"
                {...register("billingZip", {
                  required: "Required",
                })}
                className={`w-full text-xs bg-[#0e0f17] border rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none transition ${
                  errors.billingZip
                    ? "border-rose-500 focus:border-rose-500"
                    : "border-white/10 focus:border-[#d4f831]"
                }`}
              />
              {errors.billingZip && (
                <p className="text-rose-400 text-[10px] mt-0.5">
                  {errors.billingZip.message}
                </p>
              )}
            </div>
          </div>

          {/* Participant Note */}
          <div>
            <label
              htmlFor="note"
              className="block text-[10px] font-bold uppercase tracking-wider text-slate-300 mb-1"
            >
              Participant Note (Optional)
            </label>
            <input
              type="text"
              id="note"
              {...register("note")}
              placeholder="e.g. Dietary requirements or learning goals"
              className="w-full text-xs bg-[#0e0f17] border border-white/10 rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-[#d4f831] transition"
            />
          </div>

          {/* Footer & Actions */}
          <div className="pt-2 border-t border-white/5 flex items-center justify-between gap-3">
            <span className="text-[10px] text-slate-400 flex items-center gap-1">
              <svg
                className="w-3.5 h-3.5 text-emerald-400 shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
              <span>Powered by Stripe</span>
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleClose}
                className="px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                id="submitPaymentBtn"
                disabled={isSubmitting}
                className="px-5 py-2.5 rounded-full bg-[#d4f831] hover:bg-[#c5ea24] text-[#0e0f17] font-black text-xs uppercase tracking-wider transition shadow-lg shadow-[#d4f831]/15 flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <LoadingSpinner size="sm" />
                    <span>Processing Payment...</span>
                  </>
                ) : (
                  <>
                    <span>Pay {priceDisplay} & Confirm</span>
                    <span className="w-3.5 h-3.5 rounded-full bg-[#0e0f17]/15 flex items-center justify-center text-[10px] font-bold">
                      ↗
                    </span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}
