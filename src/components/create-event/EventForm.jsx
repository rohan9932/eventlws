import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "react-toastify";
import { CATEGORIES, VENUES } from "../../utils/constants";
import BannerUploadSection from "./BannerUploadSection";
import SpeakersBuilder from "./SpeakersBuilder";
import { uploadEventBanner } from "../../utils/upload";
import { LoadingSpinner } from "../common/LoadingSpinner";

export default function EventForm({ initialValues, onSubmit, isEditing }) {
  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      title: initialValues?.title || "",
      category: initialValues?.category || CATEGORIES[0],
      total_seats: initialValues?.total_seats ?? initialValues?.seats ?? 50,
      price: initialValues?.price ?? 49.0,
      date_time: initialValues?.date_time
        ? initialValues.date_time.substring(0, 16)
        : "2026-11-15T10:00",
      venue: initialValues?.venue || VENUES[0],
      banner_url:
        initialValues?.banner_url ||
        "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&auto=format&fit=crop&q=80",
      description:
        initialValues?.description ||
        "In this comprehensive hands-on workshop, participants will master core principles of high-performance architecture, dissect real-world production incident studies, and build scalable modern systems from the ground up.",
      status: initialValues?.status || "published",
    },
  });

  const bannerUrl = useWatch({ control, name: "banner_url" });
  const status = useWatch({ control, name: "status" });

  const [speakers, setSpeakers] = useState(() => {
    if (initialValues?.speakers && initialValues.speakers.length > 0) {
      return initialValues.speakers;
    }
    return [
      {
        id: 1,
        name: "Sumit Saha",
        role: "Founder of Learn with Sumit",
        bio: "Tech educator and veteran entrepreneur.",
        photo_url: "assets/images/sumit-saha.jpg",
      },
      {
        id: 2,
        name: "Tapash Adhikary",
        role: "Founder of tapaScript",
        bio: "Software engineer, creator of ReactPlay & tapaScript.",
        photo_url: "assets/images/tapash-adhikary.jpg",
      },
    ];
  });

  const handleBannerChange = (url) => {
    setValue("banner_url", url, { shouldValidate: true });
  };

  const handleFileSelect = async (file) => {
    try {
      const result = await uploadEventBanner(file);
      if (result?.url) {
        setValue("banner_url", result.url, {
          shouldValidate: true,
          shouldDirty: true,
        });
        toast.success("Event banner uploaded successfully!");
      }
    } catch {
      const url = URL.createObjectURL(file);
      setValue("banner_url", url, {
        shouldValidate: true,
        shouldDirty: true,
      });
      toast.info("Using local preview for banner image.");
    }
  };

  const handleAddSpeaker = () => {
    setSpeakers((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: "",
        role: "",
        bio: "",
        photo_url: "",
      },
    ]);
  };

  const handleUpdateSpeaker = (index, field, value) => {
    setSpeakers((prev) =>
      prev.map((s, i) => (i === index ? { ...s, [field]: value } : s))
    );
  };

  const handleRemoveSpeaker = (index) => {
    setSpeakers((prev) => prev.filter((_, i) => i !== index));
  };

  const onFormSubmit = (data) => {
    onSubmit({
      ...data,
      total_seats: Number(data.total_seats),
      price: Number(data.price),
      speakers,
    });
  };

  return (
    <form
      id="createEventForm"
      onSubmit={handleSubmit(onFormSubmit)}
      className="bg-[#171825] border border-white/5 rounded-[2.5rem] p-6 sm:p-10 space-y-6 shadow-2xl relative overflow-hidden"
    >
      {/* Glow Accent */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#d4f831]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Title */}
      <div>
        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
          Event Title *
        </label>
        <input
          type="text"
          id="eventTitleInput"
          {...register("title", {
            required: "Event title is required",
            minLength: {
              value: 5,
              message: "Title must be at least 5 characters",
            },
          })}
          placeholder="e.g. Masterclass: System Design & Distributed Services with Go"
          className={`w-full text-xs bg-[#12131e] border rounded-2xl p-4 text-white placeholder-slate-500 focus:outline-none transition ${
            errors.title
              ? "border-rose-500 focus:border-rose-500"
              : "border-white/10 focus:border-[#d4f831]"
          }`}
        />
        {errors.title && (
          <p className="text-rose-400 text-[11px] mt-1 font-semibold">
            {errors.title.message}
          </p>
        )}
      </div>

      {/* Category, Capacity & Price (3 Columns) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
            Category *
          </label>
          <select
            id="eventCategoryInput"
            {...register("category", { required: "Category is required" })}
            className="w-full text-xs bg-[#12131e] border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-[#d4f831] transition"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
            Total Seat Capacity *
          </label>
          <input
            type="number"
            id="eventSeatsInput"
            min="1"
            max="1000"
            {...register("total_seats", {
              required: "Total seats required",
              min: { value: 1, message: "Minimum 1 seat" },
            })}
            className={`w-full text-xs bg-[#12131e] border rounded-2xl p-4 text-white focus:outline-none transition ${
              errors.total_seats
                ? "border-rose-500 focus:border-rose-500"
                : "border-white/10 focus:border-[#d4f831]"
            }`}
          />
          {errors.total_seats && (
            <p className="text-rose-400 text-[11px] mt-1 font-semibold">
              {errors.total_seats.message}
            </p>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300">
              Ticket Price ($ USD) *
            </label>
            <span className="text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-[#d4f831]/10 text-[#d4f831] border border-[#d4f831]/20">
              Pass Fee
            </span>
          </div>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#d4f831] font-black text-sm">
              $
            </span>
            <input
              type="number"
              id="eventPriceInput"
              min="0"
              step="0.01"
              {...register("price", {
                required: "Ticket price required",
                min: { value: 0, message: "Price cannot be negative" },
              })}
              placeholder="49.00"
              className={`w-full text-xs bg-[#12131e] border rounded-2xl p-4 pl-8 text-white font-bold placeholder-slate-500 focus:outline-none transition ${
                errors.price
                  ? "border-rose-500 focus:border-rose-500"
                  : "border-white/10 focus:border-[#d4f831]"
              }`}
            />
          </div>
          <span className="text-[10px] text-slate-500 mt-1 block">
            Set 0 for free attendee passes
          </span>
          {errors.price && (
            <p className="text-rose-400 text-[11px] mt-1 font-semibold">
              {errors.price.message}
            </p>
          )}
        </div>
      </div>

      {/* Date/Time & Venue */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
            Date & Time *
          </label>
          <input
            type="datetime-local"
            id="eventDateTimeInput"
            {...register("date_time", { required: "Date and time required" })}
            className={`w-full text-xs bg-[#12131e] border rounded-2xl p-4 text-white focus:outline-none transition ${
              errors.date_time
                ? "border-rose-500 focus:border-rose-500"
                : "border-white/10 focus:border-[#d4f831]"
            }`}
          />
          {errors.date_time && (
            <p className="text-rose-400 text-[11px] mt-1 font-semibold">
              {errors.date_time.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
            Venue / Location *
          </label>
          <select
            id="eventVenueInput"
            {...register("venue", { required: "Venue required" })}
            className="w-full text-xs bg-[#12131e] border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-[#d4f831] transition"
          >
            {VENUES.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Banner Upload Section */}
      <BannerUploadSection
        bannerUrl={bannerUrl}
        onBannerChange={handleBannerChange}
        onFileSelect={handleFileSelect}
      />

      {/* Keynote Speakers Builder */}
      <SpeakersBuilder
        speakers={speakers}
        onAddSpeaker={handleAddSpeaker}
        onUpdateSpeaker={handleUpdateSpeaker}
        onRemoveSpeaker={handleRemoveSpeaker}
      />

      {/* Description */}
      <div>
        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2">
          Full Agenda & Description *
        </label>
        <textarea
          id="eventDescriptionInput"
          rows="6"
          {...register("description", {
            required: "Agenda & description is required",
            minLength: {
              value: 20,
              message: "Please provide a detailed description (min 20 characters)",
            },
          })}
          placeholder="Detailed workshop syllabus, prerequisites, speaker background, schedule breakdown, and takeaway resources..."
          className={`w-full text-xs bg-[#12131e] border rounded-2xl p-4 text-white placeholder-slate-500 focus:outline-none transition ${
            errors.description
              ? "border-rose-500 focus:border-rose-500"
              : "border-white/10 focus:border-[#d4f831]"
          }`}
        />
        {errors.description && (
          <p className="text-rose-400 text-[11px] mt-1 font-semibold">
            {errors.description.message}
          </p>
        )}
      </div>

      {/* Status: Draft vs Published */}
      <div className="p-5 bg-[#12131e] rounded-2xl border border-white/5 space-y-3">
        <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-300">
          Initial Visibility Status *
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label
            className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition ${
              status === "published"
                ? "bg-white/5 border-[#d4f831]"
                : "bg-white/5 border-white/5 hover:border-white/20"
            }`}
          >
            <input
              type="radio"
              value="published"
              {...register("status")}
              className="w-4 h-4 text-[#d4f831] focus:ring-0"
            />
            <div>
              <span className="block text-xs font-bold text-white">
                Publish Immediately
              </span>
              <span className="text-[10px] text-slate-400">
                Live on homepage, open for ticket booking
              </span>
            </div>
          </label>

          <label
            className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition ${
              status === "draft"
                ? "bg-white/5 border-amber-400"
                : "bg-white/5 border-white/5 hover:border-white/20"
            }`}
          >
            <input
              type="radio"
              value="draft"
              {...register("status")}
              className="w-4 h-4 text-amber-400 focus:ring-0"
            />
            <div>
              <span className="block text-xs font-bold text-white">
                Save as Draft
              </span>
              <span className="text-[10px] text-slate-400">
                Hidden from public until you review and publish
              </span>
            </div>
          </label>
        </div>
      </div>

      {/* Form Buttons */}
      <div className="flex items-center justify-end gap-4 pt-4 border-t border-white/5">
        <Link
          to="/organizer/events"
          className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white transition"
        >
          Cancel
        </Link>
        <button
          type="submit"
          id="publishSubmitBtn"
          disabled={isSubmitting}
          className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-[#d4f831] hover:bg-[#c5ea24] text-[#0e0f17] font-black text-xs uppercase tracking-wider transition shadow-lg shadow-[#d4f831]/20 cursor-pointer disabled:opacity-60"
        >
          {isSubmitting && <LoadingSpinner size="sm" />}
          <span>
            {isSubmitting
              ? "Saving..."
              : isEditing
              ? "Save Changes"
              : "Publish Event"}
          </span>
          {!isSubmitting && (
            <span className="w-5 h-5 rounded-full bg-[#0e0f17] text-[#d4f831] flex items-center justify-center text-[10px]">
              ↗
            </span>
          )}
        </button>
      </div>
    </form>
  );
}
