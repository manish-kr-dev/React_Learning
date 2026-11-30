import styles from "./ProfileCard.module.css";

function ProfileCard() {
    return (
        <div className={styles.card}>
            <img src="https://i.pravatar.cc/300?img=12" 
                alt="Profile"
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