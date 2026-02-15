import { useState } from "react";
import { notas, alunos, materias } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

export default function NotasPage() {
  const [search, setSearch] = useState("");
  const [filterMateria, setFilterMateria] = useState("all");

  // Group notas by aluno
  const alunoIds = [...new Set(notas.map(n => n.aluno_id))];

  const filtered = alunoIds.filter(id => {
    const aluno = alunos.find(a => a.id === id);
    const matchSearch = aluno?.nome.toLowerCase().includes(search.toLowerCase()) ?? false;
    const matchMateria = filterMateria === "all" || notas.some(n => n.aluno_id === id && n.materia_id === filterMateria);
    return matchSearch && matchMateria;
  });

  return (
    <div className="animate-fade-in">
      <div className="page-header flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="page-title">Notas</h1>
          <p className="page-subtitle">Lançamento e consulta de notas com média automática</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button><Plus className="h-4 w-4 mr-2" />Lançar Nota</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Lançar Nota</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Aluno</Label>
                <Select><SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                  <SelectContent>{alunos.map(a => <SelectItem key={a.id} value={a.id}>{a.nome}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div>
                <Label>Matéria</Label>
                <Select><SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                  <SelectContent>{materias.map(m => <SelectItem key={m.id} value={m.id}>{m.nome}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div><Label>Tipo de Avaliação</Label><Input placeholder="Ex: Prova 1, Simulado" /></div>
              <div><Label>Nota (0-10)</Label><Input type="number" step="0.1" min="0" max="10" placeholder="8.5" /></div>
              <div><Label>Data</Label><Input type="date" /></div>
              <Button className="w-full">Salvar</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Buscar aluno..." value={search} onChange={e => setSearch(e.target.value)} className="pl-10" />
        </div>
        <Select value={filterMateria} onValueChange={setFilterMateria}>
          <SelectTrigger className="w-48"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas as Matérias</SelectItem>
            {materias.map(m => <SelectItem key={m.id} value={m.id}>{m.nome}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-4">
        {filtered.map((alunoId) => {
          const aluno = alunos.find(a => a.id === alunoId);
          const alunoNotas = notas.filter(n => n.aluno_id === alunoId && (filterMateria === "all" || n.materia_id === filterMateria));
          const media = alunoNotas.length > 0 ? alunoNotas.reduce((acc, n) => acc + n.nota, 0) / alunoNotas.length : 0;

          return (
            <div key={alunoId} className="table-container p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold font-display">{aluno?.nome}</h3>
                <span className={cn("text-lg font-bold px-3 py-1 rounded-lg", media >= 7 ? "bg-success/10 text-success" : media >= 5 ? "bg-warning/10 text-warning" : "bg-destructive/10 text-destructive")}>
                  Média: {media.toFixed(1)}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {alunoNotas.map((n) => {
                  const mat = materias.find(m => m.id === n.materia_id);
                  return (
                    <div key={n.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <div>
                        <p className="text-sm font-medium">{mat?.nome}</p>
                        <p className="text-xs text-muted-foreground">{n.tipo_avaliacao} · {n.data}</p>
                      </div>
                      <span className={cn("text-sm font-bold", n.nota >= 7 ? "text-success" : n.nota >= 5 ? "text-warning" : "text-destructive")}>
                        {n.nota.toFixed(1)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
