import images from '@/data/images.json';

export default function SiteImage({
  name,
  alt,
  className = '',
  loading = 'lazy',
  fetchPriority = 'auto',
  position,
}) {
  const image = images[name];
  if (!image) throw new Error(`Unknown image: ${name}`);

  const element = (
    <img
      src={image.src}
      width={image.width}
      height={image.height}
      alt={alt}
      className={`site-image ${className}`}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      style={{ objectPosition: position }}
    />
  );

  if (!image.sources) return element;

  return (
    <picture className="site-picture">
      {image.sources.map((source) => (
        <source key={source.media} media={source.media} srcSet={source.src} />
      ))}
      {element}
    </picture>
  );
}
