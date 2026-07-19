import { useEffect, useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AlertCircle, CalendarClock, Clapperboard, Film, Loader2, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { HallerLayout } from "@/components/haller/HallerLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NumberField, Select } from "@/pages/haller/_fields";
import { MovieCombobox } from "@/pages/haller/_movie-combobox";
import { ApprovalGate } from "@/pages/haller/Screens";
import { extractApiErrorMessage, hallerAPI } from "@/services/api";

export default function HallerShows() {
  const queryClient = useQueryClient();
  const [hall, setHall] = useState("");
  const [screen, setScreen] = useState("");
  const [movie, setMovie] = useState("");
  const [movieLabel, setMovieLabel] = useState("");
  const [showDate, setShowDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [ticketPrice, setTicketPrice] = useState(350);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    document.title = "Movie Shows · Haller Dashboard";
  }, []);

  const { data: dashboard } = useQuery({ queryKey: ["haller-dashboard"], queryFn: hallerAPI.dashboard });
  const { data: halls = [] } = useQuery({ queryKey: ["haller-halls"], queryFn: hallerAPI.halls });
  const { data: screens = [] } = useQuery({ queryKey: ["haller-screens"], queryFn: hallerAPI.screens });
  const { data: showtimes = [], isLoading } = useQuery({ queryKey: ["haller-showtimes"], queryFn: hallerAPI.showtimes });

  const isApproved = dashboard?.application_status === "APPROVED";

  const screensForHall = useMemo(
    () => screens.filter((s) => s.hall === Number(hall)),
    [screens, hall],
  );

  const grouped = useMemo(() => {
    const map = new Map<string, typeof showtimes>();
    for (const s of showtimes) {
      const list = map.get(s.show_date) ?? [];
      list.push(s);
      map.set(s.show_date, list);
    }
    return Array.from(map.entries()).sort(([a], [b]) => a.localeCompare(b));
  }, [showtimes]);

  const createMutation = useMutation({
    mutationFn: hallerAPI.createShowtime,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["haller-showtimes"] });
      queryClient.invalidateQueries({ queryKey: ["haller-dashboard"] });
      setMovie("");
      setMovieLabel("");
      setStartTime("");
      setEndTime("");
      toast.success("Show published");
    },
    onError: (err) => setError(extractApiErrorMessage(err)),
  });

  const deleteMutation = useMutation({
    mutationFn: hallerAPI.deleteShowtime,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["haller-showtimes"] });
      queryClient.invalidateQueries({ queryKey: ["haller-dashboard"] });
      toast.success("Show removed");
    },
    onError: (err) => toast.error(extractApiErrorMessage(err)),
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!hall || !screen || !movie || !showDate || !startTime || !endTime) {
      setError("Select hall, screen, movie, date and show times.");
      return;
    }
    createMutation.mutate({
      hall: Number(hall),
      screen: Number(screen),
      movie: Number(movie),
      show_date: showDate,
      start_time: startTime,
      end_time: endTime,
      ticket_price: String(ticketPrice),
      available_seats: screens.find((s) => s.id === Number(screen))?.capacity ?? 0,
      is_active: true,
    });
  };

  if (!isApproved) {
    return (
      <HallerLayout title="Movie Shows" subtitle="Schedule the latest movies">
        <ApprovalGate />
      </HallerLayout>
    );
  }

  return (
    <HallerLayout title="Movie Shows" subtitle="Schedule the latest movies across your screens">
      <div className="grid gap-6 xl:grid-cols-[minmax(0,440px)_1fr]">
        <section className="rounded-xl border bg-card p-5">
          <h2 className="mb-4 flex items-center gap-2 font-serif text-xl font-bold">
            <Clapperboard className="h-5 w-5" /> Publish show
          </h2>
          {error && (
            <div className="mb-4 flex gap-2 rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {error}
            </div>
          )}
          <form onSubmit={submit} className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <Select
                label="Hall"
                value={hall}
                onChange={(v) => { setHall(v); setScreen(""); }}
                options={halls.map((h) => ({ value: h.id, label: h.name }))}
              />
              <Select
                label="Screen"
                value={screen}
                onChange={setScreen}
                options={screensForHall.map((s) => ({ value: s.id, label: `${s.name} (${s.screen_type})` }))}
              />
            </div>
            <MovieCombobox
              selectedLabel={movieLabel}
              onSelect={(m) => { setMovie(String(m.id)); setMovieLabel(m.name); }}
            />
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="space-y-1.5">
                <Label>Show date</Label>
                <Input type="date" value={showDate} onChange={(e) => setShowDate(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Start</Label>
                <Input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>End</Label>
                <Input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} />
              </div>
            </div>
            <NumberField label="Ticket price (Rs.)" value={ticketPrice} min={0} onChange={setTicketPrice} />
            <Button type="submit" disabled={createMutation.isPending} className="w-full">
              {createMutation.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <CalendarClock className="mr-2 h-4 w-4" />}
              Publish show
            </Button>
          </form>
        </section>

        <section>
          {isLoading ? (
            <div className="flex items-center justify-center py-24"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
          ) : grouped.length === 0 ? (
            <div className="rounded-xl border border-dashed bg-card p-10 text-center text-muted-foreground">
              <Clapperboard className="mx-auto mb-3 h-8 w-8" />
              <p className="font-medium">No shows scheduled</p>
            </div>
          ) : (
            <div className="space-y-6">
              {grouped.map(([date, list]) => (
                <div key={date}>
                  <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                    <CalendarClock className="h-4 w-4" /> {date}
                  </h3>
                  <div className="space-y-2">
                    {list.map((show) => (
                      <div key={show.id} className="flex flex-wrap items-center gap-3 rounded-lg border bg-card p-3 text-sm">
                        <Film className="h-4 w-4 text-primary" />
                        <span className="font-medium">{show.movie_name}</span>
                        <span className="text-muted-foreground">{show.hall_name} / {show.screen_name}</span>
                        <Badge variant="secondary">{show.start_time.slice(0, 5)}–{show.end_time.slice(0, 5)}</Badge>
                        <Badge variant="outline">Rs. {show.ticket_price}</Badge>
                        <Badge variant="outline">{show.available_seats} seats</Badge>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="ml-auto h-7 w-7 text-destructive hover:text-destructive"
                          onClick={() => { if (confirm("Remove this show?")) deleteMutation.mutate(show.id); }}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </HallerLayout>
  );
}
