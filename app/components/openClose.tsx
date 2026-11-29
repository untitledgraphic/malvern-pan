import styles from "./openClose.module.css"

interface OpenCloseProps {
    state: boolean;
    colour: "dark" | "light"
}


export default function OpenClose({ state, colour }: OpenCloseProps) {
    
    const col = colour === "dark" ? styles.dark : styles.light;
    return (
        <span className={`${styles.arrow} ${state} ${col}`}>
            {/* intentionally empty */}
        </span>
    )
}