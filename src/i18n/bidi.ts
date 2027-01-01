/** A run of Latin text inside Arabic (same rule as Bidi.tsx in portfolio-v2). It stops before ": 42", which belongs to the sentence. */
const LATIN_RUN = /[.@]?[A-Za-z0-9](?:(?:(?!: \d)[^\u0600-\u06FF\n«»()؛])*[A-Za-z0-9%+#_])?/g;

/**
 * Inside right-to-left text "911 GT3 RS" or ".NET 10" gets its digits and dots moved around.
 * Each Latin run is wrapped in the Unicode isolates LRI and PDI, which also work in titles and aria-labels.
 */
export const isolateLatin = (text: string) => text.replace(LATIN_RUN, (run) => (/[A-Za-z]/.test(run) ? `\u2066${run}\u2069` : run));
