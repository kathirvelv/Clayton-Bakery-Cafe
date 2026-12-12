import { useState } from 'react';
import {
  Cake,
  Calendar,
  CheckCircle2,
  ImagePlus,
  Mail,
  Phone,
  Sparkles,
  Trash2,
  User,
  Users,
} from 'lucide-react';
import { BUSINESS_INFO, CAKE_BUILDER_OPTIONS } from '../data/siteContent';

const TODAY_ISO = new Date().toISOString().split('T')[0];

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  email: '',
  eventDate: '',
  eventType: 'Wedding',
  guestTier: CAKE_BUILDER_OPTIONS.tierOptions[1],
  flavors: ['Classic Vanilla Bean'],
  customFlavorNote: '',
  frostingStyle: CAKE_BUILDER_OPTIONS.frostingStyles[0],
  designDescription: '',
  budgetRange: CAKE_BUILDER_OPTIONS.budgetRanges[1],
};

export default function CustomCakePage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [photos, setPhotos] = useState([]);
  const [errors, setErrors] = useState({});
  const [submittedRef, setSubmittedRef] = useState(null);

  const todayISO = TODAY_ISO;

  const handleFieldChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const toggleFlavor = (flavor) => {
    setForm((prev) => {
      const exists = prev.flavors.includes(flavor);
      const nextFlavors = exists
        ? prev.flavors.filter((f) => f !== flavor)
        : [...prev.flavors, flavor];
      return { ...prev, flavors: nextFlavors };
    });
    if (errors.flavors) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.flavors;
        return next;
      });
    }
  };

  const handlePhotoUpload = (event) => {
    const selectedFiles = Array.from(event.target.files || []);
    if (!selectedFiles.length) return;

    const validImageFiles = selectedFiles.filter((file) =>
      file.type.startsWith('image/')
    );

    const mapped = validImageFiles.slice(0, 5 - photos.length).map((file) => ({
      id: `${file.name}-${file.size}-${Date.now()}`,
      name: file.name,
      sizeLabel: `${Math.max(1, Math.round(file.size / 1024))} KB`,
      previewUrl: URL.createObjectURL(file),
    }));

    setPhotos((prev) => [...prev, ...mapped]);
    event.target.value = '';
  };

  const removePhoto = (id) => {
    setPhotos((prev) => {
      const target = prev.find((p) => p.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((p) => p.id !== id);
    });
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Please enter your full name.';
    if (!form.phone.trim()) nextErrors.phone = 'Please provide a phone number.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.eventDate) nextErrors.eventDate = 'Please select your event date.';
    if (form.flavors.length === 0) {
      nextErrors.flavors = 'Select at least one preferred cake flavor.';
    }
    if (!form.designDescription.trim()) {
      nextErrors.designDescription =
        'Tell us a bit about your vision, colors, or theme.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const referenceCode = `CBC-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(referenceCode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetBuilder = () => {
    photos.forEach((p) => URL.revokeObjectURL(p.previewUrl));
    setPhotos([]);
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmittedRef(null);
  };

  if (submittedRef) {
    return (
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-22">
        <div className="rounded-3xl bg-white border border-[#E8DFD3] shadow-sm p-7 sm:p-10 text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A66E24]">
              Inquiry Received · Ref #{submittedRef}
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#2A1A10]">
              Thank You, {form.fullName}!
            </h1>
            <p className="text-sm sm:text-base text-[#5C4433] max-w-xl mx-auto leading-relaxed">
              Our cake decorators at {BUSINESS_INFO.name} have your {form.eventType.toLowerCase()}{' '}
              cake details for{' '}
              <span className="font-semibold text-[#2A1A10]">{form.eventDate}</span>. We will
              reach out shortly at{' '}
              <span className="font-semibold text-[#2A1A10]">{form.phone}</span> or{' '}
              <span className="font-semibold text-[#2A1A10]">{form.email}</span> to confirm
              availability and finalize your tasting or design quote.
            </p>
          </div>

          <div className="rounded-2xl bg-[#FAF5EC] border border-[#E8DFD3] p-5 text-left text-sm space-y-2.5">
            <div className="flex justify-between gap-4 border-b border-[#E8DFD3] pb-2">
              <span className="text-[#6E5442]">Event Type &amp; Date</span>
              <span className="font-semibold text-[#2A1A10] text-right">
                {form.eventType} · {form.eventDate}
              </span>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#E8DFD3] pb-2">
              <span className="text-[#6E5442]">Size / Guests</span>
              <span className="font-semibold text-[#2A1A10] text-right">{form.guestTier}</span>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#E8DFD3] pb-2">
              <span className="text-[#6E5442]">Flavors</span>
              <span className="font-semibold text-[#2A1A10] text-right">
                {form.flavors.join(', ')}
              </span>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#E8DFD3] pb-2">
              <span className="text-[#6E5442]">Frosting Style</span>
              <span className="font-semibold text-[#2A1A10] text-right">
                {form.frostingStyle}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#6E5442]">Budget &amp; Photos</span>
              <span className="font-semibold text-[#2A1A10] text-right">
                {form.budgetRange} · {photos.length} photo(s) attached
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={resetBuilder}
              className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#3B2314] hover:bg-[#2A1A10] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Submit Another Cake Inquiry
            </button>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-[#E8DFD3] hover:bg-[#F5EFE6] text-[#2A1A10] text-sm font-semibold transition-colors"
            >
              <Phone className="w-4 h-4 text-[#C68B3C]" aria-hidden="true" />
              <span>Call {BUSINESS_INFO.phone}</span>
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div>
      {/* Page Intro Banner */}
      <section className="bg-gradient-to-b from-[#FAF5EC] to-[#FDFBF7] border-b border-[#E8DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5EFE6] border border-[#E3B469]/50 text-[#8C5A2B] text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#C68B3C]" aria-hidden="true" />
                <span>Bespoke Celebration &amp; Wedding Cakes</span>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#2A1A10] leading-tight">
                Custom Cake Order Inquiry Builder
              </h1>
              <p className="text-base sm:text-lg text-[#5C4433] leading-relaxed max-w-2xl">
                From multi-tier weddings to milestone birthdays, anniversaries, and corporate
                gatherings in Clayton, NC—share your event date, preferred flavors, frosting style,
                and inspiration photos below for a personalized consultation.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden shadow-lg ring-1 ring-[#3B2314]/10 bg-[#F5EFE6]">
                <img
                  src="/images/custom-cake-showcase.jpg"
                  alt="Three-tier ivory Swiss meringue buttercream custom wedding and celebration cake"
                  className="w-full aspect-[16/10] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Builder Form + Live Summary */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Main 4-Step Form */}
          <div className="lg:col-span-8 space-y-8">
            {/* Step 1: Contact Information */}
            <div className="rounded-3xl bg-white border border-[#E8DFD3] shadow-xs p-6 sm:p-8 space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-[#F5EFE6]">
                <span className="w-9 h-9 rounded-full bg-[#3B2314] text-[#E3B469] text-sm font-bold flex items-center justify-center shrink-0">
                  1
                </span>
                <div>
                  <h2 className="font-serif text-2xl font-bold text-[#2A1A10]">
                    Contact Information
                  </h2>
                  <p className="text-xs text-[#6E5442]">
                    How our bakery team should reach you about availability and pricing.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-semibold text-[#2A1A10] mb-1.5"
                  >
                    Full Name <span className="text-[#A66E24]">*</span>
                  </label>
                  <div className="relative">
                    <User
                      className="w-4 h-4 text-[#8C5A2B] absolute left-3.5 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                    <input
                      id="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => handleFieldChange('fullName', e.target.value)}
                      placeholder="e.g. Sarah Johnson"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#D8CBB8] bg-[#FDFBF7] text-sm text-[#2A1A10] focus:outline-none focus:ring-2 focus:ring-[#C68B3C]"
                    />
                  </div>
                  {errors.fullName && (
                    <p className="text-xs text-red-600 mt-1.5">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-semibold text-[#2A1A10] mb-1.5"
                  >
                    Phone Number <span className="text-[#A66E24]">*</span>
                  </label>
                  <div className="relative">
                    <Phone
                      className="w-4 h-4 text-[#8C5A2B] absolute left-3.5 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                    <input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      placeholder="(919) 555-0199"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#D8CBB8] bg-[#FDFBF7] text-sm text-[#2A1A10] focus:outline-none focus:ring-2 focus:ring-[#C68B3C]"
                    />
                  </div>
                  {errors.phone && (
                    <p className="text-xs text-red-600 mt-1.5">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-[#2A1A10] mb-1.5"
                  >
                    Email Address <span className="text-[#A66E24]">*</span>
                  </label>
                  <div className="relative">
                    <Mail
                      className="w-4 h-4 text-[#8C5A2B] absolute left-3.5 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      placeholder="you@example.com"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#D8CBB8] bg-[#FDFBF7] text-sm text-[#2A1A10] focus:outline-none focus:ring-2 focus:ring-[#C68B3C]"
                    />
                  </div>
                  {errors.email && (
                    <p className="text-xs text-red-600 mt-1.5">{errors.email}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Step 2: Event Details */}
            <div className="rounded-3xl bg-white border border-[#E8DFD3] shadow-xs p-6 sm:p-8 space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-[#F5EFE6]">
                <span className="w-9 h-9 rounded-full bg-[#3B2314] text-[#E3B469] text-sm font-bold flex items-center justify-center shrink-0">
                  2
                </span>
                <div>
                  <h2 className="font-serif text-2xl font-bold text-[#2A1A10]">
                    Event Details
                  </h2>
                  <p className="text-xs text-[#6E5442]">
                    Let us know when and what we are celebrating together.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="eventDate"
                    className="block text-sm font-semibold text-[#2A1A10] mb-1.5"
                  >
                    Event Date <span className="text-[#A66E24]">*</span>
                  </label>
                  <div className="relative">
                    <Calendar
                      className="w-4 h-4 text-[#8C5A2B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="eventDate"
                      type="date"
                      min={todayISO}
                      value={form.eventDate}
                      onChange={(e) => handleFieldChange('eventDate', e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#D8CBB8] bg-[#FDFBF7] text-sm text-[#2A1A10] focus:outline-none focus:ring-2 focus:ring-[#C68B3C]"
                    />
                  </div>
                  {errors.eventDate && (
                    <p className="text-xs text-red-600 mt-1.5">{errors.eventDate}</p>
                  )}
                </div>

                <div>
                  <span className="block text-sm font-semibold text-[#2A1A10] mb-1.5">
                    Event Type
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {CAKE_BUILDER_OPTIONS.eventTypes.map((type) => {
                      const active = form.eventType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => handleFieldChange('eventType', type)}
                          className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                            active
                              ? 'bg-[#3B2314] text-[#FDFBF7] border-[#3B2314]'
                              : 'bg-[#FDFBF7] text-[#3B2314] border-[#D8CBB8] hover:bg-[#F5EFE6]'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3: Cake Specifications */}
            <div className="rounded-3xl bg-white border border-[#E8DFD3] shadow-xs p-6 sm:p-8 space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-[#F5EFE6]">
                <span className="w-9 h-9 rounded-full bg-[#3B2314] text-[#E3B469] text-sm font-bold flex items-center justify-center shrink-0">
                  3
                </span>
                <div>
                  <h2 className="font-serif text-2xl font-bold text-[#2A1A10]">
                    Cake Specifications
                  </h2>
                  <p className="text-xs text-[#6E5442]">
                    Choose your estimated serving size, flavor pairings, and icing finish.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="guestTier"
                    className="block text-sm font-semibold text-[#2A1A10] mb-1.5"
                  >
                    Estimated Guest Count / Tier Size Needed
                  </label>
                  <div className="relative">
                    <Users
                      className="w-4 h-4 text-[#8C5A2B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <select
                      id="guestTier"
                      value={form.guestTier}
                      onChange={(e) => handleFieldChange('guestTier', e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#D8CBB8] bg-[#FDFBF7] text-sm text-[#2A1A10] focus:outline-none focus:ring-2 focus:ring-[#C68B3C]"
                    >
                      {CAKE_BUILDER_OPTIONS.tierOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="frostingStyle"
                    className="block text-sm font-semibold text-[#2A1A10] mb-1.5"
                  >
                    Frosting / Icing Style
                  </label>
                  <select
                    id="frostingStyle"
                    value={form.frostingStyle}
                    onChange={(e) => handleFieldChange('frostingStyle', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#D8CBB8] bg-[#FDFBF7] text-sm text-[#2A1A10] focus:outline-none focus:ring-2 focus:ring-[#C68B3C]"
                  >
                    {CAKE_BUILDER_OPTIONS.frostingStyles.map((style) => (
                      <option key={style} value={style}>
                        {style}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <span className="block text-sm font-semibold text-[#2A1A10] mb-2">
                  Preferred Flavors <span className="text-[#A66E24]">*</span>{' '}
                  <span className="font-normal text-xs text-[#6E5442]">
                    (Select one or more for multi-tier cakes)
                  </span>
                </span>
                <div className="flex flex-wrap gap-2">
                  {CAKE_BUILDER_OPTIONS.flavorOptions.map((flavor) => {
                    const selected = form.flavors.includes(flavor);
                    return (
                      <button
                        key={flavor}
                        type="button"
                        onClick={() => toggleFlavor(flavor)}
                        className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                          selected
                            ? 'bg-[#C68B3C] text-white border-[#C68B3C] shadow-xs'
                            : 'bg-[#FDFBF7] text-[#3B2314] border-[#D8CBB8] hover:bg-[#F5EFE6]'
                        }`}
                      >
                        {flavor}
                      </button>
                    );
                  })}
                </div>
                {errors.flavors && (
                  <p className="text-xs text-red-600 mt-1.5">{errors.flavors}</p>
                )}

                <input
                  type="text"
                  value={form.customFlavorNote}
                  onChange={(e) => handleFieldChange('customFlavorNote', e.target.value)}
                  placeholder="Optional: custom fillings (e.g., raspberry jam, salted caramel, cream cheese)"
                  className="w-full mt-3 px-4 py-2.5 rounded-xl border border-[#D8CBB8] bg-[#FDFBF7] text-sm text-[#2A1A10] focus:outline-none focus:ring-2 focus:ring-[#C68B3C]"
                />
              </div>
            </div>

            {/* Step 4: Inspiration & Budget */}
            <div className="rounded-3xl bg-white border border-[#E8DFD3] shadow-xs p-6 sm:p-8 space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-[#F5EFE6]">
                <span className="w-9 h-9 rounded-full bg-[#3B2314] text-[#E3B469] text-sm font-bold flex items-center justify-center shrink-0">
                  4
                </span>
                <div>
                  <h2 className="font-serif text-2xl font-bold text-[#2A1A10]">
                    Inspiration &amp; Budget
                  </h2>
                  <p className="text-xs text-[#6E5442]">
                    Describe your aesthetic, attach inspiration photos, and choose a budget range.
                  </p>
                </div>
              </div>

              <div>
                <label
                  htmlFor="designDescription"
                  className="block text-sm font-semibold text-[#2A1A10] mb-1.5"
                >
                  Design Description <span className="text-[#A66E24]">*</span>
                </label>
                <textarea
                  id="designDescription"
                  rows={4}
                  value={form.designDescription}
                  onChange={(e) => handleFieldChange('designDescription', e.target.value)}
                  placeholder="Share your theme, color palette, floral accents, inscription text, or dietary notes..."
                  className="w-full px-4 py-3 rounded-xl border border-[#D8CBB8] bg-[#FDFBF7] text-sm text-[#2A1A10] focus:outline-none focus:ring-2 focus:ring-[#C68B3C]"
                />
                {errors.designDescription && (
                  <p className="text-xs text-red-600 mt-1.5">{errors.designDescription}</p>
                )}
              </div>

              {/* Inspiration Photo Upload */}
              <div>
                <span className="block text-sm font-semibold text-[#2A1A10] mb-1.5">
                  Reference / Inspiration Photos{' '}
                  <span className="font-normal text-xs text-[#6E5442]">(Up to 5 images)</span>
                </span>
                <label
                  htmlFor="inspiration-upload"
                  className="flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#D8CBB8] hover:border-[#C68B3C] bg-[#FDFBF7] px-5 py-6 text-center cursor-pointer transition-colors"
                >
                  <ImagePlus className="w-7 h-7 text-[#C68B3C]" aria-hidden="true" />
                  <span className="text-sm font-semibold text-[#2A1A10]">
                    Click to upload inspiration photos
                  </span>
                  <span className="text-xs text-[#6E5442]">
                    PNG, JPG, or WEBP · sketches, color swatches, or cake styles you love
                  </span>
                  <input
                    id="inspiration-upload"
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handlePhotoUpload}
                    className="sr-only"
                  />
                </label>

                {photos.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4">
                    {photos.map((photo) => (
                      <div
                        key={photo.id}
                        className="relative rounded-xl border border-[#E8DFD3] bg-[#FAF5EC] overflow-hidden"
                      >
                        <img
                          src={photo.previewUrl}
                          alt={photo.name}
                          className="w-full h-24 object-cover"
                        />
                        <div className="p-2 flex items-center justify-between gap-2">
                          <span className="text-[11px] font-medium text-[#2A1A10] truncate">
                            {photo.name}
                          </span>
                          <button
                            type="button"
                            onClick={() => removePhoto(photo.id)}
                            aria-label={`Remove ${photo.name}`}
                            className="text-[#8C5A2B] hover:text-red-600 shrink-0 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Budget Range */}
              <div>
                <span className="block text-sm font-semibold text-[#2A1A10] mb-2">
                  Budget Range
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {CAKE_BUILDER_OPTIONS.budgetRanges.map((range) => {
                    const active = form.budgetRange === range;
                    return (
                      <button
                        key={range}
                        type="button"
                        onClick={() => handleFieldChange('budgetRange', range)}
                        className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer text-center whitespace-nowrap ${
                          active
                            ? 'bg-[#3B2314] text-[#FDFBF7] border-[#3B2314]'
                            : 'bg-[#FDFBF7] text-[#3B2314] border-[#D8CBB8] hover:bg-[#F5EFE6]'
                        }`}
                      >
                        {range}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Mobile Submit Button */}
            <div className="lg:hidden">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-[#C68B3C] hover:bg-[#A66E24] text-white font-semibold text-base shadow-sm transition-colors cursor-pointer"
              >
                <Cake className="w-5 h-5" aria-hidden="true" />
                <span>Submit Custom Cake Inquiry</span>
              </button>
            </div>
          </div>

          {/* Sticky Live Inquiry Summary Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-32 space-y-5">
            <div className="rounded-3xl bg-[#2A1A10] text-[#FDFBF7] p-6 sm:p-7 shadow-lg space-y-5">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#4B3121]">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#E3B469] font-semibold">
                    Live Specification
                  </p>
                  <h3 className="font-serif text-2xl font-bold mt-0.5">
                    Your Cake Blueprint
                  </h3>
                </div>
                <Cake className="w-6 h-6 text-[#E3B469] shrink-0" aria-hidden="true" />
              </div>

              <dl className="space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#E8DFD3]/70">Event</dt>
                  <dd className="font-semibold text-right">
                    {form.eventType} {form.eventDate ? `· ${form.eventDate}` : ''}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#E8DFD3]/70">Size</dt>
                  <dd className="font-semibold text-right">{form.guestTier}</dd>
                </div>
                <div>
                  <dt className="text-[#E8DFD3]/70 mb-1">Flavors</dt>
                  <dd className="font-semibold text-[#E3B469]">
                    {form.flavors.length ? form.flavors.join(', ') : 'None selected'}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#E8DFD3]/70">Frosting</dt>
                  <dd className="font-semibold text-right">{form.frostingStyle}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#E8DFD3]/70">Budget</dt>
                  <dd className="font-semibold text-right">{form.budgetRange}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#E8DFD3]/70">Inspiration Photos</dt>
                  <dd className="font-semibold text-right">{photos.length} attached</dd>
                </div>
              </dl>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#C68B3C] hover:bg-[#A66E24] text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                <Cake className="w-4 h-4" aria-hidden="true" />
                <span>Submit Custom Cake Inquiry</span>
              </button>

              <p className="text-xs text-[#E8DFD3]/75 text-center leading-relaxed">
                Need an order within 7 days? Call our Clayton bakery directly at{' '}
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="text-[#E3B469] font-semibold underline"
                >
                  {BUSINESS_INFO.phone}
                </a>
                .
              </p>
            </div>
          </aside>
        </form>
      </section>
    </div>
  );
}
