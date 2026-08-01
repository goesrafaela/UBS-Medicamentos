import { ReactNode } from "react";
import AppLogo from "@/Components/Common/AppLogo";

interface Props {
  children: ReactNode;
}

export default function AuthLayout({ children }: Props) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="hidden bg-blue-700 lg:flex flex-col justify-center px-20 text-white">
        <AppLogo />

        <h2 className="mt-12 text-4xl font-bold leading-tight">
          Gestão Inteligente da Dispensação de Medicamentos
        </h2>

        <p className="mt-6 text-blue-100">
          Controle pacientes, medicamentos, estoque, agenda de retornos e
          notificações por WhatsApp em um único sistema.
        </p>

        <div className="mt-10 space-y-4">
          <div>✔ Cadastro de Pacientes</div>

          <div>✔ Controle de Medicamentos</div>

          <div>✔ Agenda Inteligente</div>

          <div>✔ WhatsApp Automático</div>

          <div>✔ Relatórios Gerenciais</div>
        </div>
      </div>

      <div className="flex items-center justify-center bg-slate-100 p-8">
        {children}
      </div>
    </div>
  );
}
