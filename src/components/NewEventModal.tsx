import { useFormik } from "formik";
import { useState } from "react";
import Input from "./ui/Input";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Select from "./ui/Select";
import { Event } from "../types/event";

interface NewEventModalProps {
  handleClose: () => void;
  handleEventSubmit: (values: Event) => Promise<void>;
}

interface EventFormData {
  title: string;
  description?: string;
  start: {
    dateTime: string;
  };
  end: {
    dateTime: string;
  };
  location?: string;
  type?: string;
}

const NewEventModal = (props: NewEventModalProps) => {
  const { handleClose, handleEventSubmit } = props;

  // Format today's date as YYYY-MM-DD for input[type="date"]
  const today = new Date().toISOString().split("T")[0];
  // Set current time rounded to nearest hour for default time
  const now = new Date();
  const currentHour = now.getHours().toString().padStart(2, "0");
  const nextHour = (now.getHours() + 1).toString().padStart(2, "0");

  const [startDate, setStartDate] = useState(new Date());
  const [allDay, setAllDay] = useState(false);
  const [repeatOption, setRepeatOption] = useState("Does not repeat");
  const [startTime, setStartTime] = useState(`${currentHour}:00`);
  const [endTime, setEndTime] = useState(`${nextHour}:00`);

  const repeatOptions = [
    { value: "does_not_repeat", label: "Does not repeat", disabled: false },
    { value: "daily", label: "Daily", disabled: false },
    { value: "weekly", label: `Weekly on ${startDate.toLocaleDateString("en-US", { weekday: "long" })}`, disabled: false },
    { value: "monthly", label: `Monthly on the ${startDate.getDate()}th`, disabled: false },
    {
      value: "annually",
      label: `Annually on ${startDate.toLocaleDateString("en-US", { month: "long", day: "numeric" })}`,
      disabled: false
    },
    { value: "weekday", label: "Every weekday (Monday to Friday)", disabled: false },
    { value: "custom", label: "Custom...", disabled: false }
  ];

  const formik = useFormik({
    initialValues: {
      title: "",
      description: "",
      startDate: today,
      endDate: today,
      repeatOption: "does_not_repeat"
    },
    validate: (values) => {
      const errors: { [key: string]: string } = {};

      if (!values.startDate) {
        errors.startDate = "Start date is required";
      }

      if (!values.endDate) {
        errors.endDate = "End date is required";
      }

      if (values.startDate && values.endDate) {
        const startDateTime = new Date(values.startDate).getTime();
        const endDateTime = new Date(values.endDate).getTime();
        if (endDateTime < startDateTime) {
          errors.endDate = "End date must be after or equal to start date";
        } else if (endDateTime === startDateTime && !allDay) {
          // Check time for same-day events
          const [startHours, startMinutes] = startTime.split(":").map(Number);
          const [endHours, endMinutes] = endTime.split(":").map(Number);
          const startTotalMinutes = startHours * 60 + startMinutes;
          const endTotalMinutes = endHours * 60 + endMinutes;

          if (endTotalMinutes < startTotalMinutes) {
            errors.endDate = "End time must be after start time for the same day";
          }
        }
      }

      return errors;
    },
    onSubmit: (values) => {
      let start, end;

      if (allDay) {
        // For all-day events, set time to start of day and end of day
        start = new Date(values.startDate);
        start.setHours(0, 0, 0, 0);
        end = new Date(values.endDate);
        end.setHours(23, 59, 59, 999);
      } else {
        // For time-specific events across multiple days
        const [startHours, startMinutes] = startTime.split(":").map(Number);
        const [endHours, endMinutes] = endTime.split(":").map(Number);

        // Set start date with start time
        start = new Date(values.startDate);
        start.setHours(startHours || 0, startMinutes || 0, 0);

        // Set end date with end time
        end = new Date(values.endDate);
        end.setHours(endHours || 0, endMinutes || 0, 0);

        // If end time is earlier than start time on the last day,
        // assume it means the next day
        if (start.getTime() === end.getTime() && endHours < startHours) {
          end.setDate(end.getDate() + 1);
        }
      }

      const newEvent = {
        title: values.title,
        description: values.description,
        start: { dateTime: start.toISOString() },
        end: { dateTime: end.toISOString() }
      };
      handleEventSubmit(newEvent);
      handleClose();
    }
  });

  return (
    <div className="relative z-10" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div className="fixed inset-0 bg-gray-500/75 transition-opacity" aria-hidden="true"></div>
      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex min-h-full items-end items-center justify-center p-4 text-center sm:p-0">
          <form
            onSubmit={formik.handleSubmit}
            className="relative transform overflow-hidden rounded-lg bg-white py-10 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg"
          >
            <h2 className="mt-2 text-center text-2xl">Add Event</h2>
            <div className="bg-white px-4 pb-4 pt-5 sm:p-6 sm:pb-4">
              <div className="mb-3">
                <Input
                  label="Title"
                  type="text"
                  name="title"
                  formik={formik}
                  onChange={formik.handleChange}
                  value={formik.values.title}
                  placeholder="Add title"
                />
              </div>
              <div className="mb-3">
                <label>Date and Time</label>
                <div className="mb-3">
                  <Input
                    label="Start Date"
                    name="startDate"
                    type="date"
                    formik={formik}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.startDate}
                    error={formik.errors.startDate}
                  />

                  <Input
                    label="End Date"
                    name="endDate"
                    type="date"
                    formik={formik}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.endDate}
                    error={formik.errors.endDate}
                  />
                  {!allDay && (
                    <div className="mt-3 flex items-center gap-4">
                      <Input
                        label="Start Time"
                        name="startTime"
                        type="time"
                        value={startTime}
                        onChange={(e) => setStartTime(e.target.value)}
                      />
                      <Input label="End Time" name="endTime" type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} />
                    </div>
                  )}
                </div>
                <div className="mt-2">
                  <input type="checkbox" checked={allDay} onChange={() => setAllDay(!allDay)} />
                  <label className="ml-2">All day</label>
                </div>
                <div className="mt-2">
                  <label>Repeat</label>
                  <div className="mt-2">
                    <Select
                      label="Repeat"
                      name="repeatOption"
                      formik={formik}
                      value={formik.values.repeatOption}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={formik.errors.repeatOption}
                      options={repeatOptions}
                    />
                  </div>
                </div>
              </div>
              <div className="mb-3">
                <Input
                  label="Add description"
                  type="text"
                  name="description"
                  formik={formik}
                  onChange={formik.handleChange}
                  value={formik.values.description}
                  placeholder="Add description"
                />
              </div>
            </div>
            <div className="gap-2 bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
              <button
                type="submit"
                className="w-full rounded-lg bg-gradient-to-r from-[#094d88] to-[#10ac8b] px-4 py-2 text-white transition-all duration-300 hover:from-[#10ac8b] hover:to-[#0a7d64]"
              >
                Save
              </button>
              <button
                onClick={handleClose}
                type="button"
                className="w-full rounded-lg bg-gradient-to-r from-[#094d88] to-[#858887] px-4 py-2 text-white transition-all duration-300 hover:from-[#747575] hover:to-[#606463]"
              >
                Close
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default NewEventModal;
