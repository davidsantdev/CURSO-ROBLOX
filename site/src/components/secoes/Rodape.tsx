import { Logo } from "@/components/Logo";
import { site } from "@/conteudo";

export function Rodape() {
  return (
    <footer className="border-t-3 border-tinta bg-tinta py-14 text-papel">
      <div className="recipiente">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <Logo claro />
          <nav aria-label="Links do rodapé">
            <ul className="flex flex-wrap gap-x-7 gap-y-3 text-[0.975rem]">
              <li>
                <a className="link" href="/entrar">
                  Área do aluno
                </a>
              </li>
              <li>
                <a className="link" href={site.linkTermos}>
                  Termos de uso
                </a>
              </li>
              <li>
                <a className="link" href={site.linkPrivacidade}>
                  Política de privacidade
                </a>
              </li>
              <li>
                <a className="link" href={`mailto:${site.emailContato}`}>
                  {site.emailContato}
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 space-y-2 border-t-2 border-[#30365e] pt-6 text-[0.9rem] text-[#aab0cf]">
          <p>
            {site.marca}. CNPJ {site.cnpj}.
          </p>
          <p>
            Este curso não tem vínculo com a Roblox Corporation e não é patrocinado nem aprovado por ela.
            Roblox e Roblox Studio são marcas da Roblox Corporation.
          </p>
        </div>
      </div>
    </footer>
  );
}
