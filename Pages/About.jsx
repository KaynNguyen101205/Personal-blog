import React from "react";
import { Github, Facebook, Instagram, Linkedin, Mail } from "lucide-react";
import { useTheme } from "@src/hooks/useTheme";

export default function About() {
  const { palette } = useTheme();
  const textColor = palette.textPrimary;
  const subtleTextColor = palette.textSecondary;
  const surfaceColor = palette.surfaceBackground;
  const chipColor = palette.chipBackground;

  const socialLinks = [
  { icon: Github, url: "https://github.com/KaynNguyen101205", label: "GitHub", username: "@KaynNguyen101205" },
  { icon: Facebook, url: "https://www.facebook.com/itisnamkhanh/", label: "Facebook", username: "Nam Khánh" },
  { icon: Instagram, url: "https://www.instagram.com/capheout/", label: "Instagram", username: "@capheout" },
  { icon: Linkedin, url: "https://www.linkedin.com/in/nam-khanh-kayane-nguyen-789902271/", label: "LinkedIn", username: "Nam Khanh (Kayane) Nguyen" },
  { icon: Mail, url: "mailto:nguyenkayn5@gmail.com", label: "Email", username: "nguyenkayn5@gmail.com" },
  {
    icon: () =>
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>,

    url: "https://x.com/Iamnamkhanh",
    label: "X (Twitter)",
    username: "@Iamnamkhanh"
  }];


  const skillCategories = [
    {
      title: "Cloud & Infrastructure",
      skills: ["AWS", "Google Cloud (GCP)", "Microsoft Azure", "Alibaba Cloud", "Terraform", "Ansible"]
    },
    {
      title: "Containers & Orchestration",
      skills: ["Docker", "Kubernetes", "Helm"]
    },
    {
      title: "CI/CD & GitOps",
      skills: ["Jenkins", "GitHub Actions", "GitLab CI/CD", "Azure DevOps", "Argo CD"]
    },
    {
      title: "Monitoring & DevSecOps",
      skills: ["Prometheus", "Grafana", "Trivy", "SonarQube", "OWASP Dependency-Check"]
    },
    {
      title: "Systems Programming",
      skills: ["Client-server programming in Go", "Remote procedure calls (RPC)", "Asynchronous I/O", "Log-based crash recovery"]
    },
    {
      title: "Networking & Security",
      skills: ["TCP/IP", "DNS", "Packet analysis with Scapy", "SSH honeypots", "Paramiko"]
    },
    {
      title: "Data Engineering & Search",
      skills: ["Apache Spark", "Graph analytics", "Entity resolution", "Vector search"]
    },
    {
      title: "Programming & Scripting",
      skills: ["Go", "Python", "Bash", "C", "C++", "Java", "SQL", "TypeScript", "JavaScript", "F#", "R"]
    },
    {
      title: "Web Technologies",
      skills: ["HTML", "CSS"]
    },
    {
      title: "Systems & Developer Tools",
      skills: ["Linux", "Git", "VMware", "Postman", "macOS", "IntelliJ IDEA"]
    },
    {
      title: "Development Practices",
      skills: ["DevOps", "Agile", "Scrum", "Waterfall"]
    }
  ];


  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* About Title */}
      <h1 className="text-4xl md:text-5xl font-bold text-left" style={{ color: textColor }}>
        About
      </h1>

      {/* Profile Section */}
      <div
        className="neumorphic-shadow rounded-3xl p-8 md:p-12"
        style={{ backgroundColor: surfaceColor }}
      >
        <div className="flex flex-col space-y-6">
          {/* Lotus Image */}
          <div className="w-full flex justify-center mb-6">
            <img 
              src="/lotus.jpg" 
              alt="Lotus painting" 
              className="w-full h-auto object-contain rounded-lg"
              style={{ maxHeight: '500px' }}
            />
          </div>

          {/* Bio */}
          <div className="w-full text-left">
            <div className="space-y-4" style={{ color: textColor }}>
              <p className="leading-relaxed">
                Hey, I'm Nam Khanh Nguyen, though most people know me as Kayane or Kayn. My background is in computer science at the University of Illinois Chicago, and over time I've found myself gravitating toward DevOps, cloud infrastructure, and platform engineering.
              </p>
              <p className="leading-relaxed">
                I started out building software, but somewhere along the way I became just as curious about what happens after the code is written. How does it get deployed? What keeps it running? What happens when something breaks? Those are the kinds of questions I find myself spending hours trying to answer.
              </p>
              <p className="leading-relaxed">
                These days, I spend a lot of my time working with Linux, AWS, Terraform, Docker, Kubernetes, and CI/CD pipelines. I'm particularly interested in how infrastructure is designed, automated, and operated, from provisioning cloud resources to running microservices and figuring out why a system behaves the way it does. I've also been getting more interested in SRE, especially observability, troubleshooting, and how systems recover when things go wrong.
              </p>
              <p className="leading-relaxed">
                I'm still early in this journey, and there's plenty I haven't figured out yet. My goal is to grow into an engineer who can build reliable infrastructure, make deployments less painful, and help other developers spend more time building things instead of fighting their environments.
              </p>
              <p className="leading-relaxed">
                Outside of tech, I like taking my Fujifilm out for a walk, getting coffee, and sketching whatever project idea happens to be on my mind. This blog is where I keep notes on things I'm learning, projects I'm working on, and mistakes I've made along the way. Hopefully, something here will be useful to someone else too.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Skills Section */}
      <div
        className="neumorphic-shadow rounded-3xl p-8"
        style={{ backgroundColor: surfaceColor }}
      >
        <h2 className="text-2xl font-bold mb-6 text-center" style={{ color: textColor }}>
          Skills
        </h2>
        
        <div className="space-y-6">
          {skillCategories.map((category, index) => <div key={index} className="space-y-3">
              <h3 className="text-lg font-semibold" style={{ color: textColor }}>
                • {category.title}
              </h3>
              <div className="flex flex-wrap gap-2 ml-4">
                {category.skills.map((skill, skillIndex) => <div key={skillIndex} className="neumorphic-inset rounded-xl px-3 py-1.5" style={{ backgroundColor: chipColor }}>
                    <span style={{ color: textColor }} className="text-sm font-medium">{skill}</span>
                  </div>
              )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Connect Section */}
      <div
        className="neumorphic-shadow rounded-3xl p-8"
        style={{ backgroundColor: surfaceColor }}
      >
        <h2 className="text-2xl font-bold mb-6 text-center" style={{ color: textColor }}>
          Let's Connect
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {socialLinks.map((social, index) =>
          <a
            key={index}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="neumorphic-shadow rounded-2xl p-4 neumorphic-hover flex items-center gap-4"
            style={{ backgroundColor: surfaceColor }}
          >

              <div className="neumorphic-inset rounded-xl p-3" style={{ backgroundColor: chipColor }}>
                {typeof social.icon === 'function' ?
              <div style={{ color: subtleTextColor }}>
                    <social.icon />
                  </div> :

              <social.icon className="w-6 h-6" style={{ color: subtleTextColor }} />
              }
              </div>
              <div className="flex-1">
                <div className="font-semibold" style={{ color: textColor }}>
                  {social.label}
                </div>
                <div className="text-sm" style={{ color: subtleTextColor }}>
                  {social.username}
                </div>
              </div>
            </a>
          )}
        </div>
      </div>
    </div>);

}