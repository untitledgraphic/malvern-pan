import OpenClose from "../openClose";
import SelectMenu from "../select";
import styles from "./language.module.css";

export default function Language() {
    const options = ["English", "French", "German", "Welsh"];
    
    return (
        <div className={styles.language}>
            <SelectMenu options={options} label="Choose a language" />
            <OpenClose state={false} colour="light" />
        </div>
	);
}
