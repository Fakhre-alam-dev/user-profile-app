import styles from './UserDetails.module.css';

function UserDetails({ name, jobTitle, location, manager, skipManager }) {
  return (
    <div className={styles.details}>
      <h2>{name}</h2>
      <p>{jobTitle}</p>
      <p>Location: {location}</p>
      <p>Manager: {manager}</p>
      <p>Skip Manager: {skipManager}</p>
    </div>
  );
}
export default UserDetails;