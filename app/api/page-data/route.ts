import { NextResponse } from "next/server";

const contactBar = {
  contactItems: [],
  socialItems: [
    {
      platform: "instagram",
      icon: "/images/icon/instagram-icon.svg",
      link: "https://instagram.com/acompanhando_aapsi"
    },
    {
      platform: "linkedin",
      icon: "/images/icon/linkedin-icon.svg",
      link: "https://www.linkedin.com/in/rafaela-santana-551888394/"
    }
    
  ]
};


const educationData = {
  education: [
    {
      title: "Faculdade Anhanguera - Psicologia",
      description: "Graduação em Psicologia (Janeiro 2023 - Dezembro 2027). Cursando disciplinas fundamentais da psicologia, com foco em desenvolvimento infantil e comportamental."
    }
  ],
  courses: [
    {
      title: "Especialização em TEA e Terapia ABA",
      description: "Cursos complementares em Transtorno do Espectro Autista e Análise do Comportamento Aplicada, com ênfase em intervenção precoce."
    },
    {
      title: "Cursos de Capacitação Profissional",
      description: "Participação em workshops e treinamentos sobre desenvolvimento infantil, intervenção comportamental e técnicas terapêuticas."
    }
  ],
  skills: [
    {
      name: "Terapia ABA",
      icon: "/images/home/education-skill/brain-icon.svg",
      rating: 5
    },
    {
      name: "Empatia",
      icon: "/images/home/education-skill/heart-icon.svg",
      rating: 5
    },
    {
      name: "Análise Comportamental",
      icon: "/images/home/education-skill/chart-icon.svg",
      rating: 4
    },
    {
      name: "Trabalho com Crianças",
      icon: "/images/home/education-skill/child-icon.svg",
      rating: 5
    },
    {
      name: "Paciência",
      icon: "/images/home/education-skill/clock-icon.svg",
      rating: 5
    },
    {
      name: "Desenvolvimento Social",
      icon: "/images/home/education-skill/hands-icon.svg",
      rating: 4
    }
  ]
}

const contactLinks = {
  socialLinks: [
    {
      title: "Instagram",
      href: "https://instagram.com/acompanhando_aapsi"
    },
    {
      title: "LinkedIn",
      href: "https://www.linkedin.com/in/rafaela-santana-551888394/"
    },
    {
      title: "Me envie um email!",
      href: "mailto:rafa200605@yahoo.com"
    }
  ],
  contactInfo: []
}



export const GET = async () => {
  return NextResponse.json({
    contactBar,
    educationData,
    contactLinks
  });
};
