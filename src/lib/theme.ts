/** Light / dark preference. Dark is the default, matching the mobile app. */
export type Theme = "dark" | "light";

export const THEME_KEY = "em-theme";
/** Browser toolbar colour on phones */
export const THEME_COLOR: Record<Theme, string> = { dark: "#0b1016", light: "#f7fafd" };

/** Runs in <head> before the page is painted. */
export const themeScript = `try{if(localStorage.getItem("${THEME_KEY}")==="light"){document.documentElement.setAttribute("data-theme","light");addEventListener("DOMContentLoaded",function(){var m=document.querySelector('meta[name="theme-color"]');if(m)m.content="${THEME_COLOR.light}"})}}catch(e){}`;
