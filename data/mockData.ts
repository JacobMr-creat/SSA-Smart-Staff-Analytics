export type Role = "director" | "admin" | "manager" | "employee";

export type User = {
  login: string;
  password: string;
  role: Role;
  fullName: string;
  department: string;
};

export const users: User[] = [
  { login: "director", password: "123", role: "director", fullName: "Директор SSA", department: "Главный офис" },
  { login: "admin", password: "123", role: "admin", fullName: "Администратор SSA", department: "HR" },
  { login: "manager", password: "123", role: "manager", fullName: "Менеджер SSA", department: "IT" },
  { login: "employee", password: "123", role: "employee", fullName: "Сотрудник SSA", department: "IT" }
];

export const employees = [
  { id: 1, fullName: "Алиев Тимур", login: "timur", role: "employee", department: "IT", salary: 4500000, phone: "+998 90 111 22 33", email: "timur@ssa.uz", status: "Active", rating: 86 },
  { id: 2, fullName: "Каримова Мадина", login: "madina", role: "manager", department: "HR", salary: 5200000, phone: "+998 91 222 33 44", email: "madina@ssa.uz", status: "Active", rating: 92 },
  { id: 3, fullName: "Рахимов Азиз", login: "aziz", role: "employee", department: "Security", salary: 3900000, phone: "+998 93 333 44 55", email: "aziz@ssa.uz", status: "Blocked", rating: 71 },
  { id: 4, fullName: "Саидова Нилуфар", login: "nilu", role: "employee", department: "Service", salary: 4100000, phone: "+998 94 444 55 66", email: "nilu@ssa.uz", status: "Active", rating: 79 }
];

export const tasks = [
  { id: 1, department: "IT", employee: "Алиев Тимур", task: "Разработать модуль авторизации", status: "В работе", period: "Неделя", deadline: "15.04.2026" },
  { id: 2, department: "HR", employee: "Каримова Мадина", task: "Подготовить отчет по кадрам", status: "Новая", period: "Месяц", deadline: "20.04.2026" },
  { id: 3, department: "Service", employee: "Саидова Нилуфар", task: "Обновить список заявок", status: "На проверке", period: "День", deadline: "18.04.2026" }
];

export const projects = [
  { projectName: "SSA Web Dashboard", department: "IT", status: "В работе", comment: "Перевод Desktop версии в сайт" },
  { projectName: "HR Analytics", department: "HR", status: "Новый", comment: "Аналитика сотрудников и рейтинги" },
  { projectName: "Access Migration", department: "IT", status: "Новый", comment: "Подготовка базы для веб-версии" }
];

export const finance = [
  { id: 1, department: "IT", amount: "12 000 000", type: "Расход", description: "Оборудование", date: "12.04.2026" },
  { id: 2, department: "HR", amount: "5 500 000", type: "Расход", description: "Обучение сотрудников", date: "14.04.2026" }
];

export const goals = [
  { id: 1, department: "IT", goal: "Запустить веб-версию SSA", progress: "70%", deadline: "30.04.2026", status: "В работе" },
  { id: 2, department: "HR", goal: "Снизить ошибки учета", progress: "85%", deadline: "25.04.2026", status: "В работе" }
];

export const vacations = [
  { name: "Алиев Тимур", department: "IT", start: "10.08.2026", end: "20.08.2026", days: 10, status: "На рассмотрении" },
  { name: "Саидова Нилуфар", department: "Service", start: "01.07.2026", end: "08.07.2026", days: 8, status: "Одобрено" }
];

export const reports = [
  { department: "IT", status: "Хорошо", comment: "Задачи выполняются по плану, проект SSA Web находится в разработке." },
  { department: "HR", status: "Активно", comment: "Ведется работа с сотрудниками и кадровой аналитикой." }
];
