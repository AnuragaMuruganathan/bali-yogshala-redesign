import Link from 'next/link';

export default function LinkButton({ href, children, variant = 'primary', className = '' }) {
  return (
    <Link href={href} prefetch={false} className={`button button-${variant} ${className}`}>
      {children}
    </Link>
  );
}
