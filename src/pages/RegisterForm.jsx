import { useState } from 'react';

const formFields = [
  { name: 'firstName', label: 'First Name', type: 'text', required: true },
  { name: 'lastName', label: 'Last Name', type: 'text', required: true },
  { name: 'email', label: 'Email', type: 'email', required: true },
  { name: 'phone', label: 'Phone Number', type: 'tel', required: true },
  { name: 'studentId', label: 'Student ID / Company', type: 'text', required: true },
  { name: 'event', label: 'Which event are you registering for?', type: 'select', required: true },
  { name: 'experience', label: 'Coding experience level', type: 'radio', required: true },
  { name: 'dietary', label: 'Dietary restrictions (optional)', type: 'textarea', required: false },
];

export default function RegisterForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    studentId: '',
    event: '',
    experience: '',
    dietary: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <main className="pt-24 pb-16">
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-[#D902EE]/20 bg-[#D902EE]/5 p-8 text-center">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#D902EE]/20 mx-auto">
              <svg className="h-8 w-8 text-[#D902EE]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Registration Submitted!</h2>
            <p className="text-gray-300 mb-6">
              Thank you for registering. We've received your submission and will be in touch
              with next steps soon.
            </p>
            <p className="text-sm text-gray-400">
              A confirmation email has been sent to <span className="text-[#D902EE]">{formData.email}</span>
            </p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-24 pb-16">
      <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-[0.3em] sm:text-4xl">EVENT REGISTRATION</h1>
          <p className="mt-2 text-gray-400">Fill out the form below to register for the event.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            {formFields.map((field) => (
              <div key={field.name}>
                <label className="block text-sm font-medium text-gray-200 mb-1">
                  {field.label}{' '}
                  {field.required && <span className="text-[#D902EE]">*</span>}
                </label>

                {field.type === 'select' ? (
                  <select
                    name={field.name}
                    value={formData[field.name]}
                    onChange={handleChange}
                    required={field.required}
                    className="w-full rounded-lg border border-[#D902EE]/30 bg-black/50 px-3 py-2.5 text-white focus:border-[#D902EE] focus:outline-none focus:ring-1 focus:ring-[#D902EE]"
                  >
                    <option value="" disabled>
                      Select an event
                    </option>
                    <option value="hackinnoverse">HackINNOVERSE 2026</option>
                    <option value="ai-workshop">AI & You: Future Unleashed</option>
                    <option value="pitch-night">Startup Pitch Night</option>
                  </select>
                ) : field.type === 'radio' ? (
                  <div className="flex gap-6 pt-1">
                    {['Beginner', 'Intermediate', 'Advanced'].map((option) => (
                      <label key={option} className="flex items-center gap-2 text-sm text-gray-300">
                        <input
                          type="radio"
                          name={field.name}
                          value={option}
                          checked={formData[field.name] === option}
                          onChange={handleChange}
                          required={field.required}
                          className="h-4 w-4 accent-[#D902EE]"
                        />
                        {option}
                      </label>
                    ))}
                  </div>
                ) : field.type === 'textarea' ? (
                  <textarea
                    name={field.name}
                    value={formData[field.name]}
                    onChange={handleChange}
                    required={field.required}
                    rows={3}
                    className="w-full rounded-lg border border-[#D902EE]/30 bg-black/50 px-3 py-2.5 text-white placeholder-gray-600 focus:border-[#D902EE] focus:outline-none focus:ring-1 focus:ring-[#D902EE]"
                    placeholder="e.g. Vegan, Gluten-free, None"
                  />
                ) : (
                  <input
                    type={field.type}
                    name={field.name}
                    value={formData[field.name]}
                    onChange={handleChange}
                    required={field.required}
                    className="w-full rounded-lg border border-[#D902EE]/30 bg-black/50 px-3 py-2.5 text-white placeholder-gray-600 focus:border-[#D902EE] focus:outline-none focus:ring-1 focus:ring-[#D902EE]"
                    placeholder={`Enter your ${field.label.toLowerCase()}`}
                  />
                )}
              </div>
            ))}
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-[#D902EE] px-6 py-3 text-center font-bold text-black transition-colors hover:bg-[#D902EE]/90"
          >
            Submit Registration
          </button>
        </form>
      </div>
    </main>
  );
}
