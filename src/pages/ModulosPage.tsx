import { useState } from "react";
import { modulos, conteudos, materias } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, Monitor } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function ModulosPage() {
  const [search, setSearch] = useState("");

  const filtered = modulos.filter(m => m.titulo_modulo.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="animate-fade-in">
      <div className="page-header flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="page-title">Módulos EAD</h1>
          <p className="page-subtitle">Módulos criados a partir dos conteúdos</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button><Plus className="h-4 w-4 mr-2" />Novo Módulo</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Cadastrar Módulo EAD</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Conteúdo (obrigatório)</Label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="Selecione o conteúdo" /></SelectTrigger>
                  <SelectContent>
                    {conteudos.map(c => {
                      const mat = materias.find(m => m.id === c.materia_id);
                      return <SelectItem key={c.id} value={c.id}>{mat?.nome} → {c.nome_conteudo}</SelectItem>;
                    })}
                  </SelectContent>
                </Select>
              </div>
              <div><Label>Título do Módulo</Label><Input placeholder="Ex: Introdução ao tema" /></div>
              <div><Label>Descrição</Label><Input placeholder="Descrição" /></div>
              <div><Label>Ordem</Label><Input type="number" placeholder="1" /></div>
              <Button className="w-full">Salvar</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="mb-6 relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Buscar módulo..." value={search} onChange={e => setSearch(e.target.value)} className="pl-10" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((mod) => {
          const cont = conteudos.find(c => c.id === mod.conteudo_id);
          const mat = materias.find(m => m.id === cont?.materia_id);
          return (
            <div key={mod.id} className="stat-card">
              <div className="flex items-center gap-2 mb-3">
                <div className="h-10 w-10 rounded-xl bg-info/10 flex items-center justify-center">
                  <Monitor className="h-5 w-5 text-info" />
                </div>
                <span className="text-xs bg-accent text-accent-foreground px-2 py-1 rounded-lg font-medium">
                  Módulo {mod.ordem}
                </span>
              </div>
              <h3 className="font-semibold font-display">{mod.titulo_modulo}</h3>
              <p className="text-sm text-muted-foreground mt-1">{mod.descricao}</p>
              <div className="mt-4 text-xs text-muted-foreground">
                {mat?.nome} → {cont?.nome_conteudo}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
