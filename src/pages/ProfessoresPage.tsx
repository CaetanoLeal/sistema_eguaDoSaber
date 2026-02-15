import { useState } from "react";
import { professores, materias } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, GraduationCap } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

export default function ProfessoresPage() {
  const [search, setSearch] = useState("");
  const filtered = professores.filter(p => p.nome.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="animate-fade-in">
      <div className="page-header flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="page-title">Professores</h1>
          <p className="page-subtitle">Corpo docente do cursinho</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button><Plus className="h-4 w-4 mr-2" />Novo Professor</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Cadastrar Professor</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div><Label>Nome</Label><Input placeholder="Nome completo" /></div>
              <div><Label>Especialidade</Label><Input placeholder="Ex: Biologia" /></div>
              <div><Label>Telefone</Label><Input placeholder="(00) 00000-0000" /></div>
              <div><Label>Email</Label><Input type="email" placeholder="email@cursinho.com" /></div>
              <Button className="w-full">Salvar</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="mb-6 relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Buscar professor..." value={search} onChange={e => setSearch(e.target.value)} className="pl-10" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((p) => {
          const profs_materias = materias.filter(m => m.professor_id === p.id);
          return (
            <div key={p.id} className="stat-card">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <GraduationCap className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">{p.nome}</h3>
                  <p className="text-xs text-muted-foreground">{p.especialidade}</p>
                </div>
              </div>
              <div className="space-y-1 text-sm text-muted-foreground">
                <p>{p.email}</p>
                <p>{p.telefone}</p>
              </div>
              {profs_materias.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1">
                  {profs_materias.map(m => (
                    <span key={m.id} className="text-xs bg-accent text-accent-foreground px-2 py-0.5 rounded">{m.nome}</span>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
