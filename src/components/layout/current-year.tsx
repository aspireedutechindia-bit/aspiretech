"use client";

import { useEffect, useState } from "react";

/** Build year in the static HTML, corrected in the browser if the site hasn't been rebuilt. */
export function CurrentYear({ buildYear }: { buildYear: number }) {
  const [year, setYear] = useState(buildYear);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync with the visitor's clock once
    setYear(new Date().getFullYear());
  }, []);
  return <>{year}</>;
}
