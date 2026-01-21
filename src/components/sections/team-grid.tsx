import Image from "next/image";
import { cn } from "@/lib/utils";
import { Linkedin, Mail } from "lucide-react";

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image?: string;
  linkedin?: string;
  email?: string;
}

interface TeamGridProps {
  title: string;
  subtitle?: string;
  members: TeamMember[];
  className?: string;
}

export function TeamGrid({
  title,
  subtitle,
  members,
  className,
}: TeamGridProps) {
  return (
    <div className={cn("", className)}>
      <div className="text-center mb-12 lg:mb-16">
        <h2 className="text-3xl md:text-4xl font-display text-navy-900 mb-4">
          {title}
        </h2>
        {subtitle && (
          <p className="text-navy-600 text-lg max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {members.map((member) => (
          <div
            key={member.name}
            className="bg-white border border-cream-200 overflow-hidden hover-lift"
          >
            {/* Photo */}
            <div className="aspect-[4/3] relative bg-cream-100">
              {member.image ? (
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 bg-navy-950 flex items-center justify-center">
                    <span className="text-3xl font-display text-gold-500">
                      {member.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Info */}
            <div className="p-6">
              <h3 className="text-xl font-display text-navy-900 mb-1">
                {member.name}
              </h3>
              <p className="text-gold-600 font-medium mb-3">{member.role}</p>
              <p className="text-navy-600 text-sm mb-4">{member.bio}</p>

              {/* Social Links */}
              {(member.linkedin || member.email) && (
                <div className="flex gap-3">
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-navy-400 hover:text-navy-900 transition-colors"
                      aria-label={`${member.name}'s LinkedIn`}
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                  )}
                  {member.email && (
                    <a
                      href={`mailto:${member.email}`}
                      className="p-2 text-navy-400 hover:text-navy-900 transition-colors"
                      aria-label={`Email ${member.name}`}
                    >
                      <Mail className="w-5 h-5" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
