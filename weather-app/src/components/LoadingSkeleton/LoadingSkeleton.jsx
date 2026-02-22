import styles from './LoadingSkeleton.module.css';

/**
 * LoadingSkeleton Component
 * Displays animated skeleton loaders while fetching data
 */
const LoadingSkeleton = ({ count = 1 }) => {
  return (
    <div className={styles.skeletonContainer}>
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className={styles.skeletonCard}>
          <div className={styles.skeletonLine} style={{ width: '60%' }}></div>
          <div className={styles.skeletonLine} style={{ width: '80%', marginTop: '0.75rem' }}></div>
          <div className={styles.skeletonLine} style={{ width: '90%', marginTop: '0.75rem' }}></div>
        </div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;
