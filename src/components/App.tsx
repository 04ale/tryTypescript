import { Button } from "@/components/ui/button";
import {
  Card,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/img/logo.png";
import { HeroGeometric } from "@/components/ui/shadcn-io/shape-landing-hero";
interface Pessoa {
  id: number;
  nome: string;
  email: string;
  senha: string;
}

function App() {
  const [user, setUser] = useState({ id: 0, nome: "", email: "", senha: "" });
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();
  const pessoas: Pessoa[] = [
    {
      id: 1,
      nome: "Claudio",
      email: "claudio@email.com",
      senha: "cla123",
    },
    {
      id: 2,
      nome: "Roberta",
      email: "roberta@email.com",
      senha: "rob123",
    },
    {
      id: 3,
      nome: "Marcos",
      email: "marcos@email.com",
      senha: "mar123",
    },
  ];

  function handleSubmit(e: React.FormEvent): void {
    e.preventDefault();
    const pessoa = pessoas.find(
      (p) => p.email === email && p.senha === password
    );

    if (pessoa) {
      setUser(pessoa);
      nav(`/todolist/${pessoa.id}?name=${pessoa.nome}&email=${pessoa.email}`);
      alert(`Bem-vindo(a), ${pessoa.nome}!`);
    } else {
      alert("Email ou senha incorretos.");
    }
  }
  return (
    <div className="h-screen w-screen flex">
      <Card className="w-1/2 h-full flex items-center justify-center">
        <form
          className="flex items-center justify-center flex-col gap-6"
          onSubmit={handleSubmit}
        >
          <img src={logo} className="h-25 absolute top-30"/>
          <CardTitle className="text-4xl font-bold">LOGIN</CardTitle>
          <CardDescription>Entre na sua conta por aqui</CardDescription>
          <CardContent className="flex flex-col gap-4 w-[450px] items-center">
            <div className="grid gap-2 w-full">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                value={email}
                type="email"
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email"
              />
            </div>
            <div className="grid gap-2 w-full">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                placeholder="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <Button className="w-25 cursor-pointer">Entrar</Button>
          </CardContent>
          <CardFooter>
            <p className="text-zinc-400 cursor-pointer">Esqueceu a senha?</p>
          </CardFooter>
        </form>
      </Card>
      <div className="w-1/2">
        <HeroGeometric
          badge="Crie sua conta"
          title1="Transforme sua"
          title2="Experiência"
          description="Transforme sua experiência digital com nossos dashboards e lista de tarefas."
        />
      </div>
    </div>
  );
}

export default App;
