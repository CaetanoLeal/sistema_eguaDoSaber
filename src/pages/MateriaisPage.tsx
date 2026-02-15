import { useState } from "react";
import { materiais, materias, conteudos, modulos } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, Upload, FileText, Video, Link, BookOpen } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const tipoIcons: Record<string, React.ReactNode> = {
  PDF: <FileText className="h-4 w-4" />,
  Apostila: <BookOpen className="h-4 w-4" />,
  Vídeo: <Video className="h-4 w-4" />,
  Link: <Link className="h-4 w-4" />,
  Exercício: <FileText className="h-4 w-4" />,
  Atividade: <FileText className="h-4 w-4" />,
};

const tipoCores: Record<string, string> = {
  PDF: "bg-destructive/10 text-destructive",
  Apostila: "bg-primary/10 text-primary",
  Vídeo: "bg-info/10 text-info",
  Link: "bg-success/10 text-success",
  Exercício: "bg-warning/10 text-warning",
  Atividade: "bg-secondary/20 text-secondary-foreground",
};

export default function MateriaisPage() {
  const [search, setSearch] = useState("");
  const [filterTipo, setFilterTipo] = useState("all");

  const filtered = materiais.filter(m => {
    const matchSearch = m.titulo.toLowerCase().includes(search.toLowerCase());
    const matchTipo = filterTipo === "all" || m.tipo === filterTipo;
    return matchSearch && matchTipo;
  });

  return (
    <div className="animate-fade-in">
      <div className="page-header flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="page-title">Gerenciar Materiais</h1>
          <p className="page-subtitle">Upload de materiais de estudo organizados hierarquicamente</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button><Upload className="h-4 w-4 mr-2" />Novo Material</Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader><DialogTitle>Cadastrar Material</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Matéria (obrigatório)</Label>
                <Select><SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                  <SelectContent>{materias.map(m => <SelectItem key={m.id} value={m.id}>{m.nome}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div>
                <Label>Conteúdo</Label>
                <Select><SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                  <SelectContent>{conteudos.map(c => <SelectItem key={c.id} value={c.id}>{c.nome_conteudo}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div>
                <Label>Módulo (opcional)</Label>
                <Select><SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                  <SelectContent>{modulos.map(m => <SelectItem key={m.id} value={m.id}>{m.titulo_modulo}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div><Label>Título</Label><Input placeholder="Nome do material" /></div>
              <div>
                <Label>Tipo</Label>
                <Select><SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                  <SelectContent>
                    {["PDF", "Apostila", "Atividade", "Exercício", "Vídeo", "Link"].map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div><Label>URL / Arquivo</Label><Input placeholder="Link ou upload" /></div>
              <div><Label>Descrição</Label><Input placeholder="Breve descrição" /></div>
              <Button className="w-full">Salvar Material</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Buscar material..." value={search} onChange={e => setSearch(e.target.value)} className="pl-10" />
        </div>
        <Select value={filterTipo} onValueChange={setFilterTipo}>
          <SelectTrigger className="w-44"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos os Tipos</SelectItem>
            {["PDF", "Apostila", "Atividade", "Exercício", "Vídeo", "Link"].map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <div className="table-container">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-muted/50">
              <th className="text-left p-4 text-xs font-semibold text-muted-foreground uppercase">Material</th>
              <th className="text-left p-4 text-xs font-semibold text-muted-foreground uppercase">Tipo</th>
              <th className="text-left p-4 text-xs font-semibold text-muted-foreground uppercase">Matéria</th>
              <th className="text-left p-4 text-xs font-semibold text-muted-foreground uppercase">Conteúdo</th>
              <th className="text-left p-4 text-xs font-semibold text-muted-foreground uppercase">Data</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((m) => {
              const mat = materias.find(x => x.id === m.materia_id);
              const cont = conteudos.find(x => x.id === m.conteudo_id);
              return (
                <tr key={m.id} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="p-4 font-medium text-sm">{m.titulo}</td>
                  <td className="p-4">
                    <Badge variant="outline" className={tipoCores[m.tipo]}>
                      <span className="mr-1.5">{tipoIcons[m.tipo]}</span>{m.tipo}
                    </Badge>
                  </td>
                  <td className="p-4 text-sm text-muted-foreground">{mat?.nome}</td>
                  <td className="p-4 text-sm text-muted-foreground">{cont?.nome_conteudo}</td>
                  <td className="p-4 text-sm text-muted-foreground">{m.data_upload}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
