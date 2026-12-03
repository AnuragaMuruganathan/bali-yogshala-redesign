import LinkButton from '@/components/LinkButton';

export default function NotFound() {
  return (
    <main id="main-content" className="not-found fit-footer">
      <div>
        <h1>This page could not be found</h1>
        <p>Return home or explore the teacher training programmes.</p>
        <div className="button-row">
          <LinkButton href="/">Return home</LinkButton>
          <LinkButton href="/teacher-training" variant="outline">View training</LinkButton>
        </div>
      </div>
    </main>
  );
}
