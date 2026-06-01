import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, Globe, Mail, Phone, MapPin, CheckCircle2 } from "lucide-react";

// Standard WhatsApp Icon using inline path
const WhatsAppIcon = ({ size = 18 }: { size?: number }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    style={{ width: size, height: size }}
    className="text-green-500"
  >
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.864.002-2.637-1.023-5.115-2.887-6.979C16.578 1.897 14.1 1.87 11.83 1.87 6.394 1.87 1.97 6.29 1.966 11.734c-.001 1.738.46 3.433 1.334 4.931l-.986 3.6 3.69-.968.043.024zM17.65 14.93c-.312-.156-1.843-.91-2.126-1.01-.283-.102-.49-.156-.696.156-.207.311-.8.1.006-.91-.128-.8-.283-.873-.594-1.03-.311-.156-.63-.356-.63-.7.01-.341.173-.55.336-.74.164-.19.336-.312.44-.45.105-.138.163-.26.243-.416.082-.156.04-.311-.02-.45-.06-.138-.49-1.185-.672-1.62-.178-.426-.358-.363-.49-.37l-.42-.01c-.138 0-.363.05-.55.26-.188.207-.72.7-.72 1.7s.73 1.98.83 2.12c.1.138 1.44 2.2 3.49 3.08.49.21.87.336 1.17.43.49.156.94.135 1.29.083.39-.06 1.84-.75 2.1-1.43.26-.69.26-1.28.18-1.41-.08-.12-.28-.2-.59-.356z"/>
  </svg>
);

export default function BookCall() {
  const today = new Date();
  const [step, setStep] = useState<number>(1);
  const [currentMonth, setCurrentMonth] = useState<number>(today.getMonth());
  const [currentYear, setCurrentYear] = useState<number>(today.getFullYear());
  const [selectedDay, setSelectedDay] = useState<number>(today.getDate());
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>("");
  const [activeHoverSlot, setActiveHoverSlot] = useState<string>("");
  const [timezone, setTimezone] = useState<string>("GMT+05:00 Asia/Karachi (GMT+5)");

  // Form Fields
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Shopify Store Management",
    message: "",
    agree: true
  });

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [bookingError, setBookingError] = useState<string | null>(null);

  // Simple Month Data for May/June 2026
  const months = [
    "January", "February", "March", "April", "May", "June", 
    "July", "August", "September", "October", "November", "December"
  ];

  // Dynamic Month and Date Logic
  const getDaysCount = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getStartOffset = (year: number, month: number) => {
    return new Date(year, month, 1).getDay();
  };

  const daysInMonth = getDaysCount(currentYear, currentMonth);
  const startOffset = getStartOffset(currentYear, currentMonth);
  const totalSlots = daysInMonth + startOffset;

  const isPrevDisabled = currentYear === today.getFullYear() && currentMonth === today.getMonth();
  
  // Allow scheduling up to 6 months in advance
  const limitDate = new Date(today.getFullYear(), today.getMonth() + 6, 1);
  const isNextDisabled = currentYear > limitDate.getFullYear() || (currentYear === limitDate.getFullYear() && currentMonth >= limitDate.getMonth());

  const adjustSelectedDayForMonth = (newYear: number, newMonth: number, targetDay: number) => {
    const totalDays = new Date(newYear, newMonth + 1, 0).getDate();
    const todayDateObj = new Date();
    const todayYear = todayDateObj.getFullYear();
    const todayMonth = todayDateObj.getMonth();
    const todayDay = todayDateObj.getDate();

    let nextDay = targetDay;
    if (nextDay > totalDays) {
      nextDay = totalDays;
    }
    if (newYear === todayYear && newMonth === todayMonth && nextDay < todayDay) {
      nextDay = todayDay;
    }
    setSelectedDay(nextDay);
  };

  const handleNextMonth = () => {
    if (isNextDisabled) return;
    let nextMonth = currentMonth + 1;
    let nextYear = currentYear;
    if (nextMonth > 11) {
      nextMonth = 0;
      nextYear += 1;
    }
    setCurrentMonth(nextMonth);
    setCurrentYear(nextYear);
    adjustSelectedDayForMonth(nextYear, nextMonth, selectedDay);
  };

  const handlePrevMonth = () => {
    if (isPrevDisabled) return;
    let prevMonth = currentMonth - 1;
    let prevYear = currentYear;
    if (prevMonth < 0) {
      prevMonth = 11;
      prevYear -= 1;
    }
    setCurrentMonth(prevMonth);
    setCurrentYear(prevYear);
    adjustSelectedDayForMonth(prevYear, prevMonth, selectedDay);
  };

  const selectDayHandler = (day: number) => {
    setSelectedDay(day);
    setStep(2);
  };

  const handleTimeSlotClick = (slot: string) => {
    setSelectedTimeSlot(slot);
  };

  const handleConfirmTimeSlot = () => {
    if (selectedTimeSlot) {
      setStep(3);
    }
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBookingError(null);
    if (!formData.name || !formData.email) {
      alert("Please fill in Name and Email.");
      return;
    }
    
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/book", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          service: formData.service,
          message: formData.message,
          dateString: `${months[currentMonth]} ${selectedDay}, ${currentYear}`,
          timeSlot: selectedTimeSlot,
          timezone: timezone
        })
      });

      const resData = await response.json().catch(() => null);
      
      if (response.ok && resData && resData.success) {
        setStep(4);
      } else {
        const errorMsg = resData?.error || "Something went wrong. Please try WhatsApp or email us directly.";
        setBookingError(errorMsg);
      }
    } catch (err) {
      console.error("[Booking Submission Error]", err);
      setBookingError("Something went wrong. Please try WhatsApp or email us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const timeSlots = [
    "09:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "01:00 PM",
    "02:00 PM",
    "03:00 PM",
    "04:00 PM",
    "05:00 PM",
    "06:00 PM",
    "07:00 PM",
    "08:00 PM",
    "09:00 PM"
  ];

  return (
    <div className="relative min-h-[90vh] bg-[#111111] text-white py-12 px-4 md:px-8 font-sans select-none">
      <div className="max-w-6xl mx-auto mb-10 text-center">
        <h1 className="font-display text-lg md:text-2xl font-bold uppercase tracking-[0.15em] text-white leading-snug">
          LET'S CONNECT: START YOUR JOURNEY WITH US!
        </h1>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* LEFT BRANDING PANEL */}
        <div className="lg:col-span-5 bg-[#171717]/85 border border-white/5 p-8 md:p-10 rounded-2xl flex flex-col justify-between h-auto shadow-xl relative overflow-hidden">
          
          {/* Subtle decoration inside the branding card */}
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-blue-600/10 rounded-full blur-2xl"></div>

          <div>
            <h2 className="font-display text-xl md:text-2xl font-bold uppercase text-white tracking-wide leading-tight mb-4 text-left animate-fade-in">
              EMPOWER YOUR <br />
              BRAND’S JOURNEY
            </h2>
            <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-blue-700 rounded-sm mb-6"></div>
            
            <p className="text-white/60 text-[14.5px] leading-relaxed mb-10 text-left font-light max-w-sm">
              Yusr is a full-service agency helping brands Launch, Grow, and Optimize on marketplaces like Amazon, Walmart, eBay, and TikTok Shop.
            </p>
          </div>

          <div className="space-y-6 pt-6 border-t border-white/5">
            <div className="flex items-center space-x-4 text-left group">
              <div className="w-10 h-10 rounded-full bg-neutral-900 border border-white/5 flex items-center justify-center group-hover:border-green-500/20 transition-all">
                <WhatsAppIcon size={18} />
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] uppercase tracking-wider text-white/40">WhatsApp / Call</span>
                <a href="tel:+923176860503" className="text-white text-sm font-semibold group-hover:text-blue-400 transition-colors">
                  +92 (317) 686-0503
                </a>
              </div>
            </div>

            <div className="flex items-center space-x-4 text-left group">
              <div className="w-10 h-10 rounded-full bg-neutral-900 border border-white/5 flex items-center justify-center group-hover:border-blue-500/20 transition-all">
                <Mail size={16} className="text-blue-500" />
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] uppercase tracking-wider text-white/40">Direct Email</span>
                <a href="mailto:info.yusr@gmail.com" className="text-white text-sm font-semibold group-hover:text-blue-400 transition-colors">
                  info.yusr@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-center space-x-4 text-left group">
              <div className="w-10 h-10 rounded-full bg-neutral-900 border border-white/5 flex items-center justify-center">
                <MapPin size={16} className="text-blue-500" />
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] uppercase tracking-wider text-white/40">Our Office</span>
                <span className="text-white/85 text-xs font-semibold leading-relaxed">
                  MOH Chandawala Nai Eid Gah Road Jhang Sadar
                </span>
              </div>
            </div>
          </div>
        </div>


        {/* RIGHT CALENDLY SCHEDULING INTERFACE */}
        <div className="lg:col-span-7 bg-white text-black p-6 md:p-8 rounded-2xl shadow-2xl flex flex-col justify-between min-h-[580px]">
          
          {/* STEP 1: CALENDAR VIEW */}
          {step === 1 && (
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-xl md:text-2xl font-black text-slate-900 text-left mb-6 tracking-tight">
                  Book a Discovery Call Now - Yusr
                </h3>

                {/* Event Tags */}
                <div className="flex flex-wrap gap-4 text-xs sm:text-sm font-semibold text-slate-600 mb-8 pb-5 border-b border-slate-100">
                  <div className="flex items-center space-x-2 bg-slate-50 border border-slate-100 px-3.5 py-2 rounded-full">
                    <Clock size={15} className="text-slate-500" />
                    <span className="text-slate-800 font-bold">15 min</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-slate-50 border border-slate-100 px-3.5 py-2 rounded-full">
                    <Calendar size={15} className="text-slate-500" />
                    <span className="text-slate-800 font-bold">{months[currentMonth]} {selectedDay || 27}, {currentYear}</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-slate-50 border border-slate-100 px-3.5 py-2 rounded-full">
                    <Globe size={15} className="text-slate-500" />
                    <span className="text-slate-800 font-bold">Asia/Karachi (GMT+5)</span>
                  </div>
                </div>

                {/* Live Calendar Control */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-6 pb-2 border-b border-slate-100">
                    <button 
                      onClick={handlePrevMonth} 
                      disabled={isPrevDisabled}
                      className={`p-3 rounded-full border transition-all ${
                        isPrevDisabled 
                          ? "text-slate-200 border-slate-100 cursor-not-allowed bg-slate-50 opacity-30" 
                          : "text-slate-700 border-slate-200 hover:bg-slate-50 cursor-pointer hover:border-slate-400"
                      }`}
                      title={isPrevDisabled ? "Previous months are disabled" : "Previous Month"}
                    >
                      <span className="font-bold text-lg leading-none">&larr;</span>
                    </button>
                    <span className="text-lg sm:text-xl font-extrabold text-slate-800 uppercase tracking-widest font-display">
                      {months[currentMonth]} {currentYear}
                    </span>
                    <button 
                      onClick={handleNextMonth} 
                      disabled={isNextDisabled}
                      className={`p-3 rounded-full border transition-all ${
                        isNextDisabled 
                          ? "text-slate-200 border-slate-100 cursor-not-allowed bg-slate-50 opacity-30" 
                          : "text-slate-700 border-slate-200 hover:bg-slate-50 cursor-pointer hover:border-slate-400"
                      }`}
                      title={isNextDisabled ? "Next months are disabled" : "Next Month"}
                    >
                      <span className="font-bold text-lg leading-none">&rarr;</span>
                    </button>
                  </div>

                  {/* Calendar Grid Header */}
                  <div className="grid grid-cols-7 gap-3 text-center text-xs sm:text-sm font-black text-slate-500 uppercase tracking-widest mb-4">
                    <div>Sun</div>
                    <div>Mon</div>
                    <div>Tue</div>
                    <div>Wed</div>
                    <div>Thu</div>
                    <div>Fri</div>
                    <div>Sat</div>
                  </div>

                  <div className="grid grid-cols-7 gap-y-3 gap-x-1.5">
                    {/* Render blank positions offset */}
                    {Array.from({ length: startOffset }).map((_, i) => (
                      <div key={`empty-${i}`} className="p-3"></div>
                    ))}

                    {/* Render Actual Month Days */}
                    {Array.from({ length: daysInMonth }).map((_, i) => {
                      const dayNumber = i + 1;
                      const isSelected = selectedDay === dayNumber;
                      
                      const todayDateObj = new Date();
                      const compareToday = new Date(todayDateObj.getFullYear(), todayDateObj.getMonth(), todayDateObj.getDate());
                      const checkDate = new Date(currentYear, currentMonth, dayNumber);
                      
                      const isAvailable = checkDate.getTime() >= compareToday.getTime();

                      return (
                        <button
                          key={`day-${dayNumber}`}
                          onClick={() => isAvailable && selectDayHandler(dayNumber)}
                          disabled={!isAvailable}
                          className={`
                            relative w-11 h-11 sm:w-12 sm:h-12 mx-auto rounded-full text-base sm:text-lg font-black transition-all flex flex-col items-center justify-center
                            ${isSelected ? "bg-blue-600 text-white shadow-xl shadow-blue-500/30 scale-105" : ""}
                            ${isAvailable && !isSelected ? "text-blue-600 bg-blue-50/50 hover:bg-blue-100/80 cursor-pointer hover:scale-105" : ""}
                            ${!isAvailable ? "text-slate-400 bg-slate-100/40 cursor-not-allowed font-medium opacity-60" : ""}
                          `}
                        >
                          <span>{dayNumber}</span>
                          {/* Available Bullet Indicator */}
                          {isAvailable && !isSelected && (
                            <span className="absolute bottom-1.5 w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Timezone Selector Dropdown */}
              <div className="mt-6 pt-4 border-t border-slate-100 text-slate-600 flex flex-col space-y-2 text-left text-sm font-bold">
                <span className="text-slate-400 uppercase tracking-wider text-xs">Time zone</span>
                <div className="flex items-center space-x-2 text-slate-800 font-bold bg-slate-50 px-4 py-3 rounded-xl border border-slate-150 relative cursor-pointer hover:bg-slate-100 transition-all">
                  <Globe size={16} className="text-slate-500" />
                  <select 
                    value={timezone} 
                    onChange={(e) => setTimezone(e.target.value)} 
                    className="bg-transparent border-none outline-none w-full text-slate-800 font-bold cursor-pointer text-sm"
                  >
                    <option value="GMT+05:00 Asia/Karachi (GMT+5)">GMT+05:00 Asia/Karachi (GMT+5)</option>
                    <option value="GMT+00:00 UTC (GMT+0)">GMT+00:00 UTC (GMT+0)</option>
                    <option value="GMT-05:00 New York (EST)">GMT-05:00 America/New York (EST)</option>
                    <option value="GMT+01:00 London (GMT+1)">GMT+01:00 London/Europe (BST)</option>
                  </select>
                </div>
              </div>
            </div>
          )}


          {/* STEP 2: CHOOSE TIME SLOT */}
          {step === 2 && (() => {
            const rightNow = new Date();
            const filteredTimeSlots = timeSlots.filter(slot => {
              const [time, modifier] = slot.split(" ");
              let [hoursStr, minutesStr] = time.split(":");
              let hours = parseInt(hoursStr, 10);
              const minutes = parseInt(minutesStr, 10);
              
              if (modifier === "PM" && hours < 12) {
                hours += 12;
              }
              if (modifier === "AM" && hours === 12) {
                hours = 0;
              }
              
              const slotTime = new Date(currentYear, currentMonth, selectedDay);
              slotTime.setHours(hours, minutes, 0, 0);
              
              return slotTime.getTime() > rightNow.getTime();
            });

            return (
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-4 mb-6">
                    <button 
                      onClick={() => setStep(1)} 
                      className="w-12 h-12 border border-slate-200 rounded-full flex items-center justify-center text-slate-600 hover:bg-slate-50 hover:text-black transition-all font-black text-xl hover:border-slate-400"
                      title="Back to Calendar"
                    >
                      &larr;
                    </button>
                    <div className="text-left">
                      <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 leading-tight">
                        {months[currentMonth]} {selectedDay}, {currentYear}
                      </h3>
                      <span className="text-xs sm:text-sm font-semibold text-slate-400">{timezone}</span>
                    </div>
                  </div>

                  <div className="text-left mb-6 pb-4 border-b border-slate-100">
                    <h4 className="text-xl sm:text-2xl font-black text-slate-900 uppercase tracking-tight">Choose Time Slot</h4>
                    <div className="flex justify-between items-center mt-1">
                      <span className="text-xs sm:text-sm text-slate-500 font-bold">Duration : 15 Mins</span>
                      <span className="text-[10px] text-blue-500 font-extrabold uppercase tracking-wider animate-pulse flex items-center gap-1">
                        Scroll down for more times &darr;
                      </span>
                    </div>
                  </div>

                  {/* Interactive Time Slot list wrapper */}
                  <div className="max-h-[320px] overflow-y-auto space-y-2.5 pr-2 scrollbar-thin">
                    {filteredTimeSlots.length === 0 ? (
                      <div className="text-center py-10 px-4 bg-amber-50/50 rounded-2xl border border-amber-100/60">
                        <p className="text-sm font-bold text-amber-600 mb-1">No Available Slots Left Today</p>
                        <p className="text-xs text-slate-500 font-medium leading-relaxed">
                          All available slots for today have already passed. Please reach out to us at <span className="text-blue-600 font-bold">info.yusr@gmail.com</span> or WhatsApp to arrange a callback.
                        </p>
                      </div>
                    ) : (
                      filteredTimeSlots.map((slot) => {
                        const isSelected = selectedTimeSlot === slot;
                        return (
                          <div 
                            key={slot} 
                            className="flex items-center space-x-3 transition-all"
                            onMouseEnter={() => setActiveHoverSlot(slot)}
                            onMouseLeave={() => setActiveHoverSlot("")}
                          >
                            <button
                              onClick={() => handleTimeSlotClick(slot)}
                              className={`
                                flex-1 py-2 sm:py-2.5 px-4 border-2 rounded-xl text-center text-xs sm:text-sm font-bold transition-all tracking-wide font-sans
                                ${isSelected 
                                  ? "bg-slate-500 border-slate-500 text-white" 
                                  : "border-blue-500 text-blue-600 hover:border-blue-600 hover:bg-blue-50/70"
                                }
                              `}
                            >
                              {slot}
                            </button>

                            {/* Slide-out Calendly Dynamic "Select" Button */}
                            {(isSelected || activeHoverSlot === slot) && (
                              <button
                                onClick={handleConfirmTimeSlot}
                                className="bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 transition-all font-display animate-fade-in uppercase tracking-wider whitespace-nowrap"
                              >
                                Select
                              </button>
                            )}
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs sm:text-sm text-slate-400 font-medium">
                  <span>Select a slot and confirm to continue.</span>
                  <span className="font-bold text-slate-600">Step 2 of 3</span>
                </div>
              </div>
            );
          })()}


          {/* STEP 3: CONTACT INFORMATION FORM */}
          {step === 3 && (
            <form onSubmit={handleFormSubmit} className="flex-1 flex flex-col justify-between text-left">
              <div>
                <div className="flex items-center space-x-3 mb-5">
                  <button 
                    type="button"
                    onClick={() => setStep(2)} 
                    className="w-10 h-10 border border-slate-200 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-50 hover:text-black transition-all"
                  >
                    &larr;
                  </button>
                  <h3 className="text-md font-bold text-slate-800">
                    Book a Discovery Call Now - Yusr
                  </h3>
                </div>

                {/* Mini schedule recap */}
                <div className="space-y-2.5 text-xs font-medium text-slate-500 mb-6 pb-5 border-b border-slate-100">
                  <div className="flex items-center space-x-2">
                    <Clock size={13} className="text-slate-400" />
                    <span className="font-bold text-slate-800">15 min</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar size={13} className="text-slate-400" />
                    <span className="font-bold text-slate-800">
                      {selectedTimeSlot} - {selectedTimeSlot.replace(":00", ":15")}, {months[currentMonth]} {selectedDay}, {currentYear}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Globe size={13} className="text-slate-400" />
                    <span className="font-bold text-slate-800">{timezone}</span>
                  </div>
                </div>

                {/* Form fields */}
                <h4 className="text-sm font-black uppercase text-slate-800 tracking-wider mb-4 border-l-2 border-blue-500 pl-2">
                  Enter Details
                </h4>

                <div className="space-y-4 text-slate-700">
                  <div>
                    <label className="block text-xs font-bold text-blue-600 uppercase tracking-tight mb-1">
                      Name *
                    </label>
                    <input
                      required
                      type="text"
                      name="name"
                      placeholder="Provide your full name ..."
                      value={formData.name}
                      onChange={handleFormChange}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white outline-none rounded-xl px-4 py-3 text-xs font-medium text-slate-800 transition-all font-display"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-blue-600 uppercase tracking-tight mb-1">
                      Email *
                    </label>
                    <div className="relative">
                      <input
                        required
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleFormChange}
                        className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white outline-none rounded-xl pl-4 pr-10 py-3 text-xs font-medium text-slate-800 transition-all font-display"
                      />
                      <Mail size={14} className="absolute right-4 top-3.5 text-slate-400" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-blue-600 uppercase tracking-tight mb-1">
                        Phone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="Phone no."
                        value={formData.phone}
                        onChange={handleFormChange}
                        className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white outline-none rounded-xl px-4 py-3 text-xs font-medium text-slate-800 transition-all font-display"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-blue-600 uppercase tracking-tight mb-1">
                        Services *
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleFormChange}
                        className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white outline-none rounded-xl px-3 py-3 text-xs font-medium text-slate-800 transition-all cursor-pointer font-display"
                      >
                        <option value="Shopify Store Management">Shopify Store Management</option>
                        <option value="Digital Marketing Solutions">Digital Marketing Solutions</option>
                        <option value="Ebay Store Management">Ebay Store Management</option>
                        <option value="Ebay PPC Management">Ebay PPC Management</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-blue-600 uppercase tracking-tight mb-1">
                      Let us know if there's anything you'd like us to focus on during the call.
                    </label>
                    <textarea
                      name="message"
                      rows={2}
                      placeholder="Message"
                      value={formData.message}
                      onChange={handleFormChange}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white outline-none rounded-xl px-4 py-3 text-xs font-medium text-slate-800 transition-all font-display resize-none"
                    ></textarea>
                  </div>

                  <div className="flex items-start space-x-3 pt-1">
                    <input
                      type="checkbox"
                      id="agree"
                      name="agree"
                      checked={formData.agree}
                      onChange={handleFormChange}
                      className="mt-0.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5"
                    />
                    <label htmlFor="agree" className="text-[10.5px] text-slate-500 tracking-tight leading-normal font-sans">
                      By checking this box, you agree to receive text messages from Yusr related to appointments/billing, etc at the phone no. provided above. You may reply STOP to opt-out at any time. For assistance reply HELP. Messages and data rates may apply. Message frequency may vary. Learn more on our <span className="underline text-blue-600 cursor-pointer">privacy policy</span> Page.
                    </label>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 flex flex-col space-y-3">
                {bookingError && (
                  <p className="text-red-600 text-xs font-bold bg-red-50 border border-red-100 p-3 rounded-xl text-left">
                    {bookingError}
                  </p>
                )}
                <div className="flex justify-between items-center text-xs text-slate-400">
                  <div className="space-x-4">
                    <span className="underline cursor-pointer hover:text-blue-500">Privacy Policy</span>
                    <span>|</span>
                    <span className="underline cursor-pointer hover:text-blue-500">Terms of Service</span>
                  </div>
                  <span className="font-bold text-slate-600">Step 3 of 3</span>
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-4 rounded-xl shadow-xl shadow-blue-500/20 text-center uppercase tracking-widest text-xs font-display transition-all ${
                    isSubmitting ? "opacity-50 cursor-not-allowed" : "hover:scale-[1.01] cursor-pointer"
                  }`}
                >
                  {isSubmitting ? "Scheduling..." : "Schedule Meeting"}
                </button>
              </div>
            </form>
          )}


          {/* STEP 4: SUCCESS/CONFIRMATION SCREEN */}
          {step === 4 && (
            <div className="flex-1 flex flex-col items-center justify-center py-8 text-center animate-fade-in">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mb-6 border border-blue-200">
                <CheckCircle2 size={36} />
              </div>

              <h3 className="text-xl md:text-2xl font-black text-slate-900 uppercase tracking-tight mb-2">
                Discovery Call Scheduled!
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed font-semibold max-w-sm mb-8">
                Your booking is secured. A calendar invitation and confirmation receipt has been dispatched to <span className="text-blue-600 font-bold">{formData.email}</span>.
              </p>

              {/* Booking Summary Card */}
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 w-full max-w-sm text-left mb-8 space-y-3.5">
                <div className="flex justify-between border-b border-slate-200/60 pb-2.5">
                  <span className="text-[10px] uppercase font-bold text-slate-400">Scheduled For</span>
                  <span className="text-xs font-black text-slate-800">{formData.name}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200/60 pb-2.5">
                  <span className="text-[10px] uppercase font-bold text-slate-400">Appointment Type</span>
                  <span className="text-xs font-bold text-blue-600 border border-blue-100 bg-blue-50/50 px-2.5 py-0.5 rounded-full mb-0.5">15 Min Discovery</span>
                </div>
                <div className="flex justify-between border-b border-slate-200/60 pb-2.5">
                  <span className="text-[10px] uppercase font-bold text-slate-400">Core Marketplace Focus</span>
                  <span className="text-xs font-black text-slate-700">{formData.service}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[10px] uppercase font-bold text-slate-400">Selected Date-Time</span>
                  <span className="text-xs font-black text-slate-800 text-right">
                    {selectedTimeSlot} - {selectedTimeSlot.replace(":00", ":15")}, {months[currentMonth]} {selectedDay}, {currentYear}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 w-full max-w-sm">
                <Link
                  to="/"
                  className="flex-1 bg-slate-900 hover:bg-black text-white font-black py-3.5 rounded-xl uppercase tracking-wider text-xs transition-colors"
                >
                  Back to Home
                </Link>
                <button
                  onClick={() => {
                    setStep(1);
                    setSelectedTimeSlot("");
                    setFormData({
                      name: "",
                      email: "",
                      phone: "",
                      service: "Shopify Store Management",
                      message: "",
                      agree: true
                    });
                  }}
                  className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 font-black py-3.5 rounded-xl uppercase tracking-wider text-xs transition-colors"
                >
                  Book Another Call
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
