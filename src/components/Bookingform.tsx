import { useState } from "react";

  export const BookingForm = ({ selectedDate, onSubmit }: { selectedDate: string; onSubmit: (booking: { name: string; 
  idNumber: string; time: string }) => void }) => {
    const [name, setName] = useState("");
    const [idNumber, setIdNumber] = useState("");
    const [time, setTime] = useState("08:00");
    
    const SelDate = selectedDate.substring(5, 7) + "-" + selectedDate.substring(8, 10) + "-" + selectedDate.substring(0, 4); 
                    //eu: selectedDate.substring(8, 10) + "-" + selectedDate.substring(5, 7) + "-" + selectedDate.substring(0, 4));
    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      onSubmit({ name, idNumber, time });
      setName("");
      setIdNumber("");
      setTime("08:00");
    };

    // const timeOptions = Array.from({ length: 11 }, (_, i) => {
    //   const hour = 8 + i;
    //   return `${hour < 10 ? "0" + hour : hour}:00`;
    // });

    const bookedSlots = ["10:30", "09:00"];
    const SlotsinHour = 6; 
    const timeOptions = Array.from({ length: 41 }, (_, i) => {
      const hour = 8 + Math.floor(i / SlotsinHour);
      const minutes = (i % SlotsinHour) * (60 / SlotsinHour);

      const h = hour.toString().padStart(2, "0");
      const m = minutes.toString().padStart(2, "0");
      
      return `${h}:${m}`;
    }).filter(time => {
      const isNotLunch = time < "12:00" || time >= "13:00"; //breaktime
      const isNotBooked = !bookedSlots.includes(time); //booked slots
      return isNotLunch && isNotBooked;
  });

    return (
      <div className="p-4 bg-white rounded-lg shadow-md">
        <h2 className="text-xl font-bold mb-4">Book a Slot</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1">Selected Date</label>
            <input
              type="text"
              value={SelDate}
              readOnly
              className="w-full p-2 border rounded"
            />
          </div>
          
          <div>
            <label className="block mb-1">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full p-2 border rounded"
            />
          </div>
          <div>
            <label className="block mb-1">ID Number</label>
            <input
              type="text"
              value={idNumber}
              onChange={(e) => setIdNumber(e.target.value)}
              required
              className="w-full p-2 border rounded"
            />
          </div>
          <div>
            <label className="block mb-1">Time</label>
            <select
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full p-2 border rounded"
            >
              {timeOptions.map((option) => (
                <option key={option} value={option}>
                {option}
                </option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Book
          </button>
        </form>
      </div>
    );
  };