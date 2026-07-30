import styles from "./ModuleCard.module.css";
import type {ModuleGroup} from "../data/content"

type ModuleCardProps = {
    module: ModuleGroup;
};

export default function ModuleCard({module}:ModuleCardProps){
    return (
        <div className={styles.card}>
            <div className={styles.code}>{module.code}</div>
            <div className={styles.label}>{module.label}</div>
            <ul className={styles.items}>
                {module.items.map((item)=>(
                    <li key={item}>{item}</li>
                ))}
            </ul>


        </div>
    );
}