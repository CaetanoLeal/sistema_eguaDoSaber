import { useState } from "react";
import { presencas, alunos, turmas, materias } from "@/data/mockData";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

export default function PresencaPage() {
  const [selectedTurma, setSelectedTurma] = useState(turmas[0].id);
  const [selectedMateria, setSelectedMateria] = useState(materias[0].id);

  const turmaAlunos = alunos.filter(a => a.turma_id === selectedTurma && a.status === "ativo");
  const presencasFiltradas = presencas.filter(p => p.turma_id === selectedTurma && p.materia_id === selectedMateria);

  // Get unique dates
  const datas = [...new Set(presencasFiltradas.map(p => p.data))].sort();

  const getStatus = (alunoId: string, data: string) => {
    const p = presencasFiltradas.find(pr => pr.aluno_id === alunoId && pr.data === data);
    return p?.status;
  };

  const statusColors: Record<string, string> = {
    presente: "bg-success/20 text-success",
    falta: "bg-destructive/20 text-destructive",
    justificado: "bg-warning/20 text-warning",
  };

  const statusLabels: Record<string, string> = {
    presente: "P",
    falta: "F",
    justificado: "J",
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Controle de Presença</h1>
        <p className="page-subtitle">Registro de frequência estilo planilha</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <Select value={selectedTurma} onValueChange={setSelectedTurma}>
          <SelectTrigger className="w-56"><SelectValue /></SelectTrigger>
          <SelectContent>
            {turmas.map(t => <SelectItem key={t.id} value={t.id}>{t.nome}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={selectedMateria} onValueChange={setSelectedMateria}>
          <SelectTrigger className="w-56"><SelectValue /></SelectTrigger>
          <SelectContent>
            {materias.map(m => <SelectItem key={m.id} value={m.id}>{m.nome}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <div className="flex gap-3 mb-4 text-xs">
        <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-success/40" /> Presente</span>
        <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-destructive/40" /> Falta</span>
        <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-warning/40" /> Justificado</span>
      </div>

      <div className="table-container overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-muted/50">
              <th className="text-left p-3 text-xs font-semibold text-muted-foreground uppercase sticky left-0 bg-muted/50 min-w-[180px]">Aluno</th>
              {datas.map(d => (
                <th key={d} className="text-center p-3 text-xs font-semibold text-muted-foreground min-w-[70px]">
                  {new Date(d + "T12:00:00").toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" })}
                </th>
              ))}
              <th className="text-center p-3 text-xs font-semibold text-muted-foreground uppercase min-w-[70px]">%</th>
            </tr>
          </thead>
          <tbody>
            {turmaAlunos.map((aluno) => {
              const alunoPresencas = presencasFiltradas.filter(p => p.aluno_id === aluno.id);
              const totalPresente = alunoPresencas.filter(p => p.status === "presente" || p.status === "justificado").length;
              const percentual = alunoPresencas.length > 0 ? Math.round((totalPresente / alunoPresencas.length) * 100) : 0;

              return (
                <tr key={aluno.id} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="p-3 font-medium text-sm sticky left-0 bg-card">{aluno.nome}</td>
                  {datas.map(d => {
                    const status = getStatus(aluno.id, d);
                    return (
                      <td key={d} className="p-3 text-center">
                        {status ? (
                          <span className={cn("inline-flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold cursor-pointer", statusColors[status])}>
                            {statusLabels[status]}
                          </span>
                        ) : (
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-xs text-muted-foreground/40 border border-dashed">—</span>
                        )}
                      </td>
                    );
                  })}
                  <td className="p-3 text-center">
                    <span className={cn("font-bold text-sm", percentual >= 75 ? "text-success" : "text-destructive")}>
                      {percentual}%
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
