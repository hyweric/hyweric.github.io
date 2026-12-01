## Variable gain amplifier

I used three modified Cherry–Hooper cells in series to attenuate strong signals and amplify weak ones. I swept the feedback resistance of one cell to find its tuning range, then placed a PMOS transistor across each feedback resistor so one control voltage could tune the whole chain.

The inner pair runs at 340 µA, or 1.7 times the outer pair’s 200 µA. I widened the inner transistors for higher transconductance and reduced their load resistors from 3.23 to 1.90 kΩ. That kept the DC voltage drop the same while extending bandwidth.

<figure>
  <img src="figures/vga-chain.png" width="1521" height="846" alt="Three differential gain cells wired in series from the inputs on the left to VoutP and VoutN on the right, with a shared gain-control line.">
  <figcaption>Three-cell VGA</figcaption>
</figure>

<div class="amplifier-results">

<vga-slideshow role="group" aria-label="VGA simulation results">
  <figure>
    <img src="figures/vga-gain-control.png" width="709" height="547" alt="ngspice sweep of VGA gain in dB versus control voltage.">
    <figcaption><strong>Gain range.</strong> The continuous control range covers −30 to +20 dB.</figcaption>
  </figure>
  <figure>
    <img src="figures/vga-ac-response.png" width="1820" height="508" alt="Three ngspice frequency-response plots at different gain settings.">
    <figcaption><strong>Bandwidth.</strong> The −3 dB bandwidth ranges from 1.03 to 2.19 GHz across the sweep.</figcaption>
  </figure>
  <figure>
    <img src="figures/vga-thd.png" width="771" height="532" alt="ngspice transient waveforms and harmonic analysis reporting 1.6243 percent distortion.">
    <figcaption><strong>Distortion.</strong> The 25 MHz test gave −35.78 dB THD at 250 mV peak-to-peak output.</figcaption>
  </figure>
  <figure>
    <img src="figures/vga-noise.png" width="602" height="509" alt="ngspice input-referred noise density versus frequency.">
    <figcaption><strong>Input-referred noise.</strong> The noise density near 25 MHz was 13.1 nV/√Hz.</figcaption>
  </figure>
  <figure>
    <img class="vga-readout" src="figures/vga-supply-current.png" width="139" height="20" alt="ngspice reads minus 1.61464 milliamps through the supply voltage source.">
    <figcaption><strong>DC power.</strong> The 1.2 V supply delivers 1.61 mA, or 1.94 mW.</figcaption>
  </figure>
  <div class="vga-slideshow-controls" hidden>
    <button type="button" aria-label="Previous VGA simulation">←</button>
    <span role="status"></span>
    <button type="button" aria-label="Next VGA simulation">→</button>
  </div>
</vga-slideshow>

| VGA | Simulated value |
| --- | --- |
| Gain range | −30 to +20 dB |
| Maximum gain error | 0.93 dB |
| Bandwidth (−3 dB) | 1.03 to 2.19 GHz |
| THD at 25 MHz, 250 mVpp output | −35.78 dB |
| Input-referred noise at 25 MHz | 13.1 nV/√Hz |
| Power at 1.2 V | 1.94 mW |

</div>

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

<iframe class="pdf" src="gm-boosting-sizing-notebook.pdf" title="gₘ-Boosting Sizing Notebook PDF"></iframe>

[Open the sizing notebook (PDF)](gm-boosting-sizing-notebook.pdf)

## Sources

- [Wideband dB-linear variable gain amplifier](https://ieeexplore.ieee.org/document/9611290)
- [Energy-efficient three-stage amplifier for large capacitive loads](https://ieeexplore.ieee.org/document/9250442)
