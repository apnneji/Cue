import type { CalendarProps } from "../types/types";
import { useState } from "react";

  export const Calendar = ({ selectedDate, onDateChange }: CalendarProps) => {
    const [currentDate, setCurrentDate] = useState(selectedDate);
    const [_, setSelDate] = useState(selectedDate);
    const today = new Date().toISOString().split("T")[0];
    const dateDay = new Date().getDate();
    const monthyear = new Date().toISOString().split("T")[0].substring(0, 7);
    
    const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", 
      "November", "December"];

    const getDaysInMonth = (year: number, month: number) => {
      return new Date(year, month + 1, 0).getDate();
    };

    const getFirstDayOfMonth = (year: number, month: number) => {
      return new Date(year, month, 1).getDay();
    };

    const handleDateClick = (date: string) => {
      setSelDate(date);
      console.log(`User selected:, ${date}-${currentDate}`);
      onDateChange(date);
    };

    const prevMonth = () => {
      if (currentDate >= today) {
        const [year, month] = currentDate.split("-").map(Number);
        setCurrentDate(new Date(year, month - 1, 1).toISOString().split("T")[0]);
      }
      else {  
        console.log(`Cannot go to previous month. Current date ${currentDate} is before today ${today}.`);
      }
      //console.log(`prevMonthfn: ${monthyear} --- ${months[month]}-${month}TUWIG-${year} CCdate:${currentDate}`);
    };

    const nextMonth = () => {
      const [year, month] = currentDate.split("-").map(Number);
      setCurrentDate(new Date(year, month + 1, 1).toISOString().split("T")[0]);
    };

    const [year, month] = currentDate.split("-").map(Number);
    const cmonthyear = `${year}-${(month + 1).toString().padStart(2, "0")}`;
    const daysInMonth = getDaysInMonth(year, month);
    const firstDayOfMonth = getFirstDayOfMonth(year, month);
    
    console.log(`Current month: ${months[month]}-${month} CCdate:${currentDate} - adlaw${dateDay}`);

    return (
      <div className="p-4 bg-gray-100 rounded-lg">
        <div className="flex justify-between items-center mb-4">
          <button onClick={prevMonth} className="p-2 border rounded">←</button>
          <h2 className="text-lg font-bold">{months[(month === 12 ? 0 : month)]} {(month === 12 ? year + 1 : year)}</h2>
          <button onClick={nextMonth} className="p-2 border rounded">→</button>
        </div>
        <div className="grid grid-cols-7 gap-2">
          {daysOfWeek.map((day) => (
            <div key={day} className="text-center font-bold text-sm py-2">{day}</div>
          ))}
          {[...Array(firstDayOfMonth).keys()].map((_, i) => (
            <div key={`empty-${i}`} className="text-center text-gray-500 py-2"></div>
          ))}
          {[...Array(daysInMonth).keys()].map((day) => {
            const date = new Date(year, month, day + 2);
            const isSelected = date.toISOString().split("T")[0] === currentDate;
            return (
              <div
                key={day}
                onClick={() => handleDateClick(date.toISOString().split("T")[0])}
                className={`py-2 cursor-pointer ${monthyear === cmonthyear ? 
                    (day < dateDay - 1 ? "text-gray-500" : "hover:bg-blue-300") : 
                    "hover:bg-blue-300"}
                  ${isSelected  ? "bg-blue-500 text-white" : ""} rounded`}
              >
                {day + 1} 
              </div>
            );
          })}
        </div>
      </div>
    );
  };