import { useState } from "react";
import { materias, professores, conteudos } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, BookOpen } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function MateriasPage() {
  const [search, setSearch] = useState("");
  const filtered = materias.filter(m => m.nome.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="animate-fade-in">
      <div className="page-header flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="page-title">Matérias</h1>
          <p className="page-subtitle">Gerencie as disciplinas do cursinho</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button><Plus className="h-4 w-4 mr-2" />Nova Matéria</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Cadastrar Matéria</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div><Label>Nome</Label><Input placeholder="Ex: Biologia" /></div>
              <div><Label>Descrição</Label><Input placeholder="Descrição da matéria" /></div>
              <div><Label>Carga Horária (h)</Label><Input type="number" placeholder="120" /></div>
              <div>
                <Label>Professor</Label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                  <SelectContent>
                    {professores.map(p => <SelectItem key={p.id} value={p.id}>{p.nome}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <Button className="w-full">Salvar</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="mb-6 relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Buscar matéria..." value={search} onChange={e => setSearch(e.target.value)} className="pl-10" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((m) => {
          const prof = professores.find(p => p.id === m.professor_id);
          const qtd = conteudos.filter(c => c.materia_id === m.id).length;
          return (
            <div key={m.id} className="stat-card">
              <div className="flex items-start justify-between mb-3">
                <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <BookOpen className="h-5 w-5 text-primary" />
                </div>
                <Badge variant={m.status === "ativa" ? "default" : "secondary"}>
                  {m.status}
                </Badge>
              </div>
              <h3 className="font-semibold font-display text-lg">{m.nome}</h3>
              <p className="text-sm text-muted-foreground mt-1">{m.descricao}</p>
              <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                <span>{prof?.nome}</span>
                <span>{m.carga_horaria}h · {qtd} conteúdos</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
