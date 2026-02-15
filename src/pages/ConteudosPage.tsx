import { useState } from "react";
import { conteudos, materias } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, FileText } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function ConteudosPage() {
  const [search, setSearch] = useState("");
  const [filterMateria, setFilterMateria] = useState("all");

  const filtered = conteudos.filter(c => {
    const matchSearch = c.nome_conteudo.toLowerCase().includes(search.toLowerCase());
    const matchMateria = filterMateria === "all" || c.materia_id === filterMateria;
    return matchSearch && matchMateria;
  });

  return (
    <div className="animate-fade-in">
      <div className="page-header flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="page-title">Conteúdos</h1>
          <p className="page-subtitle">Organize os conteúdos por matéria</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button><Plus className="h-4 w-4 mr-2" />Novo Conteúdo</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Cadastrar Conteúdo</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Matéria (obrigatório)</Label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="Selecione a matéria" /></SelectTrigger>
                  <SelectContent>
                    {materias.map(m => <SelectItem key={m.id} value={m.id}>{m.nome}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div><Label>Nome do Conteúdo</Label><Input placeholder="Ex: Sistema Cardiovascular" /></div>
              <div><Label>Descrição</Label><Input placeholder="Descrição do conteúdo" /></div>
              <div><Label>Ordem de Exibição</Label><Input type="number" placeholder="1" /></div>
              <Button className="w-full">Salvar</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Buscar conteúdo..." value={search} onChange={e => setSearch(e.target.value)} className="pl-10" />
        </div>
        <Select value={filterMateria} onValueChange={setFilterMateria}>
          <SelectTrigger className="w-48"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas as Matérias</SelectItem>
            {materias.map(m => <SelectItem key={m.id} value={m.id}>{m.nome}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <div className="table-container">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-muted/50">
              <th className="text-left p-4 text-xs font-semibold text-muted-foreground uppercase">Ordem</th>
              <th className="text-left p-4 text-xs font-semibold text-muted-foreground uppercase">Conteúdo</th>
              <th className="text-left p-4 text-xs font-semibold text-muted-foreground uppercase">Matéria</th>
              <th className="text-left p-4 text-xs font-semibold text-muted-foreground uppercase">Descrição</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => {
              const materia = materias.find(m => m.id === c.materia_id);
              return (
                <tr key={c.id} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="p-4">
                    <span className="h-8 w-8 rounded-lg bg-primary/10 text-primary font-bold text-sm flex items-center justify-center">
                      {c.ordem_exibicao}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <FileText className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium text-sm">{c.nome_conteudo}</span>
                    </div>
                  </td>
                  <td className="p-4 text-sm text-muted-foreground">{materia?.nome}</td>
                  <td className="p-4 text-sm text-muted-foreground">{c.descricao}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
