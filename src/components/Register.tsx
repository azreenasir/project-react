import { FormEvent, useEffect, useState } from "react";
import { AuthMode } from "../types/auth";

type Props = {
  onSwitch?: (mode: AuthMode) => void;
};

export default function Register({ onSwitch }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [status, setStatus] = useState<{
    type: "error" | "success";
    message: string;
  } | null>(null);
  const [isdisabled, setIsDisabled] = useState(false);

  //disable button when input is empty
  useEffect(() => {
    if (
      email.trim() &&
      password.trim() &&
      name.trim() &&
      confirmPassword.trim()
    ) {
      setIsDisabled(false);
    } else {
      setIsDisabled(true);
    }
  }, [email, password, name, confirmPassword]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setStatus(null);

    if (!name.trim()) {
      setStatus({ type: "error", message: "Add your name to continue." });
      return;
    }

    const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    if (!emailPattern.test(email)) {
      setStatus({ type: "error", message: "Enter a valid email." });
      return;
    }

    if (password.length < 6) {
      setStatus({
        type: "error",
        message: "Password should be at least 6 characters.",
      });
      return;
    }

    if (password !== confirmPassword) {
      setStatus({
        type: "error",
        message: "Passwords do not match.",
      });
      return;
    }

    setStatus({
      type: "success",
      message: "Account created. Check your inbox to verify.",
    });
    onSwitch?.("login");
  }

  return (
    <section className="relative w-full max-w-6xl px-4 text-slate-900 dark:text-slate-100">
      <div className="relative overflow-hidden rounded-[32px] border border-slate-200/70 bg-white shadow-2xl shadow-slate-900/10 dark:border-white/10 dark:bg-white/5">
        <div className="relative grid gap-0 md:grid-cols-5">
          <div className="relative overflow-hidden bg-slate-50 px-8 py-10 md:col-span-2 md:border-b-0 md:border-r dark:border-white/5 dark:bg-white/5">
            <div className="relative flex h-full flex-col justify-between">
              <div className="space-y-4">
                <h2 className="text-3xl font-semibold text-slate-900 dark:text-white">
                  Create an account.
                </h2>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry.
                </p>
              </div>
              <div className="w-full max-w-xs">
                <img
                  src="/register_black.svg"
                  alt="Register illustration"
                  className="h-56 w-full object-contain dark:hidden"
                />
                <img
                  src="/register_white.svg"
                  alt="Register illustration"
                  className="hidden h-56 w-full object-contain dark:block"
                />
              </div>
            </div>
          </div>

          <div className="relative md:col-span-3 ">
            <div className="relative space-y-8 bg-white p-10  shadow-slate-900/8 dark:bg-white/5 dark:shadow-black/30">
              <header className="space-y-2">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-300">
                  Register
                </p>
                <p className="text-xl font-semibold text-slate-800 dark:text-white">
                  Create your account
                </p>
              </header>

              <form className="space-y-5" onSubmit={handleSubmit} noValidate>
                <div className="space-y-2">
                  <div className="text-xs text-slate-600 dark:text-slate-300">
                    <span>Name</span>
                  </div>
                  <input
                    id="name"
                    type="text"
                    placeholder="Your name"
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-500 shadow-sm transition focus:border-white focus:outline-none focus:ring-2 focus:ring-sky-400/20 dark:border-white/10 dark:bg-white/5 dark:text-slate-100 dark:placeholder:text-slate-500"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    autoComplete="name"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <div className="text-xs text-slate-600 dark:text-slate-300">
                    <span>Email</span>
                  </div>
                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-500 shadow-sm transition focus:border-white focus:outline-none focus:ring-2 focus:ring-sky-400/20 dark:border-white/10 dark:bg-white/5 dark:text-slate-100 dark:placeholder:text-slate-500"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    autoComplete="email"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <div className="text-xs text-slate-600 dark:text-slate-300">
                    <span>Password</span>
                  </div>
                  <input
                    id="password"
                    type="password"
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-500 shadow-sm transition focus:border-white focus:outline-none focus:ring-2 focus:ring-sky-400/20 dark:border-white/10 dark:bg-white/5 dark:text-slate-100 dark:placeholder:text-slate-500"
                    value={password}
                    placeholder="••••••••"
                    onChange={(event) => setPassword(event.target.value)}
                    autoComplete="new-password"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <div className="text-xs text-slate-600 dark:text-slate-300">
                    <span>Confirm Password</span>
                  </div>
                  <input
                    id="confirm-password"
                    type="password"
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-500 shadow-sm transition focus:border-white focus:outline-none focus:ring-2 focus:ring-sky-400/20 dark:border-white/10 dark:bg-white/5 dark:text-slate-100 dark:placeholder:text-slate-500"
                    value={confirmPassword}
                    placeholder="••••••••"
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    autoComplete="new-password"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="group relative w-full overflow-hidden rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/40 transition hover:-translate-y-px hover:shadow-slate-900/50 focus:outline-none focus:ring-2 focus:ring-slate-700 focus:ring-offset-2 focus:ring-offset-white disabled:cursor-not-allowed disabled:bg-transparent disabled:text-slate-400 disabled:shadow-none dark:bg-white dark:text-slate-900 dark:shadow-black/30 dark:hover:shadow-black/40 dark:focus:ring-white dark:focus:ring-offset-slate-900 dark:disabled:bg-transparent dark:disabled:text-slate-500"
                  disabled={isdisabled}
                >
                  <span className="relative flex items-center justify-center gap-2">
                    Create account
                  </span>
                </button>
              </form>

              <div>
                <p className="text-center text-sm text-slate-500 dark:text-slate-400">
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={() => onSwitch?.("login")}
                    className="font-semibold text-slate-900 hover:text-slate-700 dark:text-slate-100 dark:hover:text-slate-200"
                  >
                    Log in
                  </button>
                </p>
              </div>

              {status && (
                <div
                  className={` text-center rounded-2xl border px-4 py-3 text-sm ${
                    status.type === "error"
                      ? "border-rose-400/60 bg-rose-50 text-rose-700 dark:border-rose-400/40 dark:bg-rose-500/10 dark:text-rose-100"
                      : "border-emerald-400/60 bg-emerald-50 text-emerald-700 dark:border-emerald-400/40 dark:bg-emerald-400/10 dark:text-emerald-100"
                  }`}
                  aria-live="polite"
                >
                  {status.message}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
