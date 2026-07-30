import styles from "./ModuleGrid.module.css";
import ModuleCard from "./ModuleCard";
import { modules } from "../data/content"

export default function ModuleGrid(){
    return(
        <div className={styles.grid}>
            {modules.map((module) =>(
                <ModuleCard key={module.code} module={module} />
            ))}
        </div>
    );
}