import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useEffect, useState } from "react";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Button } from "./ui/button";
import { Trash, User } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import SideBar from "./SideBar";

function ToDoList() {
  const [task, setTask] = useState("");
  const [status, setStatus] = useState<boolean>(false);
  const [data, setData] = useState([
    { id: 1, task: "Comprar guloseimas", status: false },
    { id: 2, task: "Caminhar com o cachorro", status: true },
    { id: 3, task: "Ler um livro", status: false },
    { id: 4, task: "Estudar React", status: true },
    { id: 5, task: "Fazer exercícios", status: false },
    { id: 6, task: "Cozinhar o jantar", status: true },
    { id: 7, task: "Limpar a casa", status: false },
    { id: 8, task: "Responder emails", status: true },
    { id: 9, task: "Planejar viagem", status: false },
    { id: 10, task: "Assistir a um filme", status: true },
    { id: 11, task: "Meditar", status: false },
    { id: 12, task: "Jogar videogame", status: true },
    { id: 13, task: "Fazer compras", status: false },
    { id: 14, task: "Visitar amigos", status: true },
    { id: 15, task: "Escrever no diário", status: false },
    { id: 16, task: "Aprender algo novo", status: true },
    { id: 17, task: "Organizar fotos", status: false },
    { id: 18, task: "Fazer jardinagem", status: true },
    { id: 19, task: "Praticar um hobby", status: false },
    { id: 20, task: "Planejar a semana", status: true },
  ]);
  const nav = useNavigate();
  const [searchParams] = useState(new URLSearchParams(window.location.search));
  const name = searchParams.get("name");
  const email = searchParams.get("email");
  const id = useParams().id;

  function handleClean(): void {
    const res = confirm("Tem certeza que deseja limpar a lista?");
    if (res) {
      setData([]);
    }
    return;
  }

  function handleAdd(): void {
    setData([...data, { id: data.length + 1, task, status }]);
    setTask("");
  }

  const handleDeleteTask = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    const row = target.closest("tr");
    if (row) {
      const id = parseInt(row.firstElementChild?.textContent || "0", 10);
      setData(data.filter((item) => item.id !== id));
    }
  };

  const handleLogout = (): void => {
    const res = confirm("Tem certeza que deseja sair?");
    if (res) {
      nav("/");
    }
    return;
  };

  const change = (status: boolean): string => {
    if (!status) {
      return "Aberto";
    }
    return "Fechada";
  };

  useEffect((): void => {
    if (!id || !name || !email) {
      nav("/");
    }
  }, [id, name, email]);

  return (
    <div className="container mx-auto my-8 w-full flex flex-col ml-75">
      <SideBar handleLogout={handleLogout} />
      <div className="flex flex-col ">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold mb-4">Lista de tarefas</h1>
          <div className="flex flex-row items-center gap-4">
            <div className="flex items-center gap-2">
              <User />
              <p className="font-semibold text-xl">{name}</p>
            </div>
          </div>
        </div>
        <div className="flex justify-between">
          <div className="flex gap-4 mb-4">
            <div>
              <Label htmlFor="task" className="mb-2 block">
                Qual a nova tarefa?
              </Label>
              <Input
                placeholder="Add a new task..."
                className="w-auto"
                value={task}
                onChange={(e) => setTask(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="task" className="mb-2 block">
                Status
              </Label>
              <Select
                value={String(status)}
                onValueChange={(valorString) => {
                  setStatus(valorString === "true");
                }}
              >
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="true">Aberto</SelectItem>
                  <SelectItem value="false">Fechado</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div>
            <Button onClick={handleAdd} className="mt-6 cursor-pointer">
              Adicionar
            </Button>
            <Button
              variant={"destructive"}
              onClick={handleClean}
              className="mt-6 ml-4 cursor-pointer"
            >
              Limpar
            </Button>
          </div>
        </div>
      </div>
      <Table>
        <TableCaption>Uma lista com as suas tarefas recentes</TableCaption>
        <TableHeader>
          <TableRow className="grid grid-cols-[1fr_2fr_1fr_auto] pt-4">
            <TableHead className="text-center">ID</TableHead>
            <TableHead className="text-center">Tarefa</TableHead>
            <TableHead className="text-center">Status</TableHead>
            <Trash className="text-white" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((item) => (
            <TableRow
              className="grid grid-cols-[1fr_2fr_1fr_auto] items-center"
              key={item.id}
            >
              <TableCell className="font-semibold text-center">
                {item.id}
              </TableCell>
              <TableCell className="text-center">{item.task}</TableCell>
              <TableCell className="text-center">
                {change(item.status)}
              </TableCell>
              <Trash
                className="text-red-500 cursor-pointer"
                onClick={handleDeleteTask}
              />
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export default ToDoList;
