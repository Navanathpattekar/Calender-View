// src/sample-data.ts
import { CalendarEvent } from "./types";

export const sampleEvents: CalendarEvent[] = [
  // 🎉 Major Indian Festivals (2025)
  {
    id: "1",
    title: "Makar Sankranti",
    description: "Harvest festival celebrated across India 🌾",
    startDate: new Date("2025-01-14T00:00:00"),
    endDate: new Date("2025-01-14T23:59:59"),
  },
  {
    id: "2",
    title: "Republic Day",
    description: "Indian Republic Day 🇮🇳",
    startDate: new Date("2025-01-26T00:00:00"),
    endDate: new Date("2025-01-26T23:59:59"),
  },
  {
    id: "3",
    title: "Mahashivratri",
    description: "Night dedicated to Lord Shiva 🕉️",
    startDate: new Date("2025-02-26T00:00:00"),
    endDate: new Date("2025-02-26T23:59:59"),
  },
  {
    id: "4",
    title: "Holi",
    description: "Festival of colors 🌈",
    startDate: new Date("2025-03-14T00:00:00"),
    endDate: new Date("2025-03-14T23:59:59"),
  },
  {
    id: "5",
    title: "Ram Navami",
    description: "Birth of Lord Rama 🙏",
    startDate: new Date("2025-04-06T00:00:00"),
    endDate: new Date("2025-04-06T23:59:59"),
  },
  {
    id: "6",
    title: "Independence Day",
    description: "Indian Independence Day 🇮🇳",
    startDate: new Date("2025-08-15T00:00:00"),
    endDate: new Date("2025-08-15T23:59:59"),
  },
  {
    id: "7",
    title: "Ganesh Chaturthi",
    description: "Celebration of Lord Ganesha 🐘",
    startDate: new Date("2025-08-27T00:00:00"),
    endDate: new Date("2025-08-27T23:59:59"),
  },
  {
    id: "8",
    title: "Dussehra",
    description: "Victory of good over evil 🏹",
    startDate: new Date("2025-10-02T00:00:00"),
    endDate: new Date("2025-10-02T23:59:59"),
  },
  {
    id: "9",
    title: "Diwali",
    description: "Festival of lights ✨",
    startDate: new Date("2025-10-20T00:00:00"),
    endDate: new Date("2025-10-20T23:59:59"),
  },
  {
    id: "10",
    title: "Christmas",
    description: "Merry Christmas 🎄",
    startDate: new Date("2025-12-25T00:00:00"),
    endDate: new Date("2025-12-25T23:59:59"),
  },
];
