import {Search} from "lucide-react";
import styles from "./Form.module.css";
import {toast} from "sonner";

type FormProps = {
    onSubmit: (search:string) => void;
}

export function Form({onSubmit}: FormProps) {

    const handlerForm = (formData: FormData) => {
        const search = String(formData.get("search") ?? "");
        if (!search) {
            toast.error("Please enter your search query.");
            return;
        }
        onSubmit(search);
    }


    return (
        <form className={styles.form} action={handlerForm}>
            <input
                className={styles.input}
                placeholder="What do you want to write?"
                name="search"
                autoFocus
            />

            <button className={styles.button} type="submit" aria-label="Search">
                <Search size={16}/>
            </button>
        </form>
    );
}
