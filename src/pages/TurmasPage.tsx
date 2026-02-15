import { useState } from "react";
import { turmas, alunos, materias } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, Building2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function TurmasPage() {
  const [search, setSearch] = useState("");
  const filtered = turmas.filter(t => t.nome.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="animate-fade-in">
      <div className="page-header flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="page-title">Turmas</h1>
          <p className="page-subtitle">Gestão de turmas do cursinho</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button><Plus className="h-4 w-4 mr-2" />Nova Turma</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Cadastrar Turma</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div><Label>Nome</Label><Input placeholder="Ex: Turma A - Intensivo" /></div>
              <div>
                <Label>Turno</Label>
                <Select><SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Manhã">Manhã</SelectItem>
                    <SelectItem value="Tarde">Tarde</SelectItem>
                    <SelectItem value="Noite">Noite</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div><Label>Ano</Label><Input type="number" placeholder="2025" /></div>
              <Button className="w-full">Salvar</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="mb-6 relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Buscar turma..." value={search} onChange={e => setSearch(e.target.value)} className="pl-10" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((t) => {
          const qtdAlunos = alunos.filter(a => a.turma_id === t.id && a.status === "ativo").length;
          return (
            <div key={t.id} className="stat-card">
              <div className="flex items-start justify-between mb-3">
                <div className="h-10 w-10 rounded-xl bg-info/10 flex items-center justify-center">
                  <Building2 className="h-5 w-5 text-info" />
                </div>
                <Badge variant="outline">{t.turno}</Badge>
              </div>
              <h3 className="font-semibold font-display">{t.nome}</h3>
              <div className="mt-3 flex items-center justify-between text-sm text-muted-foreground">
                <span>{qtdAlunos} alunos</span>
                <span>{t.ano}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
