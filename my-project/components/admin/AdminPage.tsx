"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { fetchStairs, Stair, StairsViews } from "@/lib/stairs";
import styles from "./AdminPage.module.css";

const STAIRS_API_URL =
  process.env.NEXT_PUBLIC_STAIRS_API_URL ?? "http://localhost:3010/stairs";
const DELETE_STAIR_API_URL =
  process.env.NEXT_PUBLIC_DELETE_STAIR_API_URL ??
  "http://localhost:3010/deletestair";

type FormState = {
  name: string;
  steps: string;
  fence: string;
  time: string;
  price: string;
  type: Stair["type"];
};

const INITIAL_FORM: FormState = {
  name: "",
  steps: "",
  fence: "",
  time: "",
  price: "",
  type: StairsViews.WOOD,
};

const TYPE_OPTIONS: Stair["type"][] = [
  StairsViews.WOOD,
  StairsViews.STEEL,
  StairsViews.COMBO,
  StairsViews.ALL,
];
const IMAGE_FIELDS_COUNT = 5;

export default function AdminPage() {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAuthSubmitting, setIsAuthSubmitting] = useState(false);
  const [authError, setAuthError] = useState("");
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [selectedFiles, setSelectedFiles] = useState<Array<File | null>>(
    Array.from({ length: IMAGE_FIELDS_COUNT }, () => null)
  );
  const [stairs, setStairs] = useState<Stair[]>([]);
  const [deleteId, setDeleteId] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isLoadingList, setIsLoadingList] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string>("");
  const [statusError, setStatusError] = useState<string>("");
  const uploadedFiles = selectedFiles.filter(
    (file): file is File => file !== null
  );

  const isFormValid = useMemo(
    () => form.name.trim().length > 1 && uploadedFiles.length > 0,
    [form.name, uploadedFiles.length]
  );

  const loadStairs = async () => {
    setIsLoadingList(true);
    setStatusError("");
    try {
      const data = await fetchStairs();
      setStairs(data);
    } catch (error) {
      console.error("Failed to load admin stairs", error);
      setStatusError("Не удалось загрузить карточки с /stairs.");
    } finally {
      setIsLoadingList(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      void loadStairs();
    }
  }, [isAuthenticated]);

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsAuthSubmitting(true);
    setAuthError("");
    try {
      const response = await fetch("/api/admin/auth/login-lest48", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ login, password }),
      });
      const data = (await response.json()) as { ok?: boolean; message?: string };
      if (!response.ok || !data.ok) {
        throw new Error(data.message ?? "Ошибка входа");
      }
      setLogin("");
      setPassword("");
      setIsAuthenticated(true);
    } catch (error) {
      console.error("Admin login failed", error);
      setAuthError("Неверный логин или пароль.");
    } finally {
      setIsAuthSubmitting(false);
    }
  };

  const handleLogout = async () => {
    setLogin("");
    setPassword("");
    setIsAuthenticated(false);
    setStairs([]);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isFormValid) return;

    setIsSubmitting(true);
    setStatusMessage("");
    setStatusError("");

    try {
      const formData = new FormData();
      const name = form.name.trim();
      const steps = form.steps.trim();
      const fence = form.fence.trim();
      const time = form.time.trim();
      const price = form.price.trim();
      formData.append("stairs[0][name]", name);
      formData.append("stairs[0][type]", form.type);
      if (steps) formData.append("stairs[0][steps]", steps);
      if (fence) formData.append("stairs[0][fence]", fence);
      if (time) formData.append("stairs[0][time]", time);
      if (price) formData.append("stairs[0][price]", price);
      uploadedFiles.forEach((file) => {
        formData.append("stairs[0][image]", file, file.name);
      });

      const response = await fetch(STAIRS_API_URL, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const details = await response.text();
        throw new Error(details || `POST failed: ${response.status}`);
      }

      setForm(INITIAL_FORM);
      setSelectedFiles(Array.from({ length: IMAGE_FIELDS_COUNT }, () => null));
      setStatusMessage("Карточка успешно добавлена в базу.");
      await loadStairs();
    } catch (error) {
      console.error("Failed to create stair card", error);
      setStatusError("Ошибка добавления карточки. Проверьте endpoint /stairs.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedId = deleteId.trim();
    if (!trimmedId) return;
    const numericId = Number(trimmedId);
    if (!Number.isFinite(numericId)) {
      setStatusError("ID должен быть числом, например 12.");
      return;
    }

    setIsDeleting(true);
    setStatusMessage("");
    setStatusError("");

    try {
      const response = await fetch(DELETE_STAIR_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: numericId }),
      });

      if (!response.ok) {
        const details = await response.text();
        throw new Error(details || `POST failed: ${response.status}`);
      }

      setDeleteId("");
      setStatusMessage(`Лестница с ID ${numericId} удалена.`);
      await loadStairs();
    } catch (error) {
      console.error("Failed to delete stair card", error);
      setStatusError(
        "Ошибка удаления лестницы. Проверьте endpoint /deletestair и JSON { id: number }."
      );
    } finally {
      setIsDeleting(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <main className={styles.page}>
        <section className={styles.card}>
          <h1 className={styles.title}>Вход в админку</h1>
          <p className={styles.subtitle}>Доступ только по логину и паролю.</p>
          <form className={styles.form} onSubmit={handleLogin}>
            <label className={styles.field}>
              <span>Логин</span>
              <input
                value={login}
                onChange={(e) => setLogin(e.target.value)}
                placeholder="lest48@mail.ru"
                autoComplete="username"
              />
            </label>
            <label className={styles.field}>
              <span>Пароль</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Введите пароль"
                autoComplete="current-password"
              />
            </label>
            <button
              type="submit"
              disabled={!login || !password || isAuthSubmitting}
              className={styles.submit}
            >
              {isAuthSubmitting ? "Входим..." : "Войти"}
            </button>
          </form>
          {authError && <p className={styles.error}>{authError}</p>}
        </section>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <div className={styles.listHeader}>
          <h1 className={styles.title}>Админ-панель лестниц</h1>
          <button
            type="button"
            onClick={handleLogout}
            className={styles.refresh}
          >
            Выйти
          </button>
        </div>
        <p className={styles.subtitle}>
          Endpoint: <code>{STAIRS_API_URL}</code>
        </p>
        <p className={styles.subtitle}>
          Delete endpoint: <code>{DELETE_STAIR_API_URL}</code>
        </p>

        <form className={styles.form} onSubmit={handleSubmit}>
          <label className={styles.field}>
            <span>Название *</span>
            <input
              value={form.name}
              onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
              placeholder="Лестница металлическая"
            />
          </label>

          <div className={styles.grid}>
            <label className={styles.field}>
              <span>Тип</span>
              <select
                value={form.type}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, type: e.target.value as Stair["type"] }))
                }
              >
                {TYPE_OPTIONS.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </label>
            <label className={styles.field}>
              <span>Цена</span>
              <input
                value={form.price}
                onChange={(e) => setForm((prev) => ({ ...prev, price: e.target.value }))}
                placeholder="от 180 000"
              />
            </label>
          </div>

          <div className={styles.grid}>
            <label className={styles.field}>
              <span>Ступени</span>
              <input
                value={form.steps}
                onChange={(e) => setForm((prev) => ({ ...prev, steps: e.target.value }))}
                placeholder="бук"
              />
            </label>
            <label className={styles.field}>
              <span>Ограждение</span>
              <input
                value={form.fence}
                onChange={(e) => setForm((prev) => ({ ...prev, fence: e.target.value }))}
                placeholder="Бук, ковка"
              />
            </label>
          </div>

          <label className={styles.field}>
            <span>Срок изготовления</span>
            <input
              value={form.time}
              onChange={(e) => setForm((prev) => ({ ...prev, time: e.target.value }))}
              placeholder="1-2 мес."
            />
          </label>

          <div className={styles.fileFields}>
            <span className={styles.fileFieldsTitle}>Фотографии лестницы * (до 5)</span>
            {selectedFiles.map((file, index) => (
              <label className={styles.field} key={`image-field-${index}`}>
                <span>Фото {index + 1}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const next = [...selectedFiles];
                    next[index] = e.target.files?.[0] ?? null;
                    setSelectedFiles(next);
                  }}
                />
                {file && <small className={styles.fileName}>{file.name}</small>}
              </label>
            ))}
          </div>
          {uploadedFiles.length > 0 && (
            <ul className={styles.fileList}>
              {uploadedFiles.map((file) => (
                <li key={`${file.name}-${file.size}`}>{file.name}</li>
              ))}
            </ul>
          )}

          <button type="submit" disabled={!isFormValid || isSubmitting} className={styles.submit}>
            {isSubmitting ? "Сохраняем..." : "Добавить карточку"}
          </button>
        </form>

        {statusMessage && <p className={styles.success}>{statusMessage}</p>}
        {statusError && <p className={styles.error}>{statusError}</p>}

        <form className={styles.deleteForm} onSubmit={handleDelete}>
          <label className={styles.field}>
            <span>Удалить лестницу по ID</span>
            <input
              value={deleteId}
              onChange={(e) => setDeleteId(e.target.value)}
              placeholder="Например: 16"
            />
          </label>
          <button
            type="submit"
            disabled={!deleteId.trim() || isDeleting}
            className={styles.deleteButton}
          >
            {isDeleting ? "Удаляем..." : "Удалить по ID"}
          </button>
        </form>
      </section>

      <section className={styles.card}>
        <div className={styles.listHeader}>
          <h2>Текущие карточки</h2>
          <button type="button" onClick={() => void loadStairs()} className={styles.refresh}>
            Обновить
          </button>
        </div>
        {isLoadingList ? (
          <p>Загрузка...</p>
        ) : stairs.length === 0 ? (
          <p>Карточек пока нет.</p>
        ) : (
          <ul className={styles.list}>
            {stairs.map((stair) => (
              <li key={String(stair.id)} className={styles.item}>
                <div>
                  <strong>{stair.name}</strong>
                  <span className={styles.meta}>
                    Тип: {stair.type} • Цена: {stair.price || "—"}
                  </span>
                </div>
                <span className={styles.id}>ID: {String(stair.id)}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
