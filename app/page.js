import { Suspense } from "react";
import Confete from "./confete";

const URL_TABNEWS = "https://www.tabnews.com.br";

async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(
      `${URL_TABNEWS}/api/v1/contents?page=1&per_page=1&strategy=new`,
      {
        next: { revalidate: 60 },
        signal: AbortSignal.timeout(5000),
      },
    );

    if (!resposta.ok) return null;

    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

async function TotalDeConteudos() {
  const totalDeConteudos = await buscarTotalDeConteudos();

  return (
    <p>
      {totalDeConteudos === null
        ? "Não foi possível carregar o total de conteúdos publicados no TabNews."
        : `Total de conteúdos publicados no TabNews: ${totalDeConteudos.toLocaleString("pt-BR")}`}
    </p>
  );
}

export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "1.5rem",
        padding: "1rem",
        textAlign: "center",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <Confete />

      <h1>🚧 Página Quebrada 🚧</h1>

      <p style={{ maxWidth: "40rem", fontSize: "1.25rem", lineHeight: 1.5 }}>
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto
      </p>

      <Suspense fallback={<p>Carregando total de conteúdos publicados…</p>}>
        <TotalDeConteudos />
      </Suspense>

      <a href={URL_TABNEWS} target="_blank" rel="noopener noreferrer">
        Acesse o TabNews oficial
      </a>
    </main>
  );
}
