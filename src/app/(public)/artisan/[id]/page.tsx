"use client";

import { useMemo } from "react";
import { useParams } from "next/navigation";
import ArtisanProfileNavbar from "./components/ArtisanProfileNavbar";
import ArtisanProfileBreadcrumb from "./components/ArtisanProfileBreadcrumb";
import ArtisanIdentityCard from "./components/ArtisanIdentityCard";
import ArtisanAboutSection from "./components/ArtisanAboutSection";
import ArtisanPortfolioSection from "./components/ArtisanPortfolioSection";
import ArtisanProfileSkeleton from "./components/ArtisanProfileSkeleton";
import ArtisanProfileEmptyState from "./components/ArtisanProfileEmptyState";
import BookingSidebar from "./components/BookingSidebar";
import ReviewsPanel from "./components/ReviewsPanel";
import { useArtisanProfile } from "./hooks/useArtisanProfile";
import type { PublicArtisan } from "@/types/public-services";

function parseArtisanId(value: string | string[] | undefined) {
  const raw = Array.isArray(value) ? value[0] : value;
  const parsed = raw ? Number.parseInt(raw, 10) : Number.NaN;
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

function getTags(artisan: PublicArtisan | null) {
  const source = artisan?.tags?.length
    ? artisan.tags
    : artisan?.specialty?.trim()
      ? [artisan.specialty.trim()]
      : [];

  return source.filter((tag, index) => tag && source.indexOf(tag) === index).slice(0, 6);
}

function getPortfolioImages(artisan: PublicArtisan | null) {
  const seeded = [artisan?.cover_image || "", ...(artisan?.portfolio_images || [])];
  return seeded.filter((src, index) => src && seeded.indexOf(src) === index).slice(0, 8);
}

export default function ProtectedArtisanProfilePage() {
  const params = useParams();
  const artisanId = parseArtisanId(params?.id);

  const {
    artisan,
    pricing,
    reviews,
    myReview,
    loading,
    error,
    bookingMode,
    setBookingMode,
    selectedDate,
    selectedSlot,
    address,
    reservationNotes,
    quoteDescription,
    quoteBudget,
    quoteFiles,
    setSelectedDate,
    setSelectedSlot,
    setAddress,
    setReservationNotes,
    setQuoteDescription,
    setQuoteBudget,
    setQuoteFiles,
    effectiveBasePrice,
    bookingBusy,
    bookingMessage,
    submitBooking,
    reviewBusy,
    reviewMessage,
    submitReview,
  } = useArtisanProfile(artisanId);

  const tags = useMemo(() => getTags(artisan), [artisan]);
  const portfolioImages = useMemo(() => getPortfolioImages(artisan), [artisan]);

  return (
    <div className="min-h-screen bg-[#f4f6fb]">
      <ArtisanProfileNavbar />

      <main className="mx-auto w-full max-w-330 px-4 py-6 lg:px-8">
        <ArtisanProfileBreadcrumb name={artisan?.name} />

        {loading ? (
          <ArtisanProfileSkeleton />
        ) : error || !artisan ? (
          <ArtisanProfileEmptyState error={error} />
        ) : (
          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
            <div className="space-y-4">
              <ArtisanIdentityCard artisan={artisan} tags={tags} />
              <ArtisanAboutSection artisan={artisan} />
              <ArtisanPortfolioSection images={portfolioImages} />

              <ReviewsPanel
                reviews={reviews}
                myReview={myReview}
                fallbackAverage={artisan.rating || 0}
                fallbackCount={artisan.reviews || 0}
                reviewBusy={reviewBusy}
                reviewMessage={reviewMessage}
                onSubmitReview={(rating, comment) => submitReview(rating, comment)}
              />
            </div>

            <BookingSidebar
              price={effectiveBasePrice}
              bookingMode={bookingMode}
              selectedDate={selectedDate}
              selectedSlot={selectedSlot}
              address={address}
              reservationNotes={reservationNotes}
              quoteDescription={quoteDescription}
              quoteBudget={quoteBudget}
              quoteFiles={quoteFiles}
              onModeChange={setBookingMode}
              onDateChange={setSelectedDate}
              onSlotChange={setSelectedSlot}
              onAddressChange={setAddress}
              onReservationNotesChange={setReservationNotes}
              onQuoteDescriptionChange={setQuoteDescription}
              onQuoteBudgetChange={setQuoteBudget}
              onQuoteFilesChange={setQuoteFiles}
              onSubmit={() => {
                void submitBooking();
              }}
              busy={bookingBusy}
              message={
                bookingMessage ||
                (pricing.length > 0 ? `${pricing.length} options tarifaires disponibles` : null)
              }
            />
          </div>
        )}
      </main>

      <footer className="mt-10 border-t border-[#e3e8f2] bg-white py-5 text-center text-xs text-[#7d8da8]">
        © 2026 Siana Pro. Tous droits reserves.
      </footer>
    </div>
  );
}
