import { CalendarBoard } from "@/components/CalendarBoard";

export const metadata = {
  title: "Spelkalender",
  description: "Kommande spelsläpp med datum, plattformar, genre och korta beskrivningar.",
};

export default function CalendarPage() {
  return <CalendarBoard />;
}
