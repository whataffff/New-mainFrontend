"use client";

import Image from "next/image";
import { Formik, Form, Field, ErrorMessage } from "formik";
import css from "./Bottom.module.css";
import Link from "next/link";
import { AppRoutes } from "@/data/routes.data";
import { SOCIAL_LINKS } from "@/data/social.links";
import { Overlay } from "@/components/contactPage/overlay/Overlay";
import { Loader } from "@/components/ui/Loader";
import lowerBg from "./lower.webp";
import { bottomSchema } from "@/components/formik/formik";
import type { BottomFormValues } from "@/components/types/types";
import { useBottomFormEndpoint } from "@/components/endpoint";

const initialValues: BottomFormValues = {
  name: "",
  phone: "",
  privacyAccepted: false,
};

export const Bottom = () => {
  const { handleSubmit, showOverlay, overlayMessage, handleCloseOverlay } =
    useBottomFormEndpoint();

  return (
    <>
      <section className={css["lower-block"]}>
        <Image
          src={lowerBg}
          alt=""
          fill
          className={css["lower-block__bg"]}
          loading="lazy"
        />
        <div className={css["lower-block__overlay"]} />
        <div className={css["lower-block__inner"]}>
          <div className={css["lower-block__left"]} aria-hidden="true" />
          <div className={css["lower-block__right"]}>
            <h2 className={css["lower-block__title"]}>
              Хотите лестницу, которая будет украшать дом?
            </h2>
            <Link href={AppRoutes.CONTACT} className={css["lower-block__cta"]}>
              Заказать бесплатный замер
            </Link>
            <Formik
              initialValues={initialValues}
              validationSchema={bottomSchema}
              onSubmit={handleSubmit}
            >
              {({ isSubmitting }) => (
                <Form className={css["lower-block__form"]}>
                  <div className={css["lower-block__inputs"]}>
                    <div className={css["lower-block__field-wrap"]}>
                      <Field
                        name="name"
                        type="text"
                        className={css["lower-block__input"]}
                        placeholder="Ваше имя"
                      />
                      <span className={css["lower-block__error-wrap"]}>
                        <ErrorMessage
                          name="name"
                          component="span"
                          className={css["lower-block__error"]}
                        />
                      </span>
                    </div>
                    <div className={css["lower-block__field-wrap"]}>
                      <Field
                        name="phone"
                        type="tel"
                        className={css["lower-block__input"]}
                        placeholder="Телефон"
                      />
                      <span className={css["lower-block__error-wrap"]}>
                        <ErrorMessage
                          name="phone"
                          component="span"
                          className={css["lower-block__error"]}
                        />
                      </span>
                    </div>
                  </div>
                  <label className={css["lower-block__checkbox-wrap"]}>
                    <Field
                      name="privacyAccepted"
                      type="checkbox"
                      className={css["lower-block__checkbox"]}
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
                  <span className={css["lower-block__error-wrap"]}>
                    <ErrorMessage
                      name="privacyAccepted"
                      component="span"
                      className={css["lower-block__error"]}
                    />
                  </span>
                  <button
                    type="submit"
                    className={css["lower-block__submit"]}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <Loader variant="inline" size={28} />
                    ) : (
                      "Отправить заявку"
                    )}
                  </button>
                </Form>
              )}
            </Formik>

            <nav
              className={css["lower-block__social"]}
              aria-label="Социальные сети"
            >
              {SOCIAL_LINKS.map(({ id, href, label, icon }) => (
                <Link
                  key={id}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={css["lower-block__social-link"]}
                  aria-label={label}
                >
                  <span className={css["lower-block__social-icon"]}>{icon}</span>
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </section>

      {showOverlay && (
        <Overlay message={overlayMessage} onClose={handleCloseOverlay} />
      )}
    </>
  );
};
