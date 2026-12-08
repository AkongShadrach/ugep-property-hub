import LoginForm from "./login-form";

export const metadata = {
  title: "Agency sign in | Ugep Property Hub",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return <main className="agencyLoginPage">
    <section className="agencyLoginCard">
      <a href="/" className="agencyLoginBrand">UPH<span>●</span><small>UGEP PROPERTY HUB</small></a>
      <span className="agencyEyebrow">SECURE AGENCY ACCESS</span>
      <h1>Welcome back</h1>
      <p>Sign in with an account created by the agency administrator.</p>
      <LoginForm />
      <a className="agencyLoginBack" href="/">← Return to public website</a>
    </section>
  </main>;
}
