import { Link } from 'react-router-dom';
import useAuth from '../../auth/context/useAuth';

export default function UserDashboard() {
  const { user } = useAuth();
  const accountName = user.name.trim();
  const firstName = accountName.split(/\s+/)[0];
  const initials = accountName
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

  return (
    <section className="client-dashboard space-y-6">
      <header className="client-dashboard__header">
        <div>
          <p className="home-kicker">Client workspace</p>
          <h1>Welcome back, {firstName}.</h1>
          <p>Your Sernite workspace is ready. Here&apos;s a place to start your next conversation.</p>
        </div>
        <span className="client-dashboard__signed-in"><span aria-hidden="true" /> Signed in</span>
      </header>

      <div className="client-dashboard__grid">
        <article className="client-dashboard__next">
          <p className="client-dashboard__eyebrow">YOUR NEXT STEP</p>
          <h2>Have an idea you&apos;re ready to move forward?</h2>
          <p>Tell us what you&apos;re working toward and our team can help you find a practical way to get there.</p>
          <div className="client-dashboard__actions">
            <Link to="/contact">Talk to our team <span aria-hidden="true">&rarr;</span></Link>
            <Link to="/services">Explore services <span aria-hidden="true">&rarr;</span></Link>
          </div>
        </article>

        <article className="client-dashboard__account">
          <div className="client-dashboard__account-heading">
            <span className="client-dashboard__avatar" aria-hidden="true">{initials}</span>
            <div>
              <p className="client-dashboard__eyebrow">YOUR ACCOUNT</p>
              <h2>{accountName}</h2>
            </div>
          </div>
          <dl>
            <div>
              <dt>Email address</dt>
              <dd>{user.email}</dd>
            </div>
            <div>
              <dt>Workspace access</dt>
              <dd>Client account</dd>
            </div>
          </dl>
        </article>
      </div>

      <section className="client-dashboard__updates" aria-labelledby="client-project-updates">
        <div className="client-dashboard__updates-heading">
          <div>
            <p className="home-kicker">Project space</p>
            <h2 id="client-project-updates">Project updates</h2>
          </div>
          <span className="client-dashboard__updates-tag">Workspace overview</span>
        </div>
        <div className="client-dashboard__empty">
          <span className="client-dashboard__empty-mark" aria-hidden="true">&bull;</span>
          <div>
            <h3>No project updates yet</h3>
            <p>When a project is linked to your account, its milestones and updates will appear here.</p>
          </div>
          <Link to="/contact">Contact the team <span aria-hidden="true">&rarr;</span></Link>
        </div>
      </section>
    </section>
  );
}
