# Golden Solution - A492

## Reference answer

Final converted output voltage:

$$
v_{OUT} = +\frac{11}{16}V_{REF} = 0.6875\,V_{REF}.
$$

With initial reset $v_0 = 0$ and each conversion period updating according to $v_k = \frac{1}{2}v_{k-1} + s_k V_{REF}$, where $s_k = +1$ for bit $1$ (switch $A$) and $s_k = -1$ for bit $0$ (switch $B$), applying the word 10101 (MSB to LSB) serially LSB first gives the input sequence $1, 0, 1, 0, 1$ ($s_1,\dots,s_5 = +1, -1, +1, -1, +1$):

| Interval of $t/T$ | Bit applied | $v_{OUT}/V_{REF}$ (exact) | $v_{OUT}/V_{REF}$ (decimal) |
|---|---|---|---|
| $0 \le t/T < 1$ | 1 (LSB) | $+1 + \frac{1}{2}(0) = 1$ | $1$ |
| $1 \le t/T < 2$ | 0 | $-1 + \frac{1}{2}(1) = -\frac{1}{2}$ | $-0.5$ |
| $2 \le t/T < 3$ | 1 | $+1 + \frac{1}{2}\left(-\frac{1}{2}\right) = \frac{3}{4}$ | $0.75$ |
| $3 \le t/T < 4$ | 0 | $-1 + \frac{1}{2}\left(\frac{3}{4}\right) = -\frac{5}{8}$ | $-0.625$ |
| $4 \le t/T < 5$ | 1 (MSB) | $+1 + \frac{1}{2}\left(-\frac{5}{8}\right) = \frac{11}{16}$ | $0.6875$ |

The plot of $v_{OUT}/V_{REF}$ versus $t/T$ is a five-step piecewise-constant staircase alternating in sign: $1$, $-0.5$, $0.75$, $-0.625$, and ending at $0.6875$ ($11/16$). (If the sample-and-hold is taken to update at the end of each period instead of the start, the reset level $0$ is held over $0 \le t/T < 1$ and the same five levels appear shifted one period later over $1 \le t/T < 6$.)

Closed-form check: $\frac{v_5}{V_{REF}} = \sum_{k=1}^{5} s_k 2^{k-5} = 1 - \frac{1}{2} + \frac{1}{4} - \frac{1}{8} + \frac{1}{16} = \frac{11}{16}$ (with $\pm 1$ bits, the 5-bit outputs span $-\frac{31}{16}V_{REF}$ to $+\frac{31}{16}V_{REF}$ in steps of $\frac{1}{8}V_{REF}$).

![Held DAC output versus normalized time for the word 10101 applied LSB first](/q/A492/solution-waveforms.svg)

## Grading notes

- +2: Final value $\frac{11}{16}V_{REF}$ ($0.6875\,V_{REF}$) and the correct five waveform levels $1, -\frac{1}{2}, \frac{3}{4}, -\frac{5}{8}, \frac{11}{16}$ in time order. Because the question does not fix whether the S/H updates at the start or the end of each period, a waveform that holds the reset value $0$ during $0 \le t/T < 1$ and shows the same five levels one period later ($1 \le t/T < 6$) is equally correct (+2).
- +1: Final value right with one intermediate level wrong, or all five waveform levels right with the final value misstated; or right final value and levels while mistakenly stating MSB-first operation (which yields the same numbers here only because 10101 is a palindrome).
- 0: Right iterative recursion ($v_k = \frac{1}{2}v_{k-1} \pm V_{REF}$) and bipolar bit mapping (or right final value from the closed-form sum), but the required waveform sketch is omitted, or multiple intermediate levels contain arithmetic errors leading to a wrong final value.
- −2 (asserted as fact): Using unipolar bits ($0$ instead of $-1$ for bit $0$, giving $\frac{21}{16}V_{REF}$ or similar), applying the $\frac{1}{2}$ factor to the reference input as well ($v_k = \frac{1}{2}(v_{k-1} \pm V_{REF})$, giving $\frac{11}{32}V_{REF}$), omitting the $\frac{1}{2}$ feedback, or claiming a monotonic staircase.
