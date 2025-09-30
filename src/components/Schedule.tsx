import { Clock } from "lucide-react";

const Schedule = () => {
  const schedule = [
    { day: "Monday", classes: [
      { time: "06:00 AM", name: "Yoga Flow", instructor: "Sarah J." },
      { time: "09:00 AM", name: "HIIT Training", instructor: "Mike T." },
      { time: "12:00 PM", name: "Strength Training", instructor: "Alex R." },
      { time: "06:00 PM", name: "CrossFit", instructor: "Chris M." },
    ]},
    { day: "Tuesday", classes: [
      { time: "06:00 AM", name: "Boxing", instructor: "Tom K." },
      { time: "09:00 AM", name: "Group Cardio", instructor: "Lisa P." },
      { time: "12:00 PM", name: "Yoga Flow", instructor: "Sarah J." },
      { time: "06:00 PM", name: "HIIT Training", instructor: "Mike T." },
    ]},
    { day: "Wednesday", classes: [
      { time: "06:00 AM", name: "Strength Training", instructor: "Alex R." },
      { time: "09:00 AM", name: "CrossFit", instructor: "Chris M." },
      { time: "12:00 PM", name: "Boxing", instructor: "Tom K." },
      { time: "06:00 PM", name: "Group Cardio", instructor: "Lisa P." },
    ]},
    { day: "Thursday", classes: [
      { time: "06:00 AM", name: "HIIT Training", instructor: "Mike T." },
      { time: "09:00 AM", name: "Yoga Flow", instructor: "Sarah J." },
      { time: "12:00 PM", name: "CrossFit", instructor: "Chris M." },
      { time: "06:00 PM", name: "Strength Training", instructor: "Alex R." },
    ]},
    { day: "Friday", classes: [
      { time: "06:00 AM", name: "Group Cardio", instructor: "Lisa P." },
      { time: "09:00 AM", name: "Boxing", instructor: "Tom K." },
      { time: "12:00 PM", name: "HIIT Training", instructor: "Mike T." },
      { time: "06:00 PM", name: "Yoga Flow", instructor: "Sarah J." },
    ]},
  ];

  return (
    <section id="schedule" className="py-24 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-block mb-4 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full">
            <span className="text-primary font-semibold">Class Schedule</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            Plan Your
            <span className="text-gradient block">Week Ahead</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Browse our weekly schedule and reserve your spot in advance.
          </p>
        </div>

        <div className="max-w-6xl mx-auto overflow-x-auto">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 min-w-max md:min-w-0">
            {schedule.map((day, index) => (
              <div
                key={index}
                className="bg-card rounded-xl p-4 card-shadow animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-xl font-bold mb-4 text-primary text-center">
                  {day.day}
                </h3>
                <div className="space-y-3">
                  {day.classes.map((classItem, i) => (
                    <div
                      key={i}
                      className="bg-background p-3 rounded-lg hover:bg-primary/10 hover:scale-105 transition-all duration-300 cursor-pointer group"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <Clock className="h-4 w-4 text-primary" />
                        <span className="text-sm font-semibold">{classItem.time}</span>
                      </div>
                      <div className="text-sm font-bold group-hover:text-primary transition-colors">
                        {classItem.name}
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {classItem.instructor}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Schedule;
