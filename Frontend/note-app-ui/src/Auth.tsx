    // import { useState } from "react";

    // interface AuthProps {
    // onLoginSuccess: (token: string) => void;
    // }

    // interface LoginForm {
    // email: string;
    // password: string;
    // }

    // interface SignupForm {
    // username: string;
    // email: string;
    // password: string;
    // }

    // interface FormErrors {
    // username?: string;
    // email?: string;
    // password?: string;
    // }

    // // ── Login ──────────────────────────────────────────────
    // function Login({
    // onSwitch,
    // onLoginSuccess,
    // }: {
    // onSwitch: () => void;
    // onLoginSuccess: (token: string) => void;
    // }) {
    // const [form, setForm] = useState<LoginForm>({ email: "", password: "" });
    // const [errors, setErrors] = useState<FormErrors>({});
    // const [apiError, setApiError] = useState("");
    // const [loading, setLoading] = useState(false);

    // const validate = (): boolean => {
    //     const errs: FormErrors = {};
    //     if (!form.email.trim()) errs.email = "Email is required.";
    //     else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    //     errs.email = "Enter a valid email.";
    //     if (!form.password) errs.password = "Password is required.";
    //     setErrors(errs);
    //     return Object.keys(errs).length === 0;
    // };

    // const handleSubmit = async (e: React.FormEvent) => {
    //     e.preventDefault();
    //     if (!validate()) return;
    //     setApiError("");
    //     setLoading(true);
    //     try {
    //     const res = await fetch("http://localhost:8081/auth/login", {
    //         method: "POST",
    //         headers: { "Content-Type": "application/json" },
    //         body: JSON.stringify(form),
    //     });
    //     const data = await res.json();
    //     if (!res.ok) {
    //         setApiError(data.message || "Login failed.");
    //         return;
    //     }
    //     // Adjust field name to match your backend response (e.g. data.token or data.accessToken)
    //     const jwt: string = data.token ?? data.accessToken ?? data.jwt;
    //     if (!jwt) { setApiError("No token received from server."); return; }
    //     onLoginSuccess(jwt);
    //     } catch {
    //     setApiError("Network error. Is the server running?");
    //     } finally {
    //     setLoading(false);
    //     }
    // };

    // return (
    //     <div>
    //     <h2>Login</h2>
    //     <form onSubmit={handleSubmit} noValidate>
    //         <div>
    //         <label>Email</label><br />
    //         <input
    //             type="email"
    //             value={form.email}
    //             onChange={(e) => setForm({ ...form, email: e.target.value })}
    //         />
    //         {errors.email && <p style={{ color: "red", fontSize: 12 }}>{errors.email}</p>}
    //         </div>
    //         <br />
    //         <div>
    //         <label>Password</label><br />
    //         <input
    //             type="password"
    //             value={form.password}
    //             onChange={(e) => setForm({ ...form, password: e.target.value })}
    //         />
    //         {errors.password && <p style={{ color: "red", fontSize: 12 }}>{errors.password}</p>}
    //         </div>
    //         <br />
    //         {apiError && <p style={{ color: "red" }}>{apiError}</p>}
    //         <button type="submit" disabled={loading}>
    //         {loading ? "Logging in…" : "Login"}
    //         </button>
    //     </form>
    //     <p>
    //         Don't have an account?{" "}
    //         <button onClick={onSwitch}>Sign up</button>
    //     </p>
    //     </div>
    // );
    // }

    // // ── Signup ─────────────────────────────────────────────
    // function Signup({
    // onSwitch,
    // onLoginSuccess,
    // }: {
    // onSwitch: () => void;
    // onLoginSuccess: (token: string) => void;
    // }) {
    // const [form, setForm] = useState<SignupForm>({ username: "", email: "", password: "" });
    // const [errors, setErrors] = useState<FormErrors>({});
    // const [apiError, setApiError] = useState("");
    // const [loading, setLoading] = useState(false);

    // const validate = (): boolean => {
    //     const errs: FormErrors = {};
    //     if (!form.username.trim()) errs.username = "Username is required.";
    //     if (!form.email.trim()) errs.email = "Email is required.";
    //     else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    //     errs.email = "Enter a valid email.";
    //     if (!form.password) errs.password = "Password is required.";
    //     else if (form.password.length < 6) errs.password = "Min 6 characters.";
    //     setErrors(errs);
    //     return Object.keys(errs).length === 0;
    // };

    // const handleSubmit = async (e: React.FormEvent) => {
    //     e.preventDefault();
    //     if (!validate()) return;
    //     setApiError("");
    //     setLoading(true);
    //     try {
    //     const res = await fetch("http://localhost:8081/auth/signup", {
    //         method: "POST",
    //         headers: { "Content-Type": "application/json" },
    //         body: JSON.stringify(form),
    //     });
    //     const data = await res.json();
    //     if (!res.ok) {
    //         setApiError(data.message || "Signup failed.");
    //         return;
    //     }
    //     // If signup returns a token, log user in directly
    //     const jwt: string = data.token ?? data.accessToken ?? data.jwt;
    //     if (jwt) {
    //         onLoginSuccess(jwt);
    //     } else {
    //         // Otherwise, switch to login
    //         onSwitch();
    //     }
    //     } catch {
    //     setApiError("Network error. Is the server running?");
    //     } finally {
    //     setLoading(false);
    //     }
    // };

    // return (
    //     <div>
    //     <h2>Sign Up</h2>
    //     <form onSubmit={handleSubmit} noValidate>
    //         <div>
    //         <label>Username</label><br />
    //         <input
    //             type="text"
    //             value={form.username}
    //             onChange={(e) => setForm({ ...form, username: e.target.value })}
    //         />
    //         {errors.username && <p style={{ color: "red", fontSize: 12 }}>{errors.username}</p>}
    //         </div>
    //         <br />
    //         <div>
    //         <label>Email</label><br />
    //         <input
    //             type="email"
    //             value={form.email}
    //             onChange={(e) => setForm({ ...form, email: e.target.value })}
    //         />
    //         {errors.email && <p style={{ color: "red", fontSize: 12 }}>{errors.email}</p>}
    //         </div>
    //         <br />
    //         <div>
    //         <label>Password</label><br />
    //         <input
    //             type="password"
    //             value={form.password}
    //             onChange={(e) => setForm({ ...form, password: e.target.value })}
    //         />
    //         {errors.password && <p style={{ color: "red", fontSize: 12 }}>{errors.password}</p>}
    //         </div>
    //         <br />
    //         {apiError && <p style={{ color: "red" }}>{apiError}</p>}
    //         <button type="submit" disabled={loading}>
    //         {loading ? "Signing up…" : "Sign Up"}
    //         </button>
    //     </form>
    //     <p>
    //         Already have an account?{" "}
    //         <button onClick={onSwitch}>Login</button>
    //     </p>
    //     </div>
    // );
    // }

    // // ── Auth wrapper ────────────────────────────────────────
    // export default function Auth({ onLoginSuccess }: AuthProps) {
    // const [mode, setMode] = useState<"login" | "signup">("login");

    // return (
    //     <div>
    //     {mode === "login" ? (
    //         <Login onSwitch={() => setMode("signup")} onLoginSuccess={onLoginSuccess} />
    //     ) : (
    //         <Signup onSwitch={() => setMode("login")} onLoginSuccess={onLoginSuccess} />
    //     )}
    //     </div>
    // );
    // }

import { useState } from "react";

interface AuthProps {
  onLoginSuccess: (token: string) => void;
}

interface LoginForm {
  email: string;
  password: string;
}

interface SignupForm {
  username: string;
  email: string;
  password: string;
}

interface FormErrors {
  username?: string;
  email?: string;
  password?: string;
}

// ── Styles ─────────────────────────────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=Lato:wght@300;400;700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .auth-root {
    min-height: 100vh;
    display: flex;
    font-family: 'Lato', sans-serif;
    background-color: #f5ede0;
  }

  .auth-left {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 60px 72px;
    background-color: #3b2f24;
    position: relative;
    overflow: hidden;
  }

  .auth-left::before {
    content: '';
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse at 20% 80%, rgba(197,142,90,0.18) 0%, transparent 60%),
      radial-gradient(ellipse at 80% 20%, rgba(197,142,90,0.10) 0%, transparent 50%);
    pointer-events: none;
  }

  .auth-left-texture {
    position: absolute;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23c58e5a' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
    pointer-events: none;
  }

  .auth-brand { position: relative; z-index: 1; margin-bottom: 56px; }

  .auth-brand-icon {
    width: 48px; height: 48px;
    background: linear-gradient(135deg, #c58e5a, #e8b07a);
    border-radius: 12px;
    display: flex; align-items: center; justify-content: center;
    margin-bottom: 20px;
    box-shadow: 0 4px 20px rgba(197,142,90,0.35);
  }

  .auth-brand-icon svg { width: 26px; height: 26px; fill: #3b2f24; }

  .auth-brand-name {
    font-family: 'Playfair Display', serif;
    font-size: 26px; font-weight: 600;
    color: #f5ede0; letter-spacing: 0.3px;
  }

  .auth-tagline { position: relative; z-index: 1; }

  .auth-tagline h1 {
    font-family: 'Playfair Display', serif;
    font-size: 42px; line-height: 1.25;
    color: #f5ede0; font-weight: 400; margin-bottom: 20px;
  }

  .auth-tagline h1 em { color: #c58e5a; font-style: italic; }

  .auth-tagline p {
    font-size: 15px; color: rgba(245,237,224,0.6);
    line-height: 1.7; font-weight: 300; max-width: 340px;
  }

  .auth-dots { position: relative; z-index: 1; display: flex; gap: 8px; margin-top: 56px; }

  .auth-dot { width: 6px; height: 6px; border-radius: 50%; background: rgba(245,237,224,0.2); }
  .auth-dot.active { background: #c58e5a; width: 22px; border-radius: 3px; transition: width 0.3s; }

  .auth-right {
    width: 480px;
    display: flex; flex-direction: column;
    justify-content: center; align-items: center;
    padding: 48px 56px;
    background-color: #f5ede0;
    position: relative;
  }

  .auth-right::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px;
    background: linear-gradient(90deg, #c58e5a, #e8b07a, #c58e5a);
  }

  .auth-card { width: 100%; max-width: 370px; }

  .auth-tabs {
    display: flex; background: #ede0ce;
    border-radius: 12px; padding: 4px; margin-bottom: 36px;
  }

  .auth-tab {
    flex: 1; padding: 10px; border: none;
    background: transparent; border-radius: 9px;
    font-family: 'Lato', sans-serif; font-size: 14px;
    font-weight: 700; letter-spacing: 0.5px;
    cursor: pointer; transition: all 0.25s ease; color: #9e7d60;
  }

  .auth-tab.active {
    background: #3b2f24; color: #f5ede0;
    box-shadow: 0 2px 10px rgba(59,47,36,0.25);
  }

  .auth-heading { margin-bottom: 28px; }

  .auth-heading h2 {
    font-family: 'Playfair Display', serif;
    font-size: 28px; color: #3b2f24;
    font-weight: 600; margin-bottom: 6px;
  }

  .auth-heading p { font-size: 14px; color: #9e7d60; font-weight: 300; }

  .auth-form { display: flex; flex-direction: column; gap: 18px; }

  .field-group { display: flex; flex-direction: column; gap: 6px; }

  .field-group label {
    font-size: 12px; font-weight: 700;
    letter-spacing: 0.8px; text-transform: uppercase; color: #7a5f48;
  }

  .field-wrapper { position: relative; }

  .field-icon {
    position: absolute; left: 14px; top: 50%;
    transform: translateY(-50%);
    color: #c58e5a; pointer-events: none; display: flex;
  }

  .field-wrapper input {
    width: 100%; padding: 13px 14px 13px 42px;
    background: #fff9f2; border: 1.5px solid #ddd0bc;
    border-radius: 10px; font-family: 'Lato', sans-serif;
    font-size: 14px; color: #3b2f24; outline: none;
    transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
  }

  .field-wrapper input::placeholder { color: #c4ac95; }

  .field-wrapper input:focus {
    border-color: #c58e5a; background: #fffaf5;
    box-shadow: 0 0 0 3px rgba(197,142,90,0.12);
  }

  .field-wrapper input.input-error { border-color: #c0614a; background: #fff5f3; }

  .field-error {
    font-size: 12px; color: #c0614a; padding-left: 2px;
    animation: fadeInDown 0.2s ease;
  }

  @keyframes fadeInDown {
    from { opacity: 0; transform: translateY(-4px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .api-error {
    background: #fff0ed; border: 1.5px solid #f0b8aa;
    border-radius: 8px; padding: 10px 14px;
    font-size: 13px; color: #c0614a;
  }

  .auth-submit {
    margin-top: 4px; width: 100%; padding: 14px;
    background: linear-gradient(135deg, #3b2f24, #5c4033);
    color: #f5ede0; border: none; border-radius: 10px;
    font-family: 'Lato', sans-serif; font-size: 15px;
    font-weight: 700; letter-spacing: 0.5px; cursor: pointer;
    transition: transform 0.15s, box-shadow 0.15s;
    box-shadow: 0 4px 16px rgba(59,47,36,0.3);
  }

  .auth-submit:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 6px 20px rgba(59,47,36,0.4);
  }

  .auth-submit:active { transform: translateY(0); }
  .auth-submit:disabled { opacity: 0.6; cursor: not-allowed; }

  .auth-footer { text-align: center; margin-top: 20px; font-size: 13px; color: #9e7d60; }

  .auth-footer-btn {
    background: none; border: none; color: #c58e5a;
    font-weight: 700; cursor: pointer; font-size: 13px;
    font-family: 'Lato', sans-serif;
    text-decoration: underline; text-underline-offset: 2px;
  }

  .form-slide { animation: slideIn 0.28s ease forwards; }

  @keyframes slideIn {
    from { opacity: 0; transform: translateX(14px); }
    to   { opacity: 1; transform: translateX(0); }
  }

  @media (max-width: 820px) {
    .auth-left { display: none; }
    .auth-right { width: 100%; padding: 40px 28px; }
  }
`;

// ── Icons ──────────────────────────────────────────────
const UserIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
  </svg>
);
const MailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
);
const LockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
);

// ── Login ──────────────────────────────────────────────
function Login({
  onSwitch,
  onLoginSuccess,
}: {
  onSwitch: () => void;
  onLoginSuccess: (token: string) => void;
}) {
  const [form, setForm] = useState<LoginForm>({ email: "", password: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);

  const validate = (): boolean => {
    const errs: FormErrors = {};
    if (!form.email.trim()) errs.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Enter a valid email.";
    if (!form.password) errs.password = "Password is required.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setApiError("");
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8081/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setApiError(data.message || "Login failed.");
        return;
      }
      const jwt: string = data.token ?? data.accessToken ?? data.jwt;
      if (!jwt) { setApiError("No token received from server."); return; }
      onLoginSuccess(jwt);
    } catch {
      setApiError("Network error. Is the server running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-slide">
      <div className="auth-heading">
        <h2>Welcome back</h2>
        <p>Sign in to continue to your notes</p>
      </div>
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <div className="field-group">
          <label>Email</label>
          <div className="field-wrapper">
            <span className="field-icon"><MailIcon /></span>
            <input
              type="email"
              placeholder="you@example.com"
              className={errors.email ? "input-error" : ""}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>
        <div className="field-group">
          <label>Password</label>
          <div className="field-wrapper">
            <span className="field-icon"><LockIcon /></span>
            <input
              type="password"
              placeholder="Enter your password"
              className={errors.password ? "input-error" : ""}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </div>
          {errors.password && <span className="field-error">{errors.password}</span>}
        </div>
        {apiError && <div className="api-error">{apiError}</div>}
        <button className="auth-submit" type="submit" disabled={loading}>
          {loading ? "Signing in…" : "Sign In"}
        </button>
      </form>
      <div className="auth-footer">
        Don't have an account?{" "}
        <button className="auth-footer-btn" onClick={onSwitch}>Sign up</button>
      </div>
    </div>
  );
}

// ── Signup ─────────────────────────────────────────────
function Signup({
  onSwitch,
  onLoginSuccess,
}: {
  onSwitch: () => void;
  onLoginSuccess: (token: string) => void;
}) {
  const [form, setForm] = useState<SignupForm>({ username: "", email: "", password: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);

  const validate = (): boolean => {
    const errs: FormErrors = {};
    if (!form.username.trim()) errs.username = "Username is required.";
    if (!form.email.trim()) errs.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Enter a valid email.";
    if (!form.password) errs.password = "Password is required.";
    else if (form.password.length < 6) errs.password = "Min 6 characters.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setApiError("");
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8081/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setApiError(data.message || "Signup failed.");
        return;
      }
      onSwitch();
    } catch {
      setApiError("Network error. Is the server running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-slide">
      <div className="auth-heading">
        <h2>Create account</h2>
        <p>Start capturing your thoughts today</p>
      </div>
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <div className="field-group">
          <label>Username</label>
          <div className="field-wrapper">
            <span className="field-icon"><UserIcon /></span>
            <input
              type="text"
              placeholder="Your display name"
              className={errors.username ? "input-error" : ""}
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
            />
          </div>
          {errors.username && <span className="field-error">{errors.username}</span>}
        </div>
        <div className="field-group">
          <label>Email</label>
          <div className="field-wrapper">
            <span className="field-icon"><MailIcon /></span>
            <input
              type="email"
              placeholder="you@example.com"
              className={errors.email ? "input-error" : ""}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>
        <div className="field-group">
          <label>Password</label>
          <div className="field-wrapper">
            <span className="field-icon"><LockIcon /></span>
            <input
              type="password"
              placeholder="Min. 6 characters"
              className={errors.password ? "input-error" : ""}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </div>
          {errors.password && <span className="field-error">{errors.password}</span>}
        </div>
        {apiError && <div className="api-error">{apiError}</div>}
        <button className="auth-submit" type="submit" disabled={loading}>
          {loading ? "Creating account…" : "Create Account"}
        </button>
      </form>
      <div className="auth-footer">
        Already have an account?{" "}
        <button className="auth-footer-btn" onClick={onSwitch}>Sign in</button>
      </div>
    </div>
  );
}

// ── Auth wrapper ───────────────────────────────────────
export default function Auth({ onLoginSuccess }: AuthProps) {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [animKey, setAnimKey] = useState(0);

  const switchMode = (next: "login" | "signup") => {
    setMode(next);
    setAnimKey((k) => k + 1);
  };

  return (
    <>
      <style>{styles}</style>
      <div className="auth-root">

        {/* Left decorative panel */}
        <div className="auth-left">
          <div className="auth-left-texture" />
          <div className="auth-brand">
            <div className="auth-brand-icon">
              <svg viewBox="0 0 24 24"><path d="M19 3H5C3.9 3 3 3.9 3 5v14c0 1.1.9 2 2 2h10l6-6V5c0-1.1-.9-2-2-2zm-8 12H7v-2h4v2zm6-4H7V9h10v2z"/></svg>
            </div>
            <div className="auth-brand-name">Leafnotes</div>
          </div>
          <div className="auth-tagline">
            <h1>Your thoughts,<br /><em>beautifully</em><br />preserved.</h1>
            <p>A quiet space for ideas, journal entries, and everything worth remembering.</p>
          </div>
          <div className="auth-dots">
            <div className={`auth-dot${mode === "login" ? " active" : ""}`} />
            <div className={`auth-dot${mode === "signup" ? " active" : ""}`} />
            <div className="auth-dot" />
          </div>
        </div>

        {/* Right form panel */}
        <div className="auth-right">
          <div className="auth-card">
            <div className="auth-tabs">
              <button
                className={`auth-tab${mode === "login" ? " active" : ""}`}
                onClick={() => switchMode("login")}
              >
                Sign In
              </button>
              <button
                className={`auth-tab${mode === "signup" ? " active" : ""}`}
                onClick={() => switchMode("signup")}
              >
                Create Account
              </button>
            </div>

            {mode === "login" ? (
              <Login key={`login-${animKey}`} onSwitch={() => switchMode("signup")} onLoginSuccess={onLoginSuccess} />
            ) : (
              <Signup key={`signup-${animKey}`} onSwitch={() => switchMode("login")} onLoginSuccess={onLoginSuccess} />
            )}
          </div>
        </div>

      </div>
    </>
  );
}