import React from "react";
import SideBar from "./components/SideBar";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Chart from "./components/Chart";
import { useNavigate } from "react-router-dom";
import { CircleAlert, Clipboard, ClipboardList, Trophy } from "lucide-react";
import { Button } from "./components/ui/button";
import { TrendingUp } from "lucide-react";
import { Pie, PieChart } from "recharts";
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

function Dashboard() {
  const nav = useNavigate();
  const handleLogout = (): void => {
    const res = confirm("Tem certeza que deseja sair?");
    if (res) {
      nav("/");
    }
    return;
  };

  const chartData = [
    { browser: "chrome", visitors: 275, fill: "var(--color-chrome)" },
    { browser: "safari", visitors: 200, fill: "var(--color-safari)" },
    { browser: "firefox", visitors: 187, fill: "var(--color-firefox)" },
    { browser: "edge", visitors: 173, fill: "var(--color-edge)" },
    { browser: "other", visitors: 90, fill: "var(--color-other)" },
  ];
  const chartConfig = {
    visitors: {
      label: "Visitors",
    },
    chrome: {
      label: "Chrome",
      color: "#065f46",
    },
    safari: {
      label: "Safari",
      color: "#047857",
    },
    firefox: {
      label: "Firefox",
      color: "#059669",
    },
    edge: {
      label: "Edge",
      color: "#10b981",
    },
    other: {
      label: "Other",
      color: "#34d399",
    },
  } satisfies ChartConfig;

  return (
    <div className="ml-75 mt-8 mb-12 gap-10 w-[1570px] min-h-screen flex flex-col">
      <SideBar handleLogout={handleLogout} />
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <div className="grid grid-cols-3 flex-grow gap-10 h-full">
        <Card className="rounded-lg hover:scale-102 duration-300 transition-all">
          <CardHeader>
            <CardTitle>Tarefas Pendentes</CardTitle>
            <CardDescription>
              Total de tarefas que precisam da sua atenção
            </CardDescription>
            <CardAction>
              <ClipboardList className="text-emerald-700"/>
            </CardAction>
          </CardHeader>
          <CardContent>
            <p className="font-bold text-3xl text-emerald-700">12</p>
          </CardContent>
          <CardFooter>
            <Button
              className="cursor-pointer duration-300 transition-all"
              variant={"ghost"}
            >
              Ver Tarefas
            </Button>
          </CardFooter>
        </Card>
        <Card className="rounded-lg hover:scale-102 duration-300 transition-all">
          <CardHeader>
            <CardTitle>Concluídas este mês</CardTitle>
            <CardDescription>+5% em relação a agosto</CardDescription>
            <CardAction>
              <Trophy className="text-amber-600" />
            </CardAction>
          </CardHeader>
          <CardContent>
            <p className="font-bold text-3xl text-emerald-700">42</p>
          </CardContent>
          <CardFooter></CardFooter>
        </Card>
        <Card className="rounded-lg hover:scale-102 duration-300 transition-all">
          <CardHeader>
            <CardTitle>Tarefas em atraso</CardTitle>
            <CardDescription>
              Ações que já deveriam ter sido finalizadas
            </CardDescription>
            <CardAction>
              <CircleAlert className="text-red-500" />
            </CardAction>
          </CardHeader>
          <CardContent>
            <p className="font-bold text-3xl text-red-500">3</p>
          </CardContent>
          <CardFooter>
            <Button
              className="cursor-pointer duration-300 transition-all"
              variant={"ghost"}
            >
              Revisar agora
            </Button>
          </CardFooter>
        </Card>
        <div className="col-span-2 row-span-1">
          <Chart />
        </div>
        <Card className="flex flex-col justify-center">
          <CardHeader className="items-center pb-0">
            <CardTitle>Gráfico navegadores</CardTitle>
            <CardDescription>Julho - Setembro 2025</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 pb-0 ">
            <ChartContainer
              config={chartConfig}
              className="mx-auto aspect-square max-h-[350px]"
            >
              <PieChart>
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel />}
                />
                <Pie
                  data={chartData}
                  dataKey="visitors"
                  nameKey="browser"
                  stroke="0"
                />
              </PieChart>
            </ChartContainer>
          </CardContent>
          <CardFooter className="flex-col gap-2 text-sm">
            <div className="flex items-center gap-2 leading-none font-medium">
              Evolução de 5% esse mês<TrendingUp className="h-4 w-4" />
            </div>
            <div className="text-muted-foreground leading-none">
              Mostrando o total de visitantes nos últimos 3 meses
            </div>
            <div className="mt-2 flex flex-wrap gap-4">
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

export default Dashboard;
