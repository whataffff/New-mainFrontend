import Link from "next/link";
import { AppRoutes } from "@/data/routes.data";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="min-h-[60vh] flex flex-col items-center justify-center px-4 py-16">
      <div className="text-center max-w-md">
        <p className="text-amber-400/90 font-semibold text-sm tracking-widest uppercase mb-2">
          Ошибка 404
        </p>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Страница не найдена
        </h1>
        <p className="text-gray-400 text-base leading-relaxed mb-10">
          Такой страницы не существует или она была удалена. Вернитесь на главную и продолжите с неё.
        </p>
        <Link href={AppRoutes.HOME}>
          <Button variant="default" size="main">
            На главную
          </Button>
        </Link>
      </div>
    </main>
  );
}
