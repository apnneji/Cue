import { useState } from "react";
  import { Calendar } from "./components/Calendar";
  import { BookingForm } from "./components/BookingForm";
  import type { Booking } from "./types/types";

  const App = () => {
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);
    const [bookings, setBookings] = useState<Booking[]>([]);

    const handleSubmit = ({ name, idNumber, time }: { name: string; idNumber: string; time: string }) => {
      const newBooking: Booking = {
        id: Date.now().toString(),
        name,
        idNumber,
        date: selectedDate,
        time,
      };
      setBookings([...bookings, newBooking]);
    };
    const tdate = new Date();
    tdate.setMonth(tdate.getMonth() - 1);
    //setSelectedDate(tdate.toISOString().split("T")[0]);
    console.log(`Current bookings: ${selectedDate} =- ${tdate.toISOString().split("T")[0]} - ${bookings.length} bookings`);
    return (
      <div className="min-h-screen bg-orange-200 flex p-8">
        <div className="w-1/2 pr-8">
          <BookingForm selectedDate={selectedDate} onSubmit={handleSubmit} />
        </div>
        <div className="w-1/2">
          <Calendar selectedDate={tdate.toISOString().split("T")[0]} onDateChange={setSelectedDate} />
        </div>
      </div>
    );
  };

  export default App;