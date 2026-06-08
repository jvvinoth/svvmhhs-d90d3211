export const siteContent = {
  metadata: {
    title: "SVVMHHS - Sri Venkateshwara Vidya Mandir Higher Secondary School",
    description: "For over two decades, SVVMHHS has provided structured, comprehensive education from primary through senior secondary levels. Transparent admissions. Clear pathways. Results parents trust.",
  },
  
  hero: {
    headline: "A proven academic foundation your child deserves",
    subtext: "For over two decades, SVVMHHS has provided structured, comprehensive education from primary through senior secondary levels. Transparent admissions. Clear pathways. Results parents trust.",
    ctaPrimary: {
      text: "Begin admissions inquiry",
      href: "#contact"
    },
    ctaSecondary: {
      text: "View fee structure",
      href: "#admissions"
    },
    stats: [
      {
        value: "20+",
        label: "Years of Excellence"
      },
      {
        value: "500+",
        label: "Graduates Annually"
      },
      {
        value: "95%",
        label: "University Placement Rate"
      }
    ]
  },

  academicPrograms: {
    id: "programs",
    heading: "Academic programs built for every stage",
    subtext: "From foundational primary education through rigorous senior secondary preparation, our curriculum is designed to develop critical thinking, subject mastery, and university readiness.",
    programs: [
      {
        title: "Primary School (Grades 1–5)",
        icon: "BookOpen",
        description: "Foundational literacy, numeracy, and social development with experienced primary educators. Small class sizes ensure individual attention during critical learning years.",
        linkText: "View curriculum details"
      },
      {
        title: "Middle School (Grades 6–8)",
        icon: "Users",
        description: "Structured subject-based learning introducing sciences, mathematics, languages, and humanities. Preparing students for secondary academic rigor with proven teaching methodologies.",
        linkText: "View curriculum details"
      },
      {
        title: "Senior Secondary (Grades 9–12)",
        icon: "GraduationCap",
        description: "Comprehensive board exam preparation with stream options in Science, Commerce, and Humanities. University counseling and career guidance included.",
        linkText: "View curriculum details"
      }
    ]
  },

  admissions: {
    id: "admissions",
    process: {
      heading: "Transparent admissions process",
      steps: [
        {
          title: "Submit inquiry form",
          description: "Complete the form below or reach us on WhatsApp. We respond within 24 hours."
        },
        {
          title: "Schedule campus visit",
          description: "Tour our facilities, meet faculty, and discuss your child's educational needs."
        },
        {
          title: "Application submission",
          description: "Receive application packet with detailed requirements and deadlines."
        },
        {
          title: "Entrance assessment",
          description: "Age-appropriate evaluation to ensure proper grade placement."
        },
        {
          title: "Enrollment confirmation",
          description: "Secure your child's place with fee payment and documentation."
        }
      ]
    },
    fees: {
      heading: "Clear fee structure",
      subtext: "All-inclusive tuition covering academics, facilities, and student support services. No hidden costs.",
      schedule: [
        {
          grade: "Primary (Grades 1–5)",
          amount: "₹45,000 per annum"
        },
        {
          grade: "Middle (Grades 6–8)",
          amount: "₹52,000 per annum"
        },
        {
          grade: "Secondary (Grades 9–10)",
          amount: "₹58,000 per annum"
        },
        {
          grade: "Senior Secondary (Grades 11–12)",
          amount: "₹65,000 per annum"
        }
      ],
      note: "Payment plans available. Sibling discounts apply.",
      ctaText: "Download fee brochure"
    }
  },

  about: {
    id: "about",
    heading: "Two decades of educational excellence",
    paragraphs: [
      "Established in 2003, SVVMHHS has grown from a small community school to one of the region's most trusted educational institutions. Our commitment has remained unchanged: provide structured, comprehensive education that prepares students for academic success and lifelong learning.",
      "Our faculty holds advanced degrees in their subject areas and participates in continuous professional development. Small class sizes—never exceeding 30 students—ensure every child receives the attention they deserve. Our campus includes modern science laboratories, a well-stocked library, sports facilities, and dedicated spaces for arts and technology.",
      "We believe in transparency. Parents receive regular progress reports, have direct access to teachers, and are active partners in their child's educational journey. Our track record speaks clearly: 95% of our graduates gain admission to their first-choice universities."
    ],
    values: [
      {
        icon: "Award",
        title: "Academic Rigor",
        description: "Structured curriculum aligned with national standards"
      },
      {
        icon: "Heart",
        title: "Individual Attention",
        description: "Small classes, experienced teachers, personalized support"
      },
      {
        icon: "TrendingUp",
        title: "Proven Results",
        description: "Consistent board exam performance and university placement"
      }
    ]
  },

  news: {
    id: "news",
    heading: "Active school community",
    subtext: "Recent achievements, upcoming events, and announcements from our campus.",
    articles: [
      {
        date: "March 15, 2024",
        title: "Annual Day Celebration 2024",
        excerpt: "Students showcased talents in music, dance, and drama. Chief Guest commended academic achievements and cultural programs.",
        linkText: "Read more"
      },
      {
        date: "May 28, 2024",
        title: "Grade 10 achieves 98% pass rate",
        excerpt: "Our students excelled with 45% scoring above 90%. Special recognition for top scorers in Mathematics and Science streams.",
        linkText: "Read more"
      },
      {
        date: "December 1, 2024",
        title: "Admissions Open for 2025–26",
        excerpt: "Limited seats available across all grades. Early inquiry recommended. Campus tours scheduled every Saturday through February.",
        linkText: "Read more"
      }
    ],
    ctaText: "View all school updates"
  },

  contact: {
    id: "contact",
    heading: "Begin your admissions inquiry",
    subtext: "Complete this form and we'll respond within 24 hours with detailed program information. Prefer to talk? Reach us directly on WhatsApp.",
    form: {
      fields: [
        {
          name: "parentName",
          label: "Parent/Guardian Name",
          type: "text",
          required: true,
          placeholder: "Enter your full name"
        },
        {
          name: "phone",
          label: "Phone Number",
          type: "tel",
          required: true,
          placeholder: "+91 XXXXX XXXXX"
        },
        {
          name: "email",
          label: "Email Address",
          type: "email",
          required: true,
          placeholder: "your.email@example.com"
        },
        {
          name: "studentName",
          label: "Student Name",
          type: "text",
          required: true,
          placeholder: "Enter student's full name"
        },
        {
          name: "grade",
          label: "Current Grade/Age",
          type: "select",
          required: true,
          options: [
            "Pre-Primary (Age 3-5)",
            "Grade 1",
            "Grade 2",
            "Grade 3",
            "Grade 4",
            "Grade 5",
            "Grade 6",
            "Grade 7",
            "Grade 8",
            "Grade 9",
            "Grade 10",
            "Grade 11",
            "Grade 12"
          ]
        },
        {
          name: "message",
          label: "Additional Information",
          type: "textarea",
          required: false,
          placeholder: "Any specific questions or requirements?"
        }
      ],
      submitText: "Submit inquiry"
    },
    info: {
      heading: "Contact Information",
      details: [
        {
          icon: "MapPin",
          label: "Address",
          value: "SVVMHHS Campus, Education District, Bangalore - 560001"
        },
        {
          icon: "Phone",
          label: "Phone",
          value: "+91 80 1234 5678"
        },
        {
          icon: "MessageCircle",
          label: "WhatsApp",
          value: "+91 98765 43210"
        },
        {
          icon: "Mail",
          label: "Email",
          value: "admissions@svvmhhs.edu.in"
        },
        {
          icon: "Clock",
          label: "Office Hours",
          value: "Mon - Fri: 9:00 AM - 5:00 PM\nSat: 9:00 AM - 1:00 PM"
        }
      ]
    }
  },

  navigation: {
    logo: "SVVMHHS",
    links: [
      { text: "Home", href: "#home" },
      { text: "Programs", href: "#programs" },
      { text: "Admissions", href: "#admissions" },
      { text: "About", href: "#about" },
      { text: "News", href: "#news" },
      { text: "Contact", href: "#contact" }
    ]
  },

  footer: {
    description: "Sri Venkateshwara Vidya Mandir Higher Secondary School - Committed to academic excellence since 2003.",
    copyright: "© 2024 SVVMHHS. All rights reserved.",
    links: [
      { text: "Privacy Policy", href: "#" },
      { text: "Terms of Service", href: "#" },
      { text: "Careers", href: "#" }
    ]
  }
} as const;
