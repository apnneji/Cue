  export interface Booking {
    id: string;
    name: string;
    idNumber: string;
    date: string;
    time: string;
  }

  export interface CalendarProps {
    selectedDate: string;
    onDateChange: (date: string) => void;
  }