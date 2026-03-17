import { useState } from "react";
import { patientService } from "../../services/patientServices";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";

import { CalendarPlus, CheckCircle2, Clock } from "lucide-react";
import { format, startOfDay } from "date-fns";

export function PatientBookAppointment() {
  const [date, setDate] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [token, setToken] = useState(null);
  const [error, setError] = useState(null);

  // 🔥 Static slots (UI only)
  const timeSlots = [
    "09:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "02:00 PM",
    "03:00 PM",
    "04:00 PM",
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!date || !selectedSlot) return;

    setIsSubmitting(true);
    setError(null);

    try {
      const payload = {
        date: format(date, "yyyy-MM-dd"),
        time: selectedSlot,
      };

      const res = await patientService.bookAppointment(payload);

      // ✅ Get token from backend
      const appointment = res.data || res;

      setToken(appointment.tokenNumber);
      setSuccess(true);

    } catch (err) {
      console.error(err);
      setError("Failed to book appointment (slot may be taken)");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setDate(null);
    setSelectedSlot(null);
    setSuccess(false);
    setToken(null);
  };

  const disabledDays = { before: startOfDay(new Date()) };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Book Appointment</h1>
        <p className="text-muted-foreground">
          Schedule a new appointment
        </p>
      </div>

      {/* Success */}
      {success && (
        <Card>
          <CardContent className="pt-6 text-center">
            <CheckCircle2 className="h-12 w-12 text-primary mx-auto" />
            <h3 className="mt-4 text-xl font-semibold">
              Appointment Booked!
            </h3>

            <p className="mt-2 text-muted-foreground">
              {format(date, "PPP")} at {selectedSlot}
            </p>

            <div className="mt-4">
              <p>Token:</p>
              <p className="text-2xl font-bold">{token}</p>
            </div>

            <Button className="mt-6" onClick={handleReset}>
              Book Another
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Error */}
      {error && <p className="text-red-600">{error}</p>}

      {!success && (
        <form onSubmit={handleSubmit}>
          <div className="grid gap-6 lg:grid-cols-2">

            {/* Calendar */}
            <Card>
              <CardHeader>
                <CardTitle>Select Date</CardTitle>
                <CardDescription>Pick a date</CardDescription>
              </CardHeader>

              <CardContent>
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={(d) => {
                    setDate(d);
                    setSelectedSlot(null);
                  }}
                  disabled={disabledDays}
                />
              </CardContent>
            </Card>

            {/* Slots */}
            <Card>
              <CardHeader>
                <CardTitle>Select Time</CardTitle>
                <CardDescription>
                  {date ? "Choose slot" : "Select date first"}
                </CardDescription>
              </CardHeader>

              <CardContent>
                {!date ? (
                  <p>Select date first</p>
                ) : (
                  <div className="grid grid-cols-3 gap-2">
                    {timeSlots.map((slot) => (
                      <Button
                        key={slot}
                        type="button"
                        variant={
                          selectedSlot === slot ? "default" : "outline"
                        }
                        onClick={() => setSelectedSlot(slot)}
                      >
                        {slot}
                      </Button>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Submit */}
          <div className="mt-6">
            <Button
              type="submit"
              disabled={!date || !selectedSlot || isSubmitting}
            >
              {isSubmitting ? "Booking..." : "Confirm Appointment"}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}