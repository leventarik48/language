import './AdSpace.css';

const AdSpace = ({ size = 'medium', position = 'sidebar' }) => {
  const sizeClasses = {
    small: 'ad-small',
    medium: 'ad-medium',
    large: 'ad-large',
    banner: 'ad-banner'
  };

  return (
    <div className={`ad-space ${sizeClasses[size]} ad-${position}`}>
      <div className="ad-content">
        <div className="ad-label">Advertisement</div>
        <div className="ad-placeholder">
          <p>Ad Space - {size}</p>
          <small>
            {size === 'banner' && '728x90 or 970x90'}
            {size === 'large' && '300x600'}
            {size === 'medium' && '300x250'}
            {size === 'small' && '200x200'}
          </small>
          <p className="ad-info">
            Integrate Google AdSense or other ad networks here
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdSpace;
