import { Users, BookOpen, GraduationCap, Building2, FileText, Monitor, TrendingUp, ClipboardCheck } from "lucide-react";
import { alunos, materias, professores, turmas, conteudos, modulos, notas, materiais } from "@/data/mockData";

const stats = [
  { label: "Alunos", value: alunos.filter(a => a.status === "ativo").length, icon: Users, color: "bg-primary/10 text-primary" },
  { label: "Matérias", value: materias.filter(m => m.status === "ativa").length, icon: BookOpen, color: "bg-secondary/20 text-secondary-foreground" },
  { label: "Professores", value: professores.length, icon: GraduationCap, color: "bg-success/10 text-success" },
  { label: "Turmas", value: turmas.length, icon: Building2, color: "bg-info/10 text-info" },
  { label: "Conteúdos", value: conteudos.length, icon: FileText, color: "bg-warning/10 text-warning" },
  { label: "Módulos EAD", value: modulos.length, icon: Monitor, color: "bg-primary/10 text-primary" },
  { label: "Materiais", value: materiais.length, icon: ClipboardCheck, color: "bg-success/10 text-success" },
  { label: "Média Geral", value: (notas.reduce((a, b) => a + b.nota, 0) / notas.length).toFixed(1), icon: TrendingUp, color: "bg-secondary/20 text-secondary-foreground" },
];

export default function Dashboard() {
  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-subtitle">Visão geral do cursinho pré-ENEM</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="stat-card flex items-center gap-4">
            <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${stat.color}`}>
              <stat.icon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-2xl font-bold font-display">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Recent activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="table-container p-6">
          <h2 className="text-lg font-semibold font-display mb-4">Últimas Notas</h2>
          <div className="space-y-3">
            {notas.slice(0, 5).map((nota) => {
              const aluno = alunos.find(a => a.id === nota.aluno_id);
              const materia = materias.find(m => m.id === nota.materia_id);
              return (
                <div key={nota.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <div>
                    <p className="font-medium text-sm">{aluno?.nome}</p>
                    <p className="text-xs text-muted-foreground">{materia?.nome} - {nota.tipo_avaliacao}</p>
                  </div>
                  <span className={`text-sm font-bold px-2.5 py-1 rounded-lg ${nota.nota >= 7 ? "bg-success/10 text-success" : nota.nota >= 5 ? "bg-warning/10 text-warning" : "bg-destructive/10 text-destructive"}`}>
                    {nota.nota.toFixed(1)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="table-container p-6">
          <h2 className="text-lg font-semibold font-display mb-4">Matérias Ativas</h2>
          <div className="space-y-3">
            {materias.filter(m => m.status === "ativa").map((materia) => {
              const prof = professores.find(p => p.id === materia.professor_id);
              const qtdConteudos = conteudos.filter(c => c.materia_id === materia.id).length;
              return (
                <div key={materia.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <div>
                    <p className="font-medium text-sm">{materia.nome}</p>
                    <p className="text-xs text-muted-foreground">{prof?.nome} · {materia.carga_horaria}h</p>
                  </div>
                  <span className="text-xs bg-accent text-accent-foreground px-2.5 py-1 rounded-lg font-medium">
                    {qtdConteudos} conteúdos
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
