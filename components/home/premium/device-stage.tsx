import Image from "next/image";

import { NearView } from "./near-view";

/**
 * A site shown as on the case studies: the desktop capture with the phone
 * capture laid over it, on a flat stage. Images load near the screen.
 */
export function DeviceStage({ slug, name, className = "", sizes = "(min-width: 1024px) 45vw, 90vw" }: { slug: string; name: string; className?: string; sizes?: string }) {
  return (
    <div className={`kp-case-stage ${className}`}>
      <div className="kp-case-zoom">
        <div className="kp-case-desktop">
          <NearView className="size-full">
            <Image src={`/projects/${slug}-desktop.webp`} alt={`Page d’accueil de ${name} sur ordinateur`} width={2400} height={1500} sizes={sizes} />
          </NearView>
        </div>
        <div className="kp-case-mobile">
          <NearView className="size-full">
            <Image src={`/projects/${slug}-mobile.webp`} alt={`${name} sur téléphone`} width={780} height={1688} sizes="(min-width: 1024px) 12vw, 24vw" />
          </NearView>
        </div>
      </div>
    </div>
  );
}
