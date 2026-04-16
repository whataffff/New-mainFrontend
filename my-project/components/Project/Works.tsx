"use server"
import Link from "next/link"
import css from "./Works.module.css"
import { AppRoutes } from "@/data/routes.data"

export async function information () {
    return {
    title:"Лестницы способные удивить из дерева под ключ",
    description:"Бесплатный замер, гарантия качества и соблюдение сроков."
    }
}


export async function Works () {
    const info = await information()
    return (
        <section className={css["block1__wrap"]}>
            <div className={css["block1__left"]}>
                <h1 className={css["block1__title"]}>
                    {info.title}
                </h1>
                <p className={css["block1__description"]}>
                   {info.description}
                </p>
               <Link href={AppRoutes.CONTACT}> <button className={css["block1__button"]}>Связаться с нами</button></Link>
            </div>
        </section>
    )
}