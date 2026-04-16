"use client";

import { useState, useCallback } from "react";
import type { FormikHelpers } from "formik";
import type { BottomFormValues } from "./types/types";

export function useBottomFormEndpoint() {
  const [showOverlay, setShowOverlay] = useState(false);
  const [overlayMessage, setOverlayMessage] = useState("");

  const handleCloseOverlay = useCallback(() => {
    setShowOverlay(false);
    setOverlayMessage("");
  }, []);

  const handleSubmit = async (
    values: BottomFormValues,
    { resetForm }: FormikHelpers<BottomFormValues>
  ) => {
    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name,
          phone: values.phone,
          mail: "",
          text: "",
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

  return {
    handleSubmit,
    showOverlay,
    overlayMessage,
    handleCloseOverlay,
  };
}
