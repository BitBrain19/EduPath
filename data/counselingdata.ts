export interface HeroData {
  title: string;
  description: string;
}

export const counselingHeroData: HeroData = {
  title: "Free Counseling",
  description: "Book your free consultation with our expert consultants today",
};

export const counselingFormData = {
  title: "Book Your Free Counseling Session",
  description: "Fill out the form below and our expert consultants will get in touch with you within 24 hours.",
  fields: {
    name: {
      label: "Full Name",
      placeholder: "Enter your full name",
      required: true,
    },
    email: {
      label: "Email Address",
      placeholder: "your.email@example.com",
      required: true,
    },
    phone: {
      label: "Phone Number",
      placeholder: "+977 XXX-XXXXXXX",
      required: true,
    },
    destination: {
      label: "Preferred Study Destination",
      placeholder: "Select a country",
      options: [
        "Australia",
        "USA",
        "UK",
        "Canada",
        "Japan",
        "Other",
      ],
      required: true,
    },
    course: {
      label: "Course of Interest",
      placeholder: "e.g., Computer Science, Business, Engineering",
      required: false,
    },
    message: {
      label: "Message (Optional)",
      placeholder: "Tell us about your educational background and goals...",
      required: false,
    },
  },
  submitButton: {
    text: "Book Free Consultation",
    loadingText: "Submitting...",
  },
  benefits: [
    "Personalized course and university recommendations",
    "Scholarship opportunities guidance",
    "Application timeline and process overview",
    "Visa requirements and success strategies",
    "Career prospects discussion",
  ],
};
