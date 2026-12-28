import { useState } from "react";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Copy, Download, Check } from "lucide-react";

interface Props {
  codigosRespaldo: string[];
  onFinish: () => void;
}

export function BackupCodesView({ codigosRespaldo, onFinish }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopyAll = async () => {
    await navigator.clipboard.writeText(codigosRespaldo.join("\n"));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob(
      [`Códigos de recuperación 2FA:\n\n${codigosRespaldo.join("\n")}`],
      {
        type: "text/plain",
      },
    );
    element.href = URL.createObjectURL(file);
    element.download = "gis_isp_2fa_recovery_codes.txt";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="space-y-5">
      <div
        role="alert"
        className="flex gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 dark:border-amber-900/50 dark:bg-amber-950/30"
      >
        <AlertTriangle className="mt-0.5 size-5 shrink-0 text-amber-600 dark:text-amber-500" />
        <div className="min-w-0 space-y-1">
          <h3 className="text-sm font-medium text-amber-900 dark:text-amber-200">
            Guarda tus códigos de recuperación
          </h3>
          <p className="text-sm text-amber-800 dark:text-amber-300/80">
            Son la única forma de entrar a tu cuenta si pierdes tu dispositivo.
            Cada código se usa una sola vez. Guárdalos en un lugar seguro.
          </p>
        </div>
      </div>

      <ul
        aria-label="Códigos de recuperación"
        className="grid grid-cols-[repeat(auto-fill,minmax(7.5rem,1fr))] gap-2 rounded-lg border bg-muted/30 p-3"
      >
        {codigosRespaldo.map((c) => (
          <li
            key={c}
            className="rounded-md border bg-background px-2 py-2 text-center font-mono text-sm tracking-wider break-all select-all"
          >
            {c}
          </li>
        ))}
      </ul>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="grid grid-cols-2 gap-2 sm:flex">
          <Button
            variant="outline"
            size="sm"
            onClick={handleCopyAll}
            title="Copiar todos los códigos"
            className="cursor-pointer"
          >
            {copied ? (
              <Check className="size-4" />
            ) : (
              <Copy className="size-4" />
            )}
            {copied ? "Copiado" : "Copiar"}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleDownload}
            title="Descargar códigos en un archivo .txt"
            className="cursor-pointer"
          >
            <Download className="size-4" />
            Descargar
          </Button>
        </div>

        <Button onClick={onFinish} className="w-full cursor-pointer sm:w-auto">
          He guardado mis códigos
        </Button>
      </div>
    </div>
  );
}
