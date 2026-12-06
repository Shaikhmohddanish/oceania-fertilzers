"use client";

import Image from "next/image";
import { Dialog } from "@/components/ui/Dialog";
import type { TeamMember } from "@/content/types";

/** A team member's bio, opened from the "+" on their card (the skeleton's screenshot): name, role and bio beside the photograph. */
export function TeamDialog({ member, onClose }: { member: TeamMember | null; onClose: () => void }) {
  return (
    <Dialog open={member !== null} onClose={onClose} label={member?.name ?? ""} className="dialog--bio">
      {member && (
        <div className="bio">
          <div className="bio__text">
            <h2 className="t-section">{member.name}</h2>
            <p className="bio__role">{member.role}</p>
            {member.bio.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>
          <div className="bio__photo team-photo">
            {member.photo ? (
              <Image src={member.photo.src} alt={member.photo.alt} fill sizes="16rem" placeholder="blur" />
            ) : (
              <span className="team-photo__initials" aria-hidden="true">
                {member.initials}
              </span>
            )}
          </div>
        </div>
      )}
    </Dialog>
  );
}
