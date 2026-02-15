import { useState } from "react";
import { alunos, turmas, notas, materias } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, Search } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function AlunosPage() {
  const [search, setSearch] = useState("");
  const filtered = alunos.filter(a => a.nome.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="animate-fade-in">
      <div className="page-header flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="page-title">Alunos</h1>
          <p className="page-subtitle">Cadastro e acompanhamento de alunos</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button><Plus className="h-4 w-4 mr-2" />Novo Aluno</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Cadastrar Aluno</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div><Label>Nome</Label><Input placeholder="Nome completo" /></div>
              <div><Label>CPF</Label><Input placeholder="000.000.000-00" /></div>
              <div><Label>Data de Nascimento</Label><Input type="date" /></div>
              <div><Label>Telefone</Label><Input placeholder="(00) 00000-0000" /></div>
              <div><Label>Email</Label><Input type="email" placeholder="email@exemplo.com" /></div>
              <div>
                <Label>Turma</Label>
                <Select><SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                  <SelectContent>{turmas.map(t => <SelectItem key={t.id} value={t.id}>{t.nome}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <Button className="w-full">Salvar</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="mb-6 relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Buscar aluno..." value={search} onChange={e => setSearch(e.target.value)} className="pl-10" />
      </div>

      <div className="table-container">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-muted/50">
              <th className="text-left p-4 text-xs font-semibold text-muted-foreground uppercase">Nome</th>
              <th className="text-left p-4 text-xs font-semibold text-muted-foreground uppercase">CPF</th>
              <th className="text-left p-4 text-xs font-semibold text-muted-foreground uppercase">Turma</th>
              <th className="text-left p-4 text-xs font-semibold text-muted-foreground uppercase">Média</th>
              <th className="text-left p-4 text-xs font-semibold text-muted-foreground uppercase">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((a) => {
              const turma = turmas.find(t => t.id === a.turma_id);
              const alunoNotas = notas.filter(n => n.aluno_id === a.id);
              const media = alunoNotas.length > 0 ? (alunoNotas.reduce((acc, n) => acc + n.nota, 0) / alunoNotas.length).toFixed(1) : "—";
              return (
                <tr key={a.id} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="p-4 font-medium text-sm">{a.nome}</td>
                  <td className="p-4 text-sm text-muted-foreground">{a.cpf}</td>
                  <td className="p-4 text-sm text-muted-foreground">{turma?.nome}</td>
                  <td className="p-4">
                    <span className={`text-sm font-bold ${typeof media === "string" && media !== "—" && parseFloat(media) >= 7 ? "text-success" : typeof media === "string" && media !== "—" ? "text-warning" : "text-muted-foreground"}`}>
                      {media}
                    </span>
                  </td>
                  <td className="p-4">
                    <Badge variant={a.status === "ativo" ? "default" : "secondary"}>{a.status}</Badge>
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
