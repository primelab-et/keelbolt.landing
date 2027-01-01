import styles from './water-scene.module.css'

/* The hull seen from below. Decoration only, and the one gradient on the site. */
export function WaterScene() {
  return (
    <svg className={styles.scene} viewBox="0 66 1440 1174" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <defs>
        <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--water-1)" />
          <stop offset=".22" stopColor="var(--water-2)" />
          <stop offset=".62" stopColor="var(--water-3)" />
          <stop offset="1" stopColor="var(--bg)" />
        </linearGradient>
        <linearGradient id="ray" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--light-ray)" />
          <stop offset="1" stopColor="var(--light-none)" />
        </linearGradient>
        <linearGradient id="hull" gradientUnits="userSpaceOnUse" x1="0" y1="76" x2="0" y2="760">
          <stop offset="0" stopColor="var(--hull-1)" />
          <stop offset=".3" stopColor="var(--hull-2)" />
          <stop offset="1" stopColor="var(--hull-3)" />
        </linearGradient>
        <linearGradient id="rim" gradientUnits="userSpaceOnUse" x1="0" y1="76" x2="0" y2="700">
          <stop offset="0" stopColor="var(--light-rim-1)" />
          <stop offset="1" stopColor="var(--light-rim-2)" />
        </linearGradient>
        <filter id="soft" x="-40%" y="-10%" width="180%" height="120%">
          <feGaussianBlur stdDeviation="26" />
        </filter>
      </defs>
      <rect y="76" width="1440" height="1164" fill="url(#water)" />
      <g filter="url(#soft)" fill="url(#ray)">
        <path d="M520 76H640L330 900H60Z" />
        <path d="M700 76H750L560 760H440Z" />
        <path d="M300 76H380L40 620H-120Z" />
        <path d="M1390 76H1480L1420 820H1230Z" />
      </g>
      <rect width="1440" height="75" fill="var(--bg)" />
      <path
        d="M0 76C120 70 200 82 330 76S560 70 690 77S960 82 1100 75S1330 70 1440 77"
        fill="none"
        stroke="var(--light-surface)"
        strokeWidth="2"
      />
      <g className={styles.hull} fill="url(#hull)">
        <path d="M716 76H1470C1420 150 1270 200 1060 198C890 196 768 158 716 76Z" />
        <path d="M1018 190H1228C1200 360 1150 540 1118 694H1010C1020 520 1026 350 1018 190Z" />
        <path d="M888 712C960 684 1100 672 1176 682C1220 688 1230 706 1218 722C1198 746 1030 748 888 712Z" />
        <path d="M770 128L846 168C838 230 826 280 818 330H790C792 260 786 190 770 128Z" />
        <path d="M1018 197C1026 350 1020 520 1010 694" fill="none" stroke="url(#rim)" strokeWidth="2" />
        <path
          d="M716 76C730 98 750 117 772 134M846 170C900 188 960 196 1018 197"
          fill="none"
          stroke="url(#rim)"
          strokeWidth="2"
        />
      </g>
    </svg>
  )
}
