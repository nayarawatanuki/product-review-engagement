import "server-only";

import { Avatar as DiceBearAvatar, Style } from "@dicebear/core";
import lorelei from "@dicebear/styles/lorelei.json";

import { Avatar, AvatarImage } from "@/components/ui/avatar";

const avatarStyle = new Style(lorelei);

/**
 * Avatar generated on our server: no account data goes to a third party, and
 * the browser receives only the final SVG. Decorative, because the name is
 * always shown next to it.
 */
export function AccountAvatar({ accountId }: { accountId: string }) {
  const src = new DiceBearAvatar(avatarStyle, { seed: accountId }).toDataUri();

  return (
    <Avatar aria-hidden="true" className="size-11 bg-accent">
      <AvatarImage src={src} alt="" />
    </Avatar>
  );
}
