export default function PhotoMasks() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        <clipPath id="hero-curve" clipPathUnits="objectBoundingBox">
          <path d="M0 .715 C.17 .83 .25 .89 .39 .79 S.63 .43 .8 0 H1 V1 H0Z" />
        </clipPath>
        <clipPath id="menu-curve" clipPathUnits="objectBoundingBox">
          <path d="M0 .34 C.2 .09 .377 .55 .61 .53 Q.8 .52 1 0 V1 H0Z" />
        </clipPath>
        <clipPath id="food-curve" clipPathUnits="objectBoundingBox">
          <path d="M.1 .63 C.08 .38 .16 .015 .35 .015 H.88 C1 .015 .895 .32 .93 .46 Q.94 .52 1 .56 V.945 Q.94 1 .82 1 H.1 C-.03 1 -.035 .81 .07 .725 Q.075 .69 .1 .63Z" />
        </clipPath>
      </defs>
    </svg>
  );
}
