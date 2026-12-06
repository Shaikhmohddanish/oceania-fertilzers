"use client";

import Image from "next/image";
import { useState } from "react";
import { focusOpener } from "@/components/ui/Dialog";
import { Icon } from "@/components/ui/Icon";
import { useScripted } from "@/components/ui/hooks";
import type { TeamMember } from "@/content/types";
import { TeamDialog } from "./TeamDialog";

/**
 * The team: photograph (or initials), name and role. Each "+" opens the
 * person's bio in a dialog; without JavaScript the bio shows under the card.
 */
export function TeamGrid({ members }: { members: TeamMember[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const scripted = useScripted();
  if (members.length === 0) return null;
  const open = members.find((member) => member.id === openId) ?? null;

  return (
    <>
      <ul className="team-grid">
        {members.map((member) => (
          <li key={member.id} className="team-card">
            <div className="team-photo">
              {member.photo ? (
                <Image src={member.photo.src} alt={member.photo.alt} fill sizes="(min-width: 60rem) 22vw, (min-width: 40rem) 45vw, 90vw" placeholder="blur" />
              ) : (
                <span className="team-photo__initials" aria-hidden="true">
                  {member.initials}
                </span>
              )}
              {scripted && (
                <button type="button" className="team-card__more" aria-label={`More about ${member.name}`} aria-haspopup="dialog" onClick={(event) => {
                    focusOpener(event);
                    setOpenId(member.id);
                  }}
                >
                  <Icon name="plus" size={20} />
                </button>
              )}
            </div>
            <h3 className="team-card__name">{member.name}</h3>
            <p className="team-card__role">{member.role}</p>
            <noscript>
              {member.bio.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="team-card__bio">
                  {paragraph}
                </p>
              ))}
            </noscript>
          </li>
        ))}
      </ul>
      <TeamDialog member={open} onClose={() => setOpenId(null)} />
    </>
  );
}
