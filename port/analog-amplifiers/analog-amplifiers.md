## gₘ‑boosting output stage

I designed this stage as the output buffer for a low-power op amp for wireless power transfer (WPT). The earlier stages provide voltage gain. This stage follows their voltage at unity gain and supplies the current needed to charge and discharge a 6 to 12 nF load.

A five-transistor amplifier uses local feedback to drive a push-pull pair. That lowers the effective output resistance and moves the load pole higher, helping preserve bandwidth at low bias current. I used gₘ/I<sub>D</sub> curves to size the 65 nm devices and checked stability in standalone simulations. The stage remains to be integrated into the full op amp.

<div class="amplifier-results">

<figure>
  <img src="figures/gm-stage.png" width="1589" height="770" alt="Buffer schematic with the differential input pair on the left, the push-pull output on the right, and feedback from the output.">
</figure>

| Output stage | Simulated value |
| --- | --- |
| DC voltage gain | 1 V/V |
| Bandwidth (−3 dB) | 890 kHz |
| Output resistance | 17 Ω |
| Phase margin at 12 nF | 83.1° |
| Supply current | 13.48 µA |
| Power at 1.2 V | 16.18 µW |

</div>

<iframe class="pdf" src="gm-boosting-sizing-notebook.pdf?v=2" title="gₘ-Boosting Sizing Notebook PDF"></iframe>

[Open the sizing notebook (PDF)](gm-boosting-sizing-notebook.pdf?v=2)

## Variable gain amplifier

I used three modified Cherry–Hooper cells in series to attenuate strong signals and amplify weak ones. I swept the feedback resistance of one cell to find its tuning range, then placed a PMOS transistor across each feedback resistor so one control voltage could tune the whole chain.

The inner pair runs at 340 µA, or 1.7 times the outer pair’s 200 µA. I widened the inner transistors for higher transconductance and reduced their load resistors from 3.23 to 1.90 kΩ. That kept the DC voltage drop the same while extending bandwidth.

<figure>
  <img src="figures/vga-chain.png" width="1521" height="846" alt="Three differential VGA cells connected in series with a shared gain-control voltage.">
  <figcaption>Three-cell VGA</figcaption>
</figure>

<div class="amplifier-results vga-results">

<figure>
  <div class="vga-cell-crop">
    <img src="figures/vga-cell.png" width="866" height="777" alt="Schematic of one differential VGA cell showing the input pairs, the voltage-controlled feedback paths, and the bias connections.">
  </div>
  <figcaption>Single VGA cell</figcaption>
</figure>

| VGA | Simulated value |
| --- | --- |
| Gain range | −30 to +20 dB |
| Maximum gain error | 0.93 dB |
| Bandwidth (−3 dB) | 1.03 to 2.19 GHz |
| THD at 25 MHz, 250 mVpp output | −35.78 dB |
| Input-referred noise at 25 MHz | 13.1 nV/√Hz |
| Power at 1.2 V | 1.94 mW |

</div>

## Sources

- [Energy-efficient three-stage amplifier for large capacitive loads](https://ieeexplore.ieee.org/document/9250442)
- [Wideband dB-linear variable gain amplifier](https://ieeexplore.ieee.org/document/9611290)
