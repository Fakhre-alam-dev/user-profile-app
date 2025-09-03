import styles from './ProfileCard.module.css';
import Avatar from './Avatar';
import UserDetails from './UserDetails';
import StatusBadge from './StatusBadge';

function ProfileCard({ user }) {
  return (
    <div className={styles.card}>
      <Avatar src={user.avatarUrl} alt={user.name} />
      <div>
        <UserDetails
          name={user.name}
          jobTitle={user.jobTitle}
          location={user.location}
          manager={user.manager}
          skipManager={user.skipManager}
        />
        <StatusBadge status={user.status} />
      </div>
    </div>
  );
}
export default ProfileCard;