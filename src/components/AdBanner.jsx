export default function AdBanner({ size = 'horizontal' }) {
  const isMobile = window.innerWidth <= 600;
  
  return (
    <div className={`ad-banner ad-${size}`}>
      <span className="ad-text">
        {size === 'horizontal' ? (isMobile ? 'Ad Space 300x250' : 'Ad Space 728x90') : 'Ad Space 300x250'}
      </span>
    </div>
  );
}
