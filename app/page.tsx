"use client";

import { useMemo, useState } from "react";
import { Users, Briefcase, ClipboardList, CalendarDays, Wallet, Target, Star, LogOut, Menu, Search, ShieldCheck, Bell, BarChart3 } from "lucide-react";
import { employees, finance, goals, projects, reports, tasks, users, vacations, type Role, type User} from "../data/mockData";

type View = "employees" | "tasks" | "projects" | "workload" | "finance" | "goals" | "rating" | "reports" | "vacations" | "attendance" | "notifications" | "myinfo";

const roleViews: Record<Role, View[]> = {
  director: ["employees", "finance", "goals", "rating", "reports", "vacations"],
  admin: ["employees", "attendance", "finance", "goals"],
  manager: ["tasks", "projects", "workload", "vacations", "reports"],
  employee: ["myinfo", "tasks", "notifications", "vacations"]
};

const labels: Record<View, string> = {
  employees: "Сотрудники",
  tasks: "Задачи",
  projects: "Проекты",
  workload: "Распределение работы",
  finance: "Финансы",
  goals: "Цели отделов",
  rating: "Рейтинг",
  reports: "Отчёты отделов",
  vacations: "Отпуск",
  attendance: "Перекличка",
  notifications: "Уведомления",
  myinfo: "Моя информация"
};

const icons: Partial<Record<View, any>> = {
  employees: Users,
  tasks: ClipboardList,
  projects: Briefcase,
  workload: BarChart3,
  finance: Wallet,
  goals: Target,
  rating: Star,
  reports: ShieldCheck,
  vacations: CalendarDays,
  attendance: Users,
  notifications: Bell,
  myinfo: ShieldCheck
};

function includesSearch(row: any, q: string) {
  return Object.values(row).join(" ").toLowerCase().includes(q.toLowerCase());
}

function DataTable({ rows }: { rows: any[] }) {
  if (!rows.length) {
    return <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500">Данных нет</div>;
  }

  const columns = Object.keys(rows[0]);

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft">
      <div className="overflow-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-white text-slate-900">
            <tr>
              {columns.map((c) => (
                <th key={c} className="border-b border-slate-200 px-5 py-4 font-bold">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} className={i % 2 ? "bg-slate-50" : "bg-white"}>
                {columns.map((c) => (
                  <td key={c} className="border-b border-slate-100 px-5 py-4 text-slate-700">{String(row[c])}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Login({ onLogin }: { onLogin: (user: User) => void }) {
  const [login, setLogin] = useState("director");
  const [password, setPassword] = useState("123");
  const [error, setError] = useState("");

  function submit() {
    const user = users.find((u) => u.login === login.trim() && u.password === password.trim());
    if (!user) {
      setError("Неверный логин или пароль");
      return;
    }
    onLogin(user);
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f9fd]">
      <div className="absolute -left-40 -top-52 h-[720px] w-[760px] rounded-full bg-blue-100/70" />
      <div className="relative mx-auto grid min-h-screen max-w-6xl grid-cols-1 items-center gap-10 px-8 py-10 lg:grid-cols-2">
        <section>
          <div className="mb-8 flex items-center gap-4">
            <div className="text-4xl font-black text-slate-950">SSA</div>
            <div className="text-sm font-bold uppercase leading-4 text-slate-500">Smart Staff<br />Analytics</div>
          </div>

          <h1 className="text-5xl font-black leading-tight text-slate-950">SSA Smart Staff<br />Analytics</h1>
          <p className="mt-5 max-w-md text-lg text-slate-500">Умная система управления персоналом и аналитики сотрудников</p>

          <div className="mt-10 grid gap-5">
            {["Управление сотрудниками", "Задачи и проекты", "Аналитика и отчёты", "Безопасность данных"].map((t, i) => (
              <div key={t} className="rounded-2xl bg-white/70 p-4 shadow-sm">
                <div className="font-bold text-slate-800">{t}</div>
                <div className="text-sm text-slate-500">{["Добавляйте, редактируйте и управляйте сотрудниками", "Назначайте задачи и отслеживайте прогресс", "Получайте точные отчёты для решений", "Контроль доступа пользователей"][i]}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[28px] border border-slate-200 bg-white p-10 shadow-soft">
          <h2 className="text-center text-3xl font-black text-slate-900">Вход в систему</h2>
          <p className="mt-2 text-center text-slate-500">Введите свои данные для входа</p>

          <div className="mt-8 space-y-4">
            <label className="block">
              <span className="text-sm font-semibold text-slate-500">Логин</span>
              <input value={login} onChange={(e) => setLogin(e.target.value)} className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-4 outline-none focus:border-blue-500" />
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-slate-500">Пароль</span>
              <input value={password} onChange={(e) => setPassword(e.target.value)} onKeyDown={(e) => e.key === "Enter" && submit()} type="password" className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-4 outline-none focus:border-blue-500" />
            </label>
            {error && <div className="rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-600">{error}</div>}
            <button onClick={submit} className="h-14 w-full rounded-xl bg-blue-600 font-bold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-500">Войти</button>
          </div>

          <p className="mt-7 text-center text-sm text-slate-400">Тест: director/admin/manager/employee — пароль 123</p>
        </section>
      </div>
    </main>
  );
}

export default function Home() {
  const [user, setUser] = useState<User | null>(null);
  const [collapsed, setCollapsed] = useState(false);
  const [view, setView] = useState<View>("employees");
  const [query, setQuery] = useState("");

  const views = user ? roleViews[user.role] : [];
  const title = labels[view] ?? "Dashboard";

  const rows = useMemo(() => {
    let data: any[] = [];
    if (view === "employees") data = employees.map((e, i) => ({ "№": i + 1, "ФИО": e.fullName, "Роль": e.role, "Отдел": e.department, "Статус": e.status }));
    if (view === "tasks" || view === "workload") data = tasks.map((t, i) => ({ "№": i + 1, "Отдел": t.department, "Ф.И.О": t.employee, "Задача": t.task, "Статус": t.status, "Дедлайн": t.deadline }));
    if (view === "projects") data = projects.map((p) => ({ "Проект": p.projectName, "Отдел": p.department, "Статус": p.status, "Комментарий": p.comment }));
    if (view === "finance") data = finance.map((f) => ({ "№": f.id, "Отдел": f.department, "Сумма": f.amount, "Тип": f.type, "Описание": f.description, "Дата": f.date }));
    if (view === "goals") data = goals.map((g) => ({ "№": g.id, "Отдел": g.department, "Цель": g.goal, "Прогресс": g.progress, "Срок": g.deadline, "Статус": g.status }));
    if (view === "rating") data = employees.map((e, i) => ({ "№": i + 1, "ФИО": e.fullName, "Роль": e.role, "Отдел": e.department, "Рейтинг": e.rating }));
    if (view === "reports") data = reports.map((r, i) => ({ "№": i + 1, "Отдел": r.department, "Статус": r.status, "Отчёт": r.comment }));
    if (view === "vacations") data = vacations.map((v, i) => ({ "№": i + 1, "ФИО": v.name, "Отдел": v.department, "Начало": v.start, "Конец": v.end, "Дней": v.days, "Статус": v.status }));
    if (view === "attendance") data = employees.map((e, i) => ({ "№": i + 1, "ФИО": e.fullName, "Отдел": e.department, "Сегодня": i % 2 ? "Пришел" : "Не отмечен" }));
    if (view === "notifications") data = [{ "№": 1, "Сообщение": "Новая задача назначена" }, { "№": 2, "Сообщение": "Подходит срок сдачи" }];
    return data.filter((r) => !query.trim() || includesSearch(r, query));
  }, [view, query]);

  if (!user) return <Login onLogin={(u) => { setUser(u); setView(roleViews[u.role][0]); }} />;

  return (
    <main className="flex min-h-screen bg-[#f5f7fb]">
      <aside className={`${collapsed ? "w-20" : "w-72"} fixed inset-y-0 left-0 z-20 bg-slate-950 text-white transition-all`}>
        <div className="h-[78px] border-b border-white/10 px-7 py-3">
          {!collapsed && <><div className="text-3xl font-black">SSA</div><div className="text-xs text-slate-400">Smart Staff Analytics</div></>}
        </div>
        <nav className="space-y-2 p-4">
          {views.map((v) => {
            const Icon = icons[v] || Users;
            return (
              <button key={v} onClick={() => { setView(v); setQuery(""); }} className={`flex h-14 w-full items-center gap-3 rounded-2xl px-4 text-left font-semibold transition ${view === v ? "bg-slate-800" : "hover:bg-slate-900"}`}>
                <Icon size={20} />
                {!collapsed && labels[v]}
              </button>
            );
          })}
          <button onClick={() => setUser(null)} className="flex h-14 w-full items-center gap-3 rounded-2xl px-4 text-left font-semibold text-slate-300 hover:bg-slate-900">
            <LogOut size={20} /> {!collapsed && "Выход"}
          </button>
        </nav>
      </aside>

      <section className={`flex min-h-screen flex-1 flex-col transition-all ${collapsed ? "ml-20" : "ml-72"}`}>
        <header className="sticky top-0 z-10 flex h-[78px] items-center justify-between border-b border-slate-200 bg-white px-8">
          <div className="flex items-center gap-5">
            <button onClick={() => setCollapsed(!collapsed)} className="rounded-xl p-2 hover:bg-slate-100"><Menu /></button>
            <div>
              <h1 className="text-2xl font-black text-slate-950">DASHBOARD | {title}</h1>
              <p className="text-sm text-slate-500">{user.fullName} | {user.role}</p>
            </div>
          </div>
          <div className="text-sm font-bold text-slate-500">Время сервера <span className="ml-3 text-slate-900">{new Date().toLocaleDateString("ru-RU")}</span></div>
        </header>

        <div className="p-7">
          {view !== "myinfo" && (
            <div className="mb-6 flex items-center gap-4 rounded-3xl bg-white p-5 shadow-sm">
              <div className="flex h-12 w-[370px] items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4">
                <Search size={18} className="text-slate-400" />
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Поиск..." className="w-full outline-none" />
              </div>
              <button onClick={() => { if (query && rows.length === 0) { alert("Такого сотрудника нет в базе!"); setQuery(""); } }} className="h-12 rounded-2xl bg-slate-950 px-8 font-bold text-white">Поиск</button>
            </div>
          )}

          {view === "myinfo" ? (
            <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-soft">
              <h2 className="text-3xl font-black">Информация о сотруднике</h2>
              <div className="mt-8 grid max-w-3xl grid-cols-2 gap-5 text-lg">
                <b>ФИО:</b><span>{user.fullName}</span>
                <b>Логин:</b><span>{user.login}</span>
                <b>Роль:</b><span>{user.role}</span>
                <b>Отдел:</b><span>{user.department}</span>
              </div>
            </div>
          ) : (
            <DataTable rows={rows.length ? rows : []} />
          )}
        </div>
      </section>
    </main>
  );
}
