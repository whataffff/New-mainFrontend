"use client";

import { useState } from "react";
import { Formik, Form, Field, ErrorMessage, FormikHelpers } from "formik";
import css from "./Contact.module.css";
import call from "./call.png";
import mail from "./mail.png";
import adress from "./adress.png";
import Image from "next/image";
import Link from "next/link";
import { Instagram } from "lucide-react";
import { Overlay } from "./overlay/Overlay";
import { Loader } from "@/components/ui/Loader";
import { AppRoutes } from "@/data/routes.data";
import { contactSchema } from "../formik/formik";
import type { ContactValues } from "../types/types";

const VK_ICON = (
  <svg viewBox="0 0 24 24" fill="currentColor" width={22} height={22} aria-hidden>
    <path d="M15.684 0H8.316C1.592 0 0 1.592 0 8.316v7.368C0 22.408 1.592 24 8.316 24h7.368C22.408 24 24 22.408 24 15.684V8.316C24 1.592 22.408 0 15.684 0zm3.692 17.123h-1.744c-.66 0-.862-.525-2.049-1.727-1.033-1-1.49-1.135-1.744-1.135-.356 0-.458.102-.458.593v1.575c0 .424-.135.678-1.253.678-1.846 0-3.896-1.118-5.335-3.202C4.624 10.857 4 8.57 4 8.096c0-.254.102-.491.593-.491h1.744c.44 0 .61.203.78.677.863 2.49 2.303 4.675 2.896 4.675.22 0 .322-.102.322-.66V9.721c-.068-1.186-.695-1.287-.695-1.71 0-.203.17-.407.44-.407h2.744c.373 0 .508.203.508.643v3.473c0 .372.17.508.271.508.22 0 .407-.136.813-.542 1.254-1.406 2.151-3.574 2.151-3.574.119-.254.322-.491.763-.491h1.744c.525 0 .644.27.525.643-.22 1.017-2.354 4.031-2.354 4.031-.186.305-.254.44 0 .78.186.254.796.779 1.203 1.253.745.847 1.32 1.558 1.473 2.049.17.49-.085.744-.576.744z" />
  </svg>
);

const TELEGRAM_ICON = (
  <svg viewBox="0 0 24 24" fill="currentColor" width={22} height={22} aria-hidden>
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
  </svg>
);

const SOCIAL_LINKS = [
  { id: "vk", href: "https://vk.com/lestnicy48", label: "ВК", icon: VK_ICON },
  { id: "telegram", href: "https://t.me/lestnicy48", label: "Telegram", icon: TELEGRAM_ICON },
  { id: "instagram", href: "https://instagram.com/lestnicy48", label: "Instagram", icon: <Instagram size={22} strokeWidth={1.8} aria-hidden /> },
];


const initialValues: ContactValues = {
  name: "",
  mail: "",
  phone: "",
  text: "",
  privacyAccepted: false,
};

export const Contact = () => {
  const [showOverlay, setShowOverlay] = useState(false);
  const [overlayMessage, setOverlayMessage] = useState("");

  const handleCloseOverlay = () => {
    setShowOverlay(false);
    setOverlayMessage("");
  };

  const handleSubmit = async (
    values: ContactValues,
    { resetForm }: FormikHelpers<ContactValues>
  ) => {
    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name,
          phone: values.phone,
          mail: values.mail,
          text: values.text,
        }),
      });

      if (!res.ok) {
        throw new Error(await res.text());
      }

      resetForm();
      setOverlayMessage("Сообщение отправлено");
      setShowOverlay(true);
      setTimeout(handleCloseOverlay, 1500);
    } catch (error) {
      console.error("Ошибка отправки формы", error);
      setOverlayMessage(
        "Попробуйте вновь или обратитесь к нам напрямую в социальные сети"
      );
      setShowOverlay(true);
      setTimeout(handleCloseOverlay, 3000);
    }
  };

  return (
    <>
      <section className={css["callback"]}>
        <div className={css["callback-container"]}>
          <div className={css["callback-right"]}>
            <div className={css["callback-links"]}>
              <Link href="/" className={css["callback-stay"]}>
                Главная
              </Link>
              <span className={css["divider"]} />
              <a className={css["callback-back"]}>Контакты</a>
            </div>

            <h3 className={css["callback-contact"]}>Контакты</h3>

            <div className={css["callback-info"]}>
              <span> Горячая линия : </span>
              <h5 className={css["callback-number"]}>8 (920) 553 01 01</h5>
              <Image
                width={20}
                height={20}
                src={call}
                alt="Телефон"
                className={css["callback-images"]}
              />
            </div>
            <div className={css["callback-info"]}>
              <span> Связаться по почте : </span>
              <h5 className={css["callback-number"]}>evgen-k.83@mai.ru</h5>
              <Image
                className={css["callback-images"]}
                width={20}
                height={20}
                src={mail}
                alt="Mail"
              />
            </div>
            <div className={css["callback-info"]}>
              <span> Адрес : </span>
              <h5 className={css["callback-number"]}>
                г. Липецк, ул. Петровско-разумовская, 145, оф. 34
              </h5>
              <Image
                className={css["callback-images"]}
                width={20}
                height={20}
                src={adress}
                alt="Адресс"
              />
            </div>

            <nav className={css["callback-social"]} aria-label="Социальные сети">
              {SOCIAL_LINKS.map(({ id, href, label, icon }) => (
                <Link
                  key={id}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={css["callback-social-link"]}
                  aria-label={label}
                >
                  <span className={css["callback-social-icon"]}>{icon}</span>
                </Link>
              ))}
            </nav>
          </div>
          <div className={css["callback-left"]}>
            <Formik
              initialValues={initialValues}
              validationSchema={contactSchema}
              onSubmit={handleSubmit}
            >
              {({ isSubmitting }) => (
                <Form className={css["callback-card"]}>
                  <h4 className={css["callback-send"]}>Связаться с нами</h4>
                  <p className={css["callback-check"]}>
                    Ответим на все вопросы, поможем <br /> решить проблему
                  </p>

                  <Field
                    name="name"
                    placeholder="Ф И О"
                    className={css["callback-info_name"]}
                  />
                  <span className={css["callback-error-wrap"]}>
                    <ErrorMessage
                      name="name"
                      component="span"
                      className={css["callback-error"]}
                    />
                  </span>

                  <Field
                    name="phone"
                    type="tel"
                    placeholder="+7 (___) ___-__-__"
                    className={css["callback-info_name"]}
                  />
                  <span className={css["callback-error-wrap"]}>
                    <ErrorMessage
                      name="phone"
                      component="span"
                      className={css["callback-error"]}
                    />
                  </span>

                  <Field
                    name="text"
                    as="textarea"
                    placeholder="Кратко опишите поставленную задачу"
                    className={css["callback-info_name-big"]}
                  />
                  <span className={css["callback-error-wrap"]}>
                    <ErrorMessage
                      name="text"
                      component="span"
                      className={css["callback-error"]}
                    />
                  </span>

                  <label className={css["callback-checkbox-wrap"]}>
                    <Field
                      name="privacyAccepted"
                      type="checkbox"
                      className={css["callback-checkbox"]}
                    />
                    <span>
                      Я ознакомлен{" "}
                      <Link
                        style={{
                          color: "whitesmoke",
                          borderBottom: "1px solid gray",
                        }}
                        href={AppRoutes.PRIVACY}
                      >
                        с политикой конфиденциальности
                      </Link>
                    </span>
                  </label>
                  <span className={css["callback-error-wrap"]}>
                    <ErrorMessage
                      name="privacyAccepted"
                      component="span"
                      className={css["callback-error"]}
                    />
                  </span>

                  <div>
                    <button
                      type="submit"
                      className={css["callback-enter"]}
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <Loader variant="inline" size={28} />
                      ) : (
                        "Оставить заявку"
                      )}
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </section>
      {showOverlay && (
        <Overlay message={overlayMessage} onClose={handleCloseOverlay} />
      )}
    </>
  );
};
