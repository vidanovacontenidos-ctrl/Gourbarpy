"use client";

import { useMemo, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, Clock, Minus, Plus, Send, Users, X } from "lucide-react";
import { humanDate, todayISO } from "@/lib/format";
import { site } from "@/lib/site";
import { openWhatsApp } from "@/lib/whatsapp";
import { useApp } from "./providers/AppProvider";

const occasions = ["Ninguna en especial", "Cumpleaños", "Aniversario", "Reunión familiar", "Cena de trabajo", "Otra"];

/** Genera horarios cada 30 min según el día de la semana. */
function slotsFor(dateISO: string): string[] {
  if (!dateISO) return [];
  const [y, m, d] = dateISO.split("-").map(Number);
  const day = new Date(y, m - 1, d).getDay(); // 0 domingo ... 6 sábado
  const range = (from: number, to: number) => {
    const out: string[] = [];
    for (let t = from; t <= to; t += 30) {
      const h = Math.floor(t / 60) % 24;
      out.push(`${String(h).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`);
    }
    return out;
  };
  if (day === 1) return []; // lunes cerrado
  if (day === 0) return [...range(11 * 60 + 30, 14 * 60 + 30), ...range(19 * 60, 22 * 60)];
  if (day === 5 || day === 6) return range(18 * 60 + 30, 23 * 60 + 30);
  return range(18 * 60 + 30, 22 * 60 + 30);
}

export function ReservationModal() {
  const { reservationOpen, closeReservation } = useApp();
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [people, setPeople] = useState(2);
  const [name, setName] = useState("");
  const [occasion, setOccasion] = useState(occasions[0]);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  const slots = useMemo(() => slotsFor(date), [date]);
  const isMonday = date !== "" && slots.length === 0;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setError("Contanos a nombre de quién reservamos.");
    if (!date) return setError("Elegí una fecha.");
    if (isMonday) return setError("Los lunes estamos cerrados. Elegí otro día 🙏");
    if (!time) return setError("Elegí un horario.");
    setError("");

    const message = [
      `¡Hola ${site.name}! 🧡 Quisiera reservar una mesa:`,
      "",
      `👤 A nombre de: ${name.trim()}`,
      `📅 Fecha: ${humanDate(date)}`,
      `🕖 Hora: ${time}`,
      `👥 Personas: ${people}`,
      occasion !== occasions[0] ? `🎉 Ocasión: ${occasion}` : null,
      notes.trim() ? `📝 Comentarios: ${notes.trim()}` : null,
      "",
      "¿Me confirman disponibilidad? ¡Gracias!",
    ]
      .filter((l): l is string => l !== null)
      .join("\n");

    openWhatsApp(message);
  };

  return (
    <AnimatePresence>
      {reservationOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-charcoal/60 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={closeReservation}
        >
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 60, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="reserva-title"
            className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-[2rem] bg-cream text-charcoal shadow-lift sm:rounded-[2rem]"
          >
            <div className="relative overflow-hidden bg-charcoal px-6 pb-6 pt-7 text-cream">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full border border-terracota/30" />
              <p className="eyebrow text-terracota-light">
                <CalendarDays className="h-4 w-4" aria-hidden /> Reservas
              </p>
              <h2 id="reserva-title" className="mt-3 font-serif text-3xl font-semibold">
                Guardamos tu mesa
              </h2>
              <p className="mt-1 text-sm text-cream/60">
                Completá los datos y te confirmamos por WhatsApp en minutos.
              </p>
              <button
                type="button"
                onClick={closeReservation}
                className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full text-cream/80 hover:bg-cream/10"
                aria-label="Cerrar reserva"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={submit} className="space-y-5 p-6">
              <div>
                <label htmlFor="r-name" className="label">Nombre</label>
                <input id="r-name" className="field" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="¿A nombre de quién?" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="r-date" className="label">Fecha</label>
                  <input
                    id="r-date"
                    type="date"
                    className="field"
                    min={todayISO()}
                    value={date}
                    onChange={(e) => {
                      setDate(e.target.value);
                      setTime("");
                    }}
                  />
                </div>
                <div>
                  <span className="label">Personas</span>
                  <div className="flex h-[46px] items-center justify-between rounded-xl border border-charcoal/15 bg-white px-1">
                    <button type="button" onClick={() => setPeople((p) => Math.max(1, p - 1))} className="grid h-9 w-9 place-items-center rounded-lg hover:bg-cream-100" aria-label="Menos personas">
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="flex items-center gap-1.5 text-sm font-semibold" aria-live="polite">
                      <Users className="h-4 w-4 text-terracota" aria-hidden /> {people}
                    </span>
                    <button type="button" onClick={() => setPeople((p) => Math.min(30, p + 1))} className="grid h-9 w-9 place-items-center rounded-lg hover:bg-cream-100" aria-label="Más personas">
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <span className="label flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" aria-hidden /> Horario
                </span>
                {!date && <p className="text-sm text-charcoal-500">Elegí primero una fecha para ver horarios.</p>}
                {isMonday && <p className="text-sm font-medium text-terracota">Los lunes estamos cerrados. ¡Te esperamos de martes a domingo!</p>}
                {slots.length > 0 && (
                  <div className="grid grid-cols-4 gap-2">
                    {slots.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setTime(s)}
                        aria-pressed={time === s}
                        className={`rounded-lg border py-2 text-sm font-medium transition ${
                          time === s
                            ? "border-terracota bg-terracota text-cream"
                            : "border-charcoal/15 bg-white hover:border-terracota"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label htmlFor="r-occ" className="label">¿Celebrás algo?</label>
                <select id="r-occ" className="field" value={occasion} onChange={(e) => setOccasion(e.target.value)}>
                  {occasions.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="r-notes" className="label">Comentarios (opcional)</label>
                <textarea id="r-notes" rows={2} className="field resize-none" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Silla para bebé, mesa afuera, alergias…" />
              </div>

              {error && (
                <p className="rounded-lg bg-terracota/10 px-3 py-2 text-sm font-medium text-terracota-dark" role="alert">
                  {error}
                </p>
              )}

              <button type="submit" className="btn w-full bg-[#25D366] !py-4 text-white hover:bg-[#1ebe5a]">
                <Send className="h-4 w-4" aria-hidden />
                Enviar reserva por WhatsApp
              </button>
              <p className="text-center text-xs text-charcoal-500">
                Para grupos grandes, consultanos por WhatsApp.
              </p>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
