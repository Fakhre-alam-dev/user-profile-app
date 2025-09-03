import styles from './Avatar.module.css';
function Avatar({ src, alt }) {
  return (
    <img src={src} alt={alt} className={styles.avatar} />
  );
}

export default Avatar;


