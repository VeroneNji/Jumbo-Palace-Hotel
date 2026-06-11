import React, { createContext, useContext, useState, ReactNode } from "react";

interface BookingContextType {
  isModalOpen: boolean;
  selectedRoomId: string | undefined;
  openBookingModal: (roomId?: string) => void;
  closeBookingModal: () => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRoomId, setSelectedRoomId] = useState<string | undefined>(undefined);

  const openBookingModal = (roomId?: string) => {
    setSelectedRoomId(roomId);
    setIsModalOpen(true);
  };

  const closeBookingModal = () => {
    setIsModalOpen(false);
    setSelectedRoomId(undefined);
  };

  return (
    <BookingContext.Provider value={{ isModalOpen, selectedRoomId, openBookingModal, closeBookingModal }}>
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = (): BookingContextType => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error("useBooking must be used within a BookingProvider");
  }
  return context;
};
