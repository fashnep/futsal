import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Users, Trophy } from "lucide-react";

const upcomingEvents = [
  {
    id: 1,
    title: "Weekend Warriors Cup",
    date: "Jan 15, 2025",
    time: "2:00 PM",
    location: "Court A & B",
    teams: "8 teams",
    prize: "रू 25,000",
    spotsLeft: 3,
    type: "tournament",
  },
  {
    id: 2,
    title: "Corporate League Season 2",
    date: "Jan 20 - Feb 28",
    time: "Evenings",
    location: "All Courts",
    teams: "12 teams",
    prize: "रू 50,000",
    spotsLeft: 5,
    type: "league",
  },
  {
    id: 3,
    title: "Youth Futsal Championship",
    date: "Feb 5, 2025",
    time: "10:00 AM",
    location: "Court C",
    teams: "16 teams",
    prize: "रू 15,000",
    spotsLeft: 8,
    type: "tournament",
  },
];

export const EventsSection = () => {
  return (
    <section id="events" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Upcoming <span className="text-gradient">Events</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Join exciting tournaments and leagues. Register your team and compete for glory!
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {upcomingEvents.map((event) => (
            <div
              key={event.id}
              className="group p-6 rounded-2xl bg-card border border-border shadow-card hover:shadow-glow hover:-translate-y-1 transition-all"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-hero flex items-center justify-center">
                  <Trophy className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold capitalize">
                  {event.type}
                </span>
              </div>

              <h3 className="text-xl font-display font-bold mb-3 group-hover:text-primary transition-colors">
                {event.title}
              </h3>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>{event.date} • {event.time}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span>{event.location}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="w-4 h-4" />
                  <span>{event.teams} • {event.spotsLeft} spots left</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div>
                  <span className="text-xs text-muted-foreground">Prize Pool</span>
                  <p className="text-lg font-display font-bold text-gradient">{event.prize}</p>
                </div>
                <Button variant="hero" size="sm">
                  Register
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <p className="text-muted-foreground mb-4">
            Want to organize your own tournament?
          </p>
          <Button variant="outline">Contact Us</Button>
        </div>
      </div>
    </section>
  );
};
