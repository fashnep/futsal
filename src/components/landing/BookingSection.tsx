import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Users, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const timeSlots = [
  { time: "06:00 - 07:00", available: true },
  { time: "07:00 - 08:00", available: true },
  { time: "08:00 - 09:00", available: false },
  { time: "09:00 - 10:00", available: true },
  { time: "10:00 - 11:00", available: true },
  { time: "11:00 - 12:00", available: false },
  { time: "12:00 - 13:00", available: true },
  { time: "13:00 - 14:00", available: true },
  { time: "14:00 - 15:00", available: false },
  { time: "15:00 - 16:00", available: true },
  { time: "16:00 - 17:00", available: false },
  { time: "17:00 - 18:00", available: false },
  { time: "18:00 - 19:00", available: true },
  { time: "19:00 - 20:00", available: true },
  { time: "20:00 - 21:00", available: true },
  { time: "21:00 - 22:00", available: true },
];

const courts = [
  { id: 1, name: "Court A - Premium", price: 1500 },
  { id: 2, name: "Court B - Standard", price: 1200 },
  { id: 3, name: "Court C - Indoor", price: 1800 },
];

export const BookingSection = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedCourt, setSelectedCourt] = useState(courts[0]);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  const getDates = () => {
    const dates = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      dates.push(date);
    }
    return dates;
  };

  return (
    <section id="booking" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Book Your <span className="text-gradient">Session</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Select your preferred date, court, and time slot. Booking takes less than a minute.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Date Selection */}
          <div className="mb-8">
            <h3 className="flex items-center gap-2 text-lg font-semibold mb-4">
              <Calendar className="w-5 h-5 text-primary" />
              Select Date
            </h3>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {getDates().map((date, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedDate(date)}
                  className={cn(
                    "flex-shrink-0 px-4 py-3 rounded-xl border-2 transition-all",
                    selectedDate.toDateString() === date.toDateString()
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card hover:border-primary/50"
                  )}
                >
                  <div className="text-sm font-medium">{formatDate(date)}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Court Selection */}
          <div className="mb-8">
            <h3 className="flex items-center gap-2 text-lg font-semibold mb-4">
              <Users className="w-5 h-5 text-primary" />
              Select Court
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
              {courts.map((court) => (
                <button
                  key={court.id}
                  onClick={() => setSelectedCourt(court)}
                  className={cn(
                    "p-4 rounded-xl border-2 transition-all text-left",
                    selectedCourt.id === court.id
                      ? "border-primary bg-primary/5"
                      : "border-border bg-card hover:border-primary/50"
                  )}
                >
                  <div className="font-semibold">{court.name}</div>
                  <div className="text-accent font-display font-bold text-lg">
                    रू {court.price.toLocaleString()}/hr
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Time Slots */}
          <div className="mb-8">
            <h3 className="flex items-center gap-2 text-lg font-semibold mb-4">
              <Clock className="w-5 h-5 text-primary" />
              Select Time Slot
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {timeSlots.map((slot) => (
                <button
                  key={slot.time}
                  onClick={() => slot.available && setSelectedSlot(slot.time)}
                  disabled={!slot.available}
                  className={cn(
                    "p-3 rounded-lg border-2 text-sm font-medium transition-all",
                    !slot.available && "opacity-50 cursor-not-allowed bg-muted border-border",
                    slot.available && selectedSlot === slot.time
                      ? "border-primary bg-primary text-primary-foreground"
                      : slot.available && "border-border bg-card hover:border-primary/50"
                  )}
                >
                  {slot.time}
                  {!slot.available && <span className="block text-xs text-destructive">Booked</span>}
                </button>
              ))}
            </div>
          </div>

          {/* Booking Summary */}
          {selectedSlot && (
            <div className="p-6 rounded-2xl bg-gradient-to-r from-secondary to-secondary/50 border border-border">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h4 className="font-semibold text-lg mb-1">Booking Summary</h4>
                  <p className="text-muted-foreground">
                    {selectedCourt.name} • {formatDate(selectedDate)} • {selectedSlot}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Total</div>
                    <div className="text-2xl font-display font-bold text-gradient">
                      रू {selectedCourt.price.toLocaleString()}
                    </div>
                  </div>
                  <Button variant="hero" size="lg">
                    Confirm Booking
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
