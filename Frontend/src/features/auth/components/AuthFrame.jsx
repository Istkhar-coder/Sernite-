export default function AuthFrame({ children, description, eyebrow, heading }) {
  return (
    <section className="auth-page px-[5%] py-12 md:py-20">
      <div className="auth-page__layout mx-auto max-w-7xl">
        <aside className="auth-story">
          <div className="auth-story__content">
            <p className="home-kicker home-kicker--light">{eyebrow}</p>
            <h2>Workspace access built around your role.</h2>
            <p>Sign in to the Sernite client workspace or administrator portal with your own account.</p>
            <ul>
              <li><span>01</span> Project updates and shared context</li>
              <li><span>02</span> Clear communication with the team</li>
              <li><span>03</span> Access designed around your role</li>
            </ul>
          </div>
          <div className="auth-story__orbit auth-story__orbit--one" aria-hidden="true" />
          <div className="auth-story__orbit auth-story__orbit--two" aria-hidden="true" />
          <span className="auth-story__mark" aria-hidden="true">S.</span>
        </aside>

        <div className="auth-card">
          <div className="auth-card__heading">
            <p className="home-kicker">{eyebrow}</p>
            <h1>{heading}</h1>
            <p>{description}</p>
          </div>
          <div className="auth-security-note" role="note">
            <strong>Protected session</strong>
            <span>Passwords are stored as hashes and sessions use an HttpOnly cookie. Use HTTPS on deployed sites.</span>
          </div>
          {children}
        </div>
      </div>
    </section>
  );
}
