import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./components/App";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ToDoList from "./components/ToDoList.tsx";
import Dashboard from "./Dashboard.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path={`/todolist/:id`} element={<ToDoList />} />
        <Route path={`/dashboard/:id`} element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
