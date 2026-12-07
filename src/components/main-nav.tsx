import * as React from "react";
import { NavigationMenu } from "@base-ui/react/navigation-menu";
import NextLink from "next/link";

export default function MainNav() {
  return (
    <NavigationMenu.Root className="min-w-max text-neutral-950 dark:text-white">
      <NavigationMenu.List className="relative flex gap-px">
        <NavigationMenu.Item>
          <Link
            className={triggerClassName}
            href="https://github.com/mui/base-ui"
          >
            Accueil
          </Link>
        </NavigationMenu.Item>
        <NavigationMenu.Item>
          <NavigationMenu.Trigger className={triggerClassName}>
            Projets
            <NavigationMenu.Icon className="transition-transform duration-200 ease-[ease] data-popup-open:rotate-180">
              <CaretDownIcon />
            </NavigationMenu.Icon>
          </NavigationMenu.Trigger>

          <NavigationMenu.Content className={contentClassName}>
            <ul className="m-0 grid list-none grid-cols-2 p-0 max-[500px]:grid-cols-1">
              {projectsLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkCardClassName}>
                    <h3 className="m-0 mb-1 text-sm leading-4 font-normal">
                      {item.title}
                    </h3>
                    <p className="m-0 text-sm text-neutral-500 dark:text-neutral-400">
                      {item.description}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        <NavigationMenu.Item>
          <Link
            className={triggerClassName}
            href="https://github.com/mui/base-ui"
          >
            Compétences
          </Link>
        </NavigationMenu.Item>
        <NavigationMenu.Item>
          <Link
            className={triggerClassName}
            href="https://github.com/mui/base-ui"
          >
            Expériences
          </Link>
        </NavigationMenu.Item>
        <NavigationMenu.Item>
          <Link
            className={triggerClassName}
            href="https://github.com/mui/base-ui"
          >
            Contact
          </Link>
        </NavigationMenu.Item>
      </NavigationMenu.List>

      <NavigationMenu.Portal>
        <NavigationMenu.Positioner
          sideOffset={20}
          collisionPadding={{ top: 5, bottom: 5, left: 20, right: 20 }}
          collisionAvoidance={{ side: "none" }}
          className="
      [--duration:0.35s] [--easing:cubic-bezier(0.22,1,0.36,1)]
      h-(--positioner-height) w-(--positioner-width) max-w-(--available-width)
      transition-[top,left,right,bottom] duration-(--duration) ease-(--easing)
      data-instant:transition-none
      before:absolute
      data-[side=bottom]:before:inset-x-0 data-[side=bottom]:before:-top-2.5 data-[side=bottom]:before:h-2.5
      data-[side=top]:before:inset-x-0 data-[side=top]:before:-bottom-2.5 data-[side=top]:before:h-2.5
      data-[side=left]:before:inset-y-0 data-[side=left]:before:-right-2.5 data-[side=left]:before:w-2.5
      data-[side=right]:before:inset-y-0 data-[side=right]:before:-left-2.5 data-[side=right]:before:w-2.5
    "
        >
          <NavigationMenu.Popup
            className="
        relative h-(--popup-height) w-(--popup-width) origin-(--transform-origin)
        border border-border bg-popover text-popover-foreground
        shadow-lg shadow-black/40 outline-none
        transition-[opacity,transform,width,height,scale] duration-(--duration) ease-(--easing)
        data-starting-style:scale-90 data-starting-style:opacity-0
        data-ending-style:scale-90 data-ending-style:opacity-0
        data-ending-style:duration-150 data-ending-style:ease-[ease]
      "
          >
            <NavigationMenu.Arrow
              className="
          relative block h-1.5 w-3 overflow-clip
          transition-[left,right] duration-(--duration) ease-(--easing)
          before:absolute before:bottom-0 before:left-1/2 before:block
          before:size-[calc(6px*sqrt(2))] before:-translate-x-1/2 before:translate-y-1/2 before:rotate-45
          before:border before:border-border before:bg-popover
          data-[side=bottom]:-top-1.5
          data-[side=top]:-bottom-1.5 data-[side=top]:rotate-180
          data-[side=left]:-right-2.25 data-[side=left]:rotate-90
          data-[side=right]:-left-2.25 data-[side=right]:-rotate-90
        "
            />
            <NavigationMenu.Viewport className="relative h-full w-full overflow-hidden" />
          </NavigationMenu.Popup>
        </NavigationMenu.Positioner>
      </NavigationMenu.Portal>
    </NavigationMenu.Root>
  );
}

function CaretDownIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="currentColor"
      {...props}
      style={{ display: "block", ...props.style }}
    >
      <path d="M12 6H4l4 4.5z" />
    </svg>
  );
}

const triggerClassName =
  "flex h-8 items-center justify-center gap-1.5 bg-transparent px-2 text-sm font-normal text-foreground no-underline select-none min-[501px]:px-3 hover:bg-accent data-pressed:bg-accent focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-ring";

const contentClassName =
  "h-full w-[calc(100vw-40px)] p-2 min-[500px]:w-max min-[500px]:max-w-[400px] " +
  "transition-[opacity,transform,translate] duration-[var(--duration)] ease-[var(--easing)] " +
  "data-starting-style:opacity-0 data-ending-style:opacity-0 " +
  "data-starting-style:data-[activation-direction=left]:translate-x-[-50%] " +
  "data-starting-style:data-[activation-direction=right]:translate-x-[50%] " +
  "data-ending-style:data-[activation-direction=left]:translate-x-[50%] " +
  "data-ending-style:data-[activation-direction=right]:translate-x-[-50%]";

const linkCardClassName =
  "relative block h-full w-full border-0 bg-transparent p-2 text-left text-inherit no-underline hover:bg-accent focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-ring";

const projectsLinks = [
  {
    href: "/projet/application-web",
    title: "Application web",
    description:
      "Application Full Stack développée avec Next.js, React et TypeScript. Authentification, gestion des données et interfaces responsives.",
  },
  {
    href: "/projet/interfaces-web",
    title: "Interfaces & intégration",
    description:
      "Création et intégration d'interfaces web, développement de composants et évolution de sites internet.",
  },
  {
    href: "/projet/webdesign",
    title: "Webdesign & maquettes",
    description:
      "Conception de maquettes, recherche graphique et création d'interfaces orientées expérience utilisateur.",
  },
  {
    href: "/projet/creations-graphiques",
    title: "Créations graphiques",
    description:
      "Travaux graphiques, retouches d'images et créations visuelles réalisés avec différents outils multimédias.",
  },
  {
    href: "/projet/projets-professionnels",
    title: "Projets professionnels",
    description:
      "Retour sur mes expériences web, notamment chez SeLoger : gestion de sites, évolutions fonctionnelles et projets digitaux.",
  },
] as const;

const handbookLinks = [
  {
    href: "/react/handbook/styling",
    title: "Styling",
    description:
      "Base UI components can be styled with plain CSS, Tailwind CSS, CSS-in-JS, or CSS Modules.",
  },
  {
    href: "/react/handbook/animation",
    title: "Animation",
    description:
      "Base UI components can be animated with CSS transitions, CSS animations, or JavaScript libraries.",
  },
  {
    href: "/react/handbook/composition",
    title: "Composition",
    description:
      "Base UI components can be replaced and composed with your own existing components.",
  },
] as const;

/**
 * Lien du menu de navigation.
 * Combine NavigationMenu.Link (Base UI : navigation au clavier, fermeture du
 * sous-menu au clic, accessibilité) et next/link (navigation côté client, sans
 * rechargement de la page). À utiliser uniquement dans <NavigationMenu>.
 */
function Link({
  href,
  ...props
}: NavigationMenu.Link.Props & { href: string }) {
  return <NavigationMenu.Link render={<NextLink href={href} />} {...props} />;
}
