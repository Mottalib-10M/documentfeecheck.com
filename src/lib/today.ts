/** Date of the build (London). Pages cite it; never computed in a component at first render (§17.5). */
export const BUILD_TODAY = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
