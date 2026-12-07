import styles from "./ProfileCard.module.css";
import ProfilePhoto from "../assets/ProfilePhoto.png";

function ProfileCard() {
    return (
        <div className={styles.card}>
            <img src={ProfilePhoto} 
                alt="Profile Photo"
                className={styles.profileImage}
            />

            <h2 className={styles.title}>
                Manish Kumar
            </h2>

            <h4 className={styles.jobTitle}>
                Trainee Software Engineeer
            </h4>

            <p className={styles.description}>
                Java Full Stack Developer passionate about
                building modern and responsive web applications.
            </p>

            <div className={styles.skills}>
                <span>HTML</span>
                <span>CSS</span>
                <span>JavaScript</span>
                <span>React.js</span>
                <span>Java</span>
            </div>

            <button className={styles.button}>
                View Profile
            </button>
        </div>
    );
}
export default ProfileCard;