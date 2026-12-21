// Before anything is drawn: say that the script runs, and whether motion is welcome. Without this file the page is complete and still.
{
  const c = document.documentElement.classList;
  c.replace("no-js", "js");
  c.add(matchMedia("(prefers-reduced-motion: reduce)").matches ? "still" : "motion");
}
