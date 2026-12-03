export default function PageIntro({ title, lead, action }) {
  return (
    <section className="page-intro">
      <div className="container page-intro-inner">
        <div>
          <h1>{title}</h1>
          {lead && <p>{lead}</p>}
        </div>
        {action && <div className="page-intro-action">{action}</div>}
      </div>
    </section>
  );
}
