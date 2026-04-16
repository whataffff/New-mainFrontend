import css from "./Overlay.module.css"
interface Props {
    message: string;
    onClose: () => void;
}
export const Overlay = ({message, onClose}:Props) => {
    
    return (
    <div className={css["overlay"]} onClick={onClose}>
      <div
        className={css["overlay-message"]}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={css["overlay-text"]}>{message}</div>
      </div>
    </div>
    )
}