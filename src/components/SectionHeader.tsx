import styles from "./SectionHeader.module.css";

type SectionHeaderProps = {
    text: string;
};

export default function SectionHeader({text}:SectionHeaderProps){
    return (
        <div className={styles.header}>
            <span className={styles.eyebrow}>{text}</span>
            <div className={styles.line} />
        </div>
    );
}