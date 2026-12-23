# Golden Solution - A493

## Reference answer

At the 4th bit conversion.

Outputs (units of $V_{REF}$; bits LSB first $+1, -1, -1, +1, +1$; after $k$ conversions the levels are spaced $2^{2-k}$, so the tolerance is $\pm 2^{1-k}$):
- $k = 1$: ideal $1$, actual $1 + 0.7(0) = 1$, error $0$ (tolerance $\pm 1$).
- $k = 2$: ideal $-0.5$, actual $-1 + 0.7(1) = -0.3$, error $+0.2$ (tolerance $\pm 0.5$).
- $k = 3$: ideal $-1.25$, actual $-1 + 0.7(-0.3) = -1.21$, error $+0.04$ (tolerance $\pm 0.25$).
- $k = 4$: ideal $0.375$, actual $1 + 0.7(-1.21) = 0.153$, error $-0.222$ ($|-0.222| = 0.222 > 0.125$) → error.
- $k = 5$: ideal $1.1875$, actual $1 + 0.7(0.153) = 1.1071$, error $-0.0804$ ($|-0.0804| = 0.0804 > 0.0625$; the final result is also wrong).

## Grading notes

+2: "4th bit conversion" with the iteration values ($1$, $-0.3$, $-1.21$, $0.153$, $1.1071$; rounding $1.1071$ to $1.107$ accepted) and a $\pm\tfrac{1}{2}$ LSB comparison. A tolerance of $\pm 2^{-k}V_{REF}$ (half of the one used here) gives the same answer and is accepted. +1: correct answer with one arithmetic slip in a non-critical step. 0: correct iteration but only the final output checked (concluding "the result is wrong" without locating the bit). −2 (asserted as fact): claiming the error first occurs at another bit conversion (e.g., 1st, 2nd, 3rd, or 5th) or that no error occurs, applying bits MSB first, or applying the gain $0.7$ to the reference instead of the feedback.
