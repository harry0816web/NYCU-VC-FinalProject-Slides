import summaryCsvUrl from '../../sources/summary.csv?url';
import { useState } from 'react';
import seq1Poster from './assets/test-seq-1-poster.jpg';
import seq2Poster from './assets/test-seq-2-poster.jpg';
import seq3Poster from './assets/test-seq-3-poster.jpg';
import seq1Demo from './assets/TestSeq1_GVC1D_vs_HEVC.mp4';
import seq2Demo from './assets/TestSeq2_GVC1D_vs_VVC.mp4';
import seq3Demo from './assets/TestSeq3_GVC1D_vs_VVC.mp4';
import parkrunBranchMotion from './assets/parkrun-branch-motion.gif';
import parkrunUmbrellaEdge from './assets/parkrun-umbrella-edge.png';
import summaryCsv from '../../sources/summary.csv?raw';
import type { CSSProperties, ReactNode } from 'react';
import type { DesignSystem, Page, SlideMeta } from '@open-slide/core';
import grassCodecIllustration from './assets/grass-codec-illustration.png';
import rateDistortionFigure from './assets/fig6-perceptual-curves.png';
import temporalRateFigure from './assets/fig11-flolpips-curves.png';
import temporalFramesFigure from './assets/fig13-temporal-reconstructions.png';
import motionFigure from './assets/fig4-motion.png';
import newContentFigure from './assets/fig5-new-content.png';
import memoryFigure from './assets/fig3-memory.png';
import codecFigure from './assets/fig2-codec.png';
import motivationFigure from './assets/fig1-motivation.png';

export const meta: SlideMeta = {
  title: 'GVC1D | Paper Report',
  createdAt: '2026-12-07T09:42:18.041Z',
};

export const design: DesignSystem = {
  palette: { bg: '#f7f9fc', text: '#112844', accent: '#087669' },
  fonts: {
    display: '"Avenir Next", sans-serif',
    body: 'system-ui, sans-serif',
  },
  typeScale: { hero: 172, body: 35 },
  radius: 20,
};

const ink = 'var(--osd-text)';
const accent = 'var(--osd-accent)';
const muted = '#495d73';
const rule = '#cfdbe6';
const mint = '#e2f2ee';
const white = '#ffffff';

const canvas: CSSProperties = {
  width: '100%',
  height: '100%',
  boxSizing: 'border-box',
  background: 'var(--osd-bg)',
  color: ink,
  fontFamily: 'var(--osd-font-body)',
  fontSize: 'var(--osd-size-body)',
};

const Cover: Page = () => (
  <main lang="en" style={{ ...canvas, padding: '105px 120px', display: 'flex', flexDirection: 'column' }}>
    <div style={{ borderTop: `3px solid ${ink}`, paddingTop: 25, display: 'flex', justifyContent: 'space-between', color: muted, fontSize: 26 }}>
      <span>Video Compression | Paper Report</span>
      <span>arXiv:2603.15302v1 · 2026.03</span>
    </div>
    <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 455px', alignItems: 'center', gap: 88 }}>
      <div>
        <h1 style={{ margin: 0, color: ink, fontFamily: 'var(--osd-font-display)', fontSize: 'var(--osd-size-hero)', lineHeight: 0.96, fontWeight: 800, letterSpacing: '-0.055em' }}>GVC1D</h1>
        <p style={{ fontSize: 49, lineHeight: 1.25, fontWeight: 750, margin: '32px 0 0' }}>
          Generative Video Compression <br />with One-Dimensional Latent Representation
        </p>
      </div>
      <div aria-hidden="true" style={{ background: white, border: `1px solid ${rule}`, borderRadius: 'var(--osd-radius)', padding: '54px 38px 48px', textAlign: 'center' }}>
        <div style={{ width: 260, height: 185, margin: '0 auto', border: `1px solid ${rule}`, backgroundColor: '#e9eff6', backgroundImage: 'linear-gradient(#f7f9fc 2px, transparent 2px), linear-gradient(90deg, #f7f9fc 2px, transparent 2px)', backgroundSize: '26px 23px' }} />
        <div style={{ fontSize: 44, color: accent, lineHeight: 1, margin: '21px 0' }}>↓</div>
        <div style={{ width: 260, height: 30, margin: '0 auto', background: `repeating-linear-gradient(90deg, ${accent} 0 22px, transparent 22px 32px)` }} />
        <p style={{ fontSize: 25, fontWeight: 730, color: accent, margin: '25px 0 0' }}>2D patches → 1D tokens</p>
      </div>
    </div>
    <div style={{ borderTop: `1px solid ${rule}`, paddingTop: 23, color: muted, fontSize: 25 }}>Zheng et al. (CVPR 2026)</div>
  </main>
);

const frameTitle: CSSProperties = {
  fontFamily: 'var(--osd-font-display)',
  fontSize: 66,
  fontWeight: 800,
  lineHeight: 1.15,
  margin: '13px 0 0',
};

const panel: CSSProperties = {
  background: white,
  border: '1px solid ' + rule,
  borderRadius: 'var(--osd-radius)',
  boxSizing: 'border-box',
};

const caption: CSSProperties = { fontSize: 25, lineHeight: 1.45, color: muted, margin: 0 };
const bodyText: CSSProperties = { fontSize: 'var(--osd-size-body)', lineHeight: 1.45, margin: 0 };

const Sheet = ({ section, title, source, children }: {
  section: string;
  title: string;
  source: ReactNode;
  children: ReactNode;
}) => (
  <main lang="en" style={{ ...canvas, padding: '92px 120px 82px', display: 'grid', gridTemplateRows: 'auto minmax(0, 1fr) auto', rowGap: 36 }}>
    <header style={{ borderTop: '3px solid ' + ink, paddingTop: 20 }}>
      <div style={{ fontSize: 25, color: accent, fontWeight: 750 }}>{section}</div>
      <h2 style={frameTitle}>{title}</h2>
    </header>
    <div style={{ minHeight: 0, display: 'flex', flexDirection: 'column' }}>{children}</div>
    <footer style={{ ...caption, borderTop: '1px solid ' + rule, paddingTop: 16, display: 'flex', justifyContent: 'space-between', gap: 28 }}>
      <span>{source}</span>
      <span style={{ fontWeight: 750, flexShrink: 0 }}>{'Paper protocol · Zheng et al. §4.1, Appendix B.1GVC1D'}</span>
    </footer>
  </main>
);

const CodecCard = ({ name, examples, description }: {
  name: string;
  examples: string;
  description: string;
}) => (
  <div style={{ ...panel, padding: '37px 35px' }}>
    <h3 style={{ fontSize: 41, margin: '0 0 15px', color: ink }}>{name}</h3>
    <p style={{ ...caption, marginBottom: 29 }}>{examples}</p>
    <p style={bodyText}>{description}</p>
  </div>
);

const SectionDivider = ({ title, question }: { title: ReactNode; question: string }) => (
  <main lang="en" style={{ ...canvas, display: 'flex', padding: '120px' }}>
    <div style={{ borderTop: '3px solid ' + accent, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 30 }}>
      <h2 style={{
        fontFamily: 'var(--osd-font-display)',
        fontSize: 104,
        fontWeight: 800,
        lineHeight: 1.14,
        margin: 0,
      }}>{title}</h2>
      <p style={{ ...bodyText, color: muted, maxWidth: 1360 }}>{question}</p>
    </div>
  </main>
);

const MotivationDivider: Page = () => (
  <SectionDivider title="Motivation" question="What problem does this method aim to solve?" />
);

const TextureExample = ({ title, detail, metric }: {
  title: string;
  detail: string;
  metric?: string;
}) => (
  <div>
    <h3 style={{ fontSize: 32, margin: '0 0 7px' }}>{title}</h3>
    <p style={{ ...bodyText, fontSize: 29, maxWidth: 490 }}>{detail}</p>
    {metric && <p style={{ ...caption, marginTop: 10, color: accent, fontWeight: 700 }}>{metric}</p>}
  </div>
);

const Background: Page = () => (
  <Sheet section="Motivation | Generative Video Compression" title="Sharp texture can come at a cost to fidelity" source="Zheng et al. · §1, §4.1–4.2">
    <figure style={{ margin: 0 }}>
      <img
        src={grassCodecIllustration}
        alt="Three conceptual grass textures. The reference has sharp blades, the distortion-oriented example is blurred, and the generative example has sharp blades in different positions."
        style={{ display: 'block', width: '100%', height: 240, objectFit: 'cover', borderRadius: 'var(--osd-radius)' }}
      />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', marginTop: 19 }}>
        <TextureExample title="Original" detail="Reference texture and blade positions." />
        <TextureExample
          title="Distortion-oriented"
          detail="With few bits, minimizing MSE can average away fine details and blur the grass."
          metric="Pixel fidelity · often higher PSNR"
        />
        <TextureExample
          title="Generative"
          detail="A learned prior synthesizes sharp, plausible blades that may differ from the source."
          metric="Perceptual similarity · often lower LPIPS"
        />
      </div>
      <figcaption style={{ ...caption, marginTop: 18 }}>Generated illustration of the trade-off at the same low bitrate.</figcaption>
    </figure>
    <p style={{ ...bodyText, fontSize: 32, fontWeight: 720, marginTop: 'auto', padding: '13px 22px', background: mint, borderLeft: '5px solid ' + accent }}>Can we lower bitrate further at the same perceptual quality?</p>
  </Sheet>
);

const PaperFigure = ({ src, alt, label, height }: { src: string; alt: string; label: string; height: number }) => (
  <figure style={{ ...panel, margin: 0, padding: '15px 23px 12px' }}>
    <img src={src} alt={alt} style={{ width: '100%', height, objectFit: 'contain', display: 'block' }} />
    <figcaption style={{ ...caption, marginTop: 8 }}>{label}</figcaption>
  </figure>
);

const Explanation = ({ heading, children }: { heading: string; children: ReactNode }) => (
  <div style={{ borderTop: '1px solid ' + rule, paddingTop: 19 }}>
    <h3 style={{ color: accent, fontSize: 35, margin: '0 0 11px' }}>{heading}</h3>
    <p style={bodyText}>{children}</p>
  </div>
);

const motivationLayout: CSSProperties = {
  display: 'grid',
  gridTemplateColumns: '820px minmax(0, 1fr)',
  gap: '24px 48px',
  alignItems: 'center',
};

const FigureOneCrop = ({ bounds, displayWidth, alt }: {
  bounds: [x: number, y: number, width: number, height: number];
  displayWidth: number;
  alt: string;
}) => {
  const [x, y, width, height] = bounds;
  const scale = displayWidth / width;
  return (
    <figure style={{ position: 'relative', overflow: 'hidden', width: displayWidth, height: height * scale, margin: '0 auto' }}>
      <img
        src={motivationFigure}
        alt={alt}
        style={{ position: 'absolute', top: -y * scale, left: -x * scale, width: 1015 * scale, maxWidth: 'none', height: 'auto' }}
      />
    </figure>
  );
};

const RedundancyPoint = ({ label, children }: { label: string; children: ReactNode }) => (
  <span style={{ display: 'block', fontSize: 29, lineHeight: 1.4 }}>
    <strong style={{ display: 'block' }}>{label}</strong>
    {children}
  </span>
);

const GridRedundancy: Page = () => (
  <Sheet section="Motivation | 2D latent grids" title="Fixed 2D grids limit redundancy removal" source="Zheng et al. · §1, Figure 1(a), (c)">
    <div style={motivationLayout}>
      <FigureOneCrop
        bounds={[10, 44, 488, 219]}
        displayWidth={486}
        alt="Figure 1(a). The previous method encodes frames as a 2D latent grid with spatially fixed slots."
      />
      <Explanation heading="Spatial redundancy">
        <span style={{ display: 'grid', gap: 11 }}>
          <RedundancyPoint label="Rigid spatial correspondence">
            Fixed slots hinder pooling similar patches into fewer tokens.
          </RedundancyPoint>
          <RedundancyPoint label="Numerous tokens">
            Simple regions still occupy all their assigned grid slots.
            <br />
            (e.g. similar sky patches)
          </RedundancyPoint>
        </span>
      </Explanation>
      <FigureOneCrop
        bounds={[12, 264, 987, 375]}
        displayWidth={808}
        alt="Figure 1(c). Highlighted 2D tokens attend to fixed regions while the object moves. The memory diagram shows stacking and selection."
      />
      <Explanation heading="Temporal redundancy">
        <span style={{ display: 'grid', gap: 11 }}>
          <RedundancyPoint label="Semantic misalignment">
            Slot shifts hinder cross-frame semantic pooling. This may require matching, motion compensation, or more complex attention.
          </RedundancyPoint>
          <RedundancyPoint label="Memory complexity">
            A fixed-size memory may require extra feature selection or fusion to condense dense 2D features.
          </RedundancyPoint>
        </span>
      </Explanation>
    </div>
  </Sheet>
);

const TokenAggregation: Page = () => (
  <Sheet section="Motivation | 1D latent tokens" title="1D tokens help reuse shared information" source="Zheng et al. · §1, §3.1–3.2, Figure 1(b), (d)">
    <div style={motivationLayout}>
      <FigureOneCrop
        bounds={[501, 43, 501, 220]}
        displayWidth={486}
        alt="Figure 1(b). The GVC1D encoder produces a small set of flexible 1D latent tokens."
      />
      <Explanation heading="Spatial redundancy">
        <span style={{ display: 'grid', gap: 11 }}>
          <RedundancyPoint label="Flexible spatial correspondence">
            Self-attention pools related patches across locations.
          </RedundancyPoint>
          <RedundancyPoint label="Fewer latent tokens">
            256 patch tokens → 32 latents per 256 × 256 window.
          </RedundancyPoint>
        </span>
      </Explanation>
      <FigureOneCrop
        bounds={[12, 646, 987, 431]}
        displayWidth={808}
        alt="Figure 1(d). 1D attention follows related content across positions. Recurrent updates and readout provide long-term context from a fixed-size memory."
      />
      <Explanation heading="Temporal redundancy">
        <span style={{ display: 'grid', gap: 11 }}>
          <RedundancyPoint label="Semantic alignment">
            A token can attend to the same content as it moves across frames.
          </RedundancyPoint>
          <RedundancyPoint label="Fixed-size recurrent memory">
            A Transformer recurrently updates a fixed-size state with decoded tokens. Its readout guides coding of the next frame.
          </RedundancyPoint>
        </span>
      </Explanation>
    </div>
  </Sheet>
);

const MethodDivider: Page = () => (
  <SectionDivider title="Proposed method" question="How does this method work?" />
);

const Framework: Page = () => (
  <Sheet section="Proposed method | Codec architecture" title="Three coding stages share temporal context" source="Zheng et al. · §3.1, Figure 2">
    <PaperFigure
      src={codecFigure}
      alt="For each frame, the encoder produces 1D tokens, entropy coding writes the bitstream, and the decoder reconstructs the frame. All three stages use short- and long-term context."
      height={545}
      label="Input frame → 1D latent encoder → Quantization and arithmetic coding → Generative decoder → Reconstructed frame"
    />
  </Sheet>
);

const Arrow = () => (
  <div aria-hidden="true" style={{ alignSelf: 'center', color: accent, fontSize: 47, fontWeight: 700, textAlign: 'center' }}>→</div>
);

const FigureTwoCrop = ({ bounds, displayWidth, alt }: {
  bounds: [x: number, y: number, width: number, height: number];
  displayWidth: number;
  alt: string;
}) => {
  const [x, y, width, height] = bounds;
  const scale = displayWidth / width;
  return (
    <div style={{ position: 'relative', overflow: 'hidden', width: displayWidth, height: height * scale, flexShrink: 0 }}>
      <img src={codecFigure} alt={alt} style={{ position: 'absolute', left: -x * scale, top: -y * scale, width: 2089 * scale, maxWidth: 'none', height: 'auto' }} />
    </div>
  );
};

const Encoder: Page = () => (
  <Sheet section="Proposed method | 1D latent encoder" title="32 latent tokens per window" source="Zheng et al. · Figure 2 (encoder detail), Eqs. (1)–(3), Table 2">
    <div style={{ display: 'grid', gridTemplateColumns: '610px 1fr', gap: 55, alignItems: 'center' }}>
      <figure style={{ ...panel, margin: 0, padding: '16px 20px', display: 'grid', justifyItems: 'center' }}>
        <FigureTwoCrop bounds={[151, 350, 656, 670]} displayWidth={545} alt="Figure 2 encoder detail. Patch embeddings and learnable latent tokens enter the green local and global Transformer block, which outputs compressed latent tokens." />
      </figure>
      <div style={{ display: 'grid', gap: 23 }}>
        <Explanation heading="256 patch tokens → 32 latents">
          Each 256 × 256 window supplies 256 patch embeddings. Learnable latent slots summarize them using context.
        </Explanation>
        <Explanation heading="Local and global attention">
          Local layers process windows in parallel. A global layer exchanges information between windows.
        </Explanation>
        <p style={{ ...panel, background: mint, color: accent, fontSize: 34, fontWeight: 740, margin: 0, padding: '16px 22px' }}>
          y<sub>t</sub> = Enc(E<sub>t</sub> ⊕ L ⊕ C)
        </p>
      </div>
    </div>
  </Sheet>
);

const EncoderContext: Page = () => (
  <Sheet section="Proposed method | 1D latent encoder" title="Where the encoder gets its context" source="Zheng et al. · §§3.1–3.2, Figure 2 (context model detail)">
    <div style={{ display: 'grid', gridTemplateColumns: '960px 1fr', gap: 43, alignItems: 'center' }}>
      <figure style={{ ...panel, margin: 0, padding: '18px 23px 16px', display: 'grid', justifyItems: 'center' }}>
        <FigureTwoCrop bounds={[526, 9, 704, 298]} displayWidth={908} alt="Figure 2 context model detail. Long-term 1D memory reads out C l. The short-term buffer outputs C s. These sequences are concatenated into C." />
      </figure>
      <div style={{ display: 'grid', gap: 26 }}>
        <Explanation heading="Short-term context Cₛ">
          Reuse the previous frame’s 2D decoder features. Flatten them into a sequence for the encoder.
        </Explanation>
        <Explanation heading="Long-term context Cₗ">
          Learned queries read 1D context tokens from the memory state carried into this frame.
        </Explanation>
      </div>
    </div>
    <div style={{ ...panel, background: mint, color: accent, marginTop: 27, padding: '17px 24px', display: 'flex', alignItems: 'baseline', gap: 29 }}>
      <strong style={{ fontSize: 35, whiteSpace: 'nowrap' }}>C = C<sub>l</sub> ⊕ C<sub>s</sub></strong>
      <p style={{ ...bodyText, fontSize: 31 }}>The encoder, entropy model, and decoder share this context.</p>
    </div>
  </Sheet>
);

const Bitstream: Page = () => (
  <Sheet section="Proposed method | Entropy model and Generative Decoder" title="From tokens to bitstream to frame" source="Zheng et al. · Figure 2 (coding and decoding detail), Eq. (4)">
    <div style={{ display: 'grid', gridTemplateColumns: '960px 1fr', gap: 43, alignItems: 'center' }}>
      <figure style={{ ...panel, margin: 0, padding: '18px 23px 16px', display: 'grid', justifyItems: 'center' }}>
        <FigureTwoCrop bounds={[710, 350, 1268, 670]} displayWidth={908} alt="Figure 2 detail. Quantization and arithmetic encoding produce a bitstream. Arithmetic decoding recovers the latent tokens, which enter the orange Transformer block with mask tokens. A convolution head outputs reconstructed patches." />
        <figcaption style={{ ...caption, marginTop: 12 }}>Q · Quantize  AE · Arithmetic encode  AD · Arithmetic decode</figcaption>
      </figure>
      <div style={{ display: 'grid', gap: 31 }}>
        <Explanation heading="Entropy model">
          The AR Transformer uses earlier tokens and context to predict probabilities for arithmetic coding.
        </Explanation>
        <Explanation heading="Generative decoder">
          After AD recovers ŷ<sub>t</sub>, mask tokens restore the spatial layout. The output head produces RGB in one pass.
        </Explanation>
      </div>
    </div>
  </Sheet>
);

const Memory: Page = () => (
  <Sheet section="Proposed method | Recurrent 1D memory" title="How the Transformer updates 1D memory" source="Zheng et al. · §3.2, Figure 3">
    <div style={{ display: 'grid', gridTemplateColumns: '1000px 1fr', gap: 46, alignItems: 'center' }}>
      <PaperFigure
        src={memoryFigure}
        alt="Original Figure 3. In (a), self-attention and MLP layers process the decoded latents and previous memory tokens. Only the updated memory token outputs are retained. In (b), learnable queries read long-term context."
        height={422}
        label="Figure 3 · (a) State update and (b) long-term context readout"
      />
      <div style={{ display: 'grid', gap: 23 }}>
        <Explanation heading="After decoding frame t">
          Concatenate decoded latents ŷ<sub>t</sub> with S<sub>t−1</sub>. The Transformer mixes them through self-attention and MLP layers.
        </Explanation>
        <Explanation heading="Keep the state outputs">
          Retain only the updated memory tokens. The state stays the same size as it moves to the next frame.
        </Explanation>
      </div>
    </div>
    <div style={{ ...panel, background: mint, padding: '15px 22px', marginTop: 23, display: 'flex', alignItems: 'baseline', gap: 29 }}>
      <strong style={{ color: accent, fontSize: 31, whiteSpace: 'nowrap' }}>
        S<sub>t</sub> = Select<sub>state</sub>(T<sub>update</sub>(ŷ<sub>t</sub> ⊕ S<sub>t−1</sub>))
      </strong>
      <p style={{ ...bodyText, fontSize: 29 }}>Frame t + 1 starts from S<sub>t</sub>.</p>
    </div>
  </Sheet>
);

const TrainingStage = ({ title, reference, children }: { title: string; reference: ReactNode; children: ReactNode }) => (
  <div style={{ ...panel, padding: '26px 26px 22px' }}>
    <h3 style={{ fontSize: 35, margin: 0 }}>{title}</h3>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, height: 107, margin: '9px 0 14px' }}>{reference}</div>
    <p style={{ ...bodyText, fontSize: 30 }}>{children}</p>
  </div>
);

const Training: Page = () => (
  <Sheet section="Proposed method | Training strategy" title="Training adds rate, then longer-range context" source="Zheng et al. · §4.1, Appendix A · Module details from Figure 2">
    <div style={{ ...panel, background: mint, padding: '23px 33px', display: 'grid', gridTemplateColumns: '395px 1fr', alignItems: 'center', gap: 32 }}>
      <div style={{ fontSize: 67, lineHeight: 1.12, fontWeight: 780, color: accent }}>ℒ = R + λD</div>
      <p style={{ ...bodyText, fontSize: 31 }}>
        <strong>R</strong> is the coding cost. <strong>D</strong> combines L2, LPIPS, and adversarial loss.
      </p>
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 61px 1fr 61px 1fr', marginTop: 34 }}>
      <TrainingStage title="1. Learn reconstruction" reference={<>
        <FigureTwoCrop bounds={[500, 368, 157, 33]} displayWidth={170} alt="Figure 2 encoder block label." />
        <FigureTwoCrop bounds={[1450, 368, 165, 33]} displayWidth={179} alt="Figure 2 decoder block label." />
      </>}>
        Start from TA-TiTok weights. Train the encoder and decoder with D.
      </TrainingStage>
      <Arrow />
      <TrainingStage title="2. Optimize bitrate" reference={
        <FigureTwoCrop bounds={[866, 504, 247, 50]} displayWidth={227} alt="Figure 2 entropy model." />
      }>
        Add the entropy model. Optimize R + λD on longer clips.
      </TrainingStage>
      <Arrow />
      <TrainingStage title="3. Add longer context" reference={
        <FigureTwoCrop bounds={[552, 77, 220, 119]} displayWidth={174} alt="Figure 2 long-term 1D memory." />
      }>
        Add global attention, then 1D memory. Fine-tune across resolutions.
      </TrainingStage>
    </div>
  </Sheet>
);

const ContributionsDivider: Page = () => (
  <SectionDivider title="Main contributions" question="What are the key innovations?" />
);

const Attention: Page = () => (
  <Sheet section="Contribution 1 | Semantic 1D representation" title="1D tokens adapt to motion and new content" source="Zheng et al. · §1–2, §3.3, Figures 4–5">
    <p style={{ ...bodyText, fontSize: 32, marginBottom: 23 }}>
      GVC1D adapts TiTok and TA-TiTok’s image tokenization to conditional video compression.
    </p>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 35 }}>
      <div>
        <PaperFigure src={motionFigure} alt="Token 19 attends to the horse's left foreleg in both frames 481 and 501." height={326} label="Figure 4 · Object motion, frames 481 → 501" />
        <p style={{ ...bodyText, marginTop: 15, fontSize: 32 }}>Token 19 stays focused on the horse’s left foreleg as it moves.</p>
      </div>
      <div>
        <PaperFigure src={newContentFigure} alt="As a rabbit appears in frames 6, 21, and 36, token 4 shifts its attention from the background to the rabbit." height={326} label="Figure 5 · New content, frames 6 → 21 → 36" />
        <p style={{ ...bodyText, marginTop: 15, fontSize: 32 }}>Token 4 shifts from the background to the rabbit as it appears.</p>
      </div>
    </div>
    <p style={{ ...caption, borderLeft: '4px solid ' + accent, paddingLeft: 15, marginTop: 18 }}>The figures show attention to semantic regions. Object tracking requires a separate evaluation.</p>
  </Sheet>
);

const studyCell: CSSProperties = {
  borderTop: '1px solid ' + rule,
  padding: '13px 21px',
  textAlign: 'right',
};

const StudyTable = ({ label, columns, children }: {
  label: string;
  columns: ReactNode;
  children: ReactNode;
}) => (
  <table aria-label={label} style={{
    width: '100%', background: white, borderCollapse: 'collapse', borderBottom: '1px solid ' + rule,
    fontSize: 29, lineHeight: 1.35, fontVariantNumeric: 'tabular-nums',
  }}>
    <thead><tr>{columns}</tr></thead>
    <tbody>{children}</tbody>
  </table>
);

const StudyHeading = ({ children, left = false }: { children: ReactNode; left?: boolean }) => (
  <th scope="col" style={{ ...studyCell, textAlign: left ? 'left' : 'right', color: muted, fontSize: 26 }}>{children}</th>
);

const StudyValue = ({ children, left = false }: { children: ReactNode; left?: boolean }) => (
  <td style={{ ...studyCell, textAlign: left ? 'left' : 'right' }}>{children}</td>
);

const StudyRow = ({ label, children, highlight = false }: {
  label: string;
  children: ReactNode;
  highlight?: boolean;
}) => (
  <tr style={{ background: highlight ? mint : white, color: highlight ? accent : ink, fontWeight: highlight ? 750 : 500 }}>
    <th scope="row" style={{ ...studyCell, textAlign: 'left', fontWeight: 750 }}>{label}</th>
    {children}
  </tr>
);

const MemoryAblation: Page = () => (
  <Sheet section="Contribution 2 | Efficient long-term memory" title="1D memory uses fewer bits than 2D memory" source="Zheng et al. · §4.3, Table 3">
    <p style={{ ...caption, marginBottom: 20 }}>LPIPS BD-rate relative to the full GVC1D model (0%). Lower is better.</p>
    <StudyTable label="Entropy modeling and memory ablation" columns={<>
      <StudyHeading left>Model variant</StudyHeading>
      <StudyHeading>HEVC-B</StudyHeading>
      <StudyHeading>UVG</StudyHeading>
      <StudyHeading>MCL-JCV</StudyHeading>
    </>}>
      <StudyRow label="Non-AR · no long-term memory"><StudyValue>+67.8%</StudyValue><StudyValue>+67.4%</StudyValue><StudyValue>+41.8%</StudyValue></StudyRow>
      <StudyRow label="AR · no long-term memory"><StudyValue>+20.1%</StudyValue><StudyValue>+40.6%</StudyValue><StudyValue>+24.2%</StudyValue></StudyRow>
      <StudyRow label="AR + 2D memory"><StudyValue>+11.5%</StudyValue><StudyValue>+16.8%</StudyValue><StudyValue>+7.3%</StudyValue></StudyRow>
      <StudyRow label="AR + 1D memory (GVC1D)" highlight><StudyValue>0.0%</StudyValue><StudyValue>0.0%</StudyValue><StudyValue>0.0%</StudyValue></StudyRow>
    </StudyTable>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 35, marginTop: 26 }}>
      <Explanation heading="Entropy model"><span style={{ fontSize: 30 }}>Autoregression exploits dependencies between tokens.</span></Explanation>
      <Explanation heading="Long-term context"><span style={{ fontSize: 30 }}>Adding memory lowers bitrate across all three datasets.</span></Explanation>
      <Explanation heading="Memory representation"><span style={{ fontSize: 30 }}>1D memory lowers BD-rate versus the paper’s 2D variant.</span></Explanation>
    </div>
  </Sheet>
);

const TokenAblation: Page = () => (
  <Sheet section="Ablation | Token count and channel dimension" title="The shape of the latent matters" source="Zheng et al. · §4.3, Table 2">
    <p style={{ ...caption, marginBottom: 20 }}>HEVC-B · LPIPS BD-rate relative to 32 × 16. Lower is better.</p>
    <div style={{ display: 'grid', gridTemplateColumns: '960px 1fr', gap: 52, alignItems: 'center' }}>
      <StudyTable label="HEVC-B token configuration ablation" columns={<>
        <StudyHeading left>Tokens × channels</StudyHeading>
        <StudyHeading>Scalars per window</StudyHeading>
        <StudyHeading>BD-rate</StudyHeading>
      </>}>
        <StudyRow label="16 × 32"><StudyValue>512</StudyValue><StudyValue>+41.7%</StudyValue></StudyRow>
        <StudyRow label="16 × 64"><StudyValue>1,024</StudyValue><StudyValue>+20.1%</StudyValue></StudyRow>
        <StudyRow label="32 × 16" highlight><StudyValue>512</StudyValue><StudyValue>0.0%</StudyValue></StudyRow>
        <StudyRow label="32 × 32"><StudyValue>1,024</StudyValue><StudyValue>+14.2%</StudyValue></StudyRow>
        <StudyRow label="64 × 16"><StudyValue>1,024</StudyValue><StudyValue>+24.2%</StudyValue></StudyRow>
      </StudyTable>
      <div style={{ ...panel, background: mint, padding: '35px 34px' }}>
        <h3 style={{ fontSize: 37, margin: '0 0 16px', color: accent }}>Same scalar count</h3>
        <p style={{ ...bodyText, fontSize: 31 }}>At 512 scalars per window, 32 × 16 achieves a lower BD-rate than 16 × 32.</p>
        <p style={{ ...caption, marginTop: 16 }}>GVC1D adopts 32 tokens with 16 channels each.</p>
      </div>
    </div>
  </Sheet>
);

const Evaluation: Page = () => (
  <Sheet section="Contribution 3 | Experimental setup" title="How the paper measures compression quality" source="Zheng et al. · §4.1, Appendices B–C">
    <div style={{ display: 'grid', gridTemplateColumns: '545px 1fr', gap: 42, alignItems: 'start' }}>
      <div style={{ ...panel, padding: '27px 29px' }}>
        <h3 style={{ fontSize: 38, margin: '0 0 25px' }}>Test protocol</h3>
        <Explanation heading="Datasets"><span style={{ fontSize: 30 }}>HEVC-B, UVG, MCL-JCV</span></Explanation>
        <div style={{ marginTop: 23 }}><Explanation heading="Evaluation"><span style={{ fontSize: 30 }}>96 frames per sequence · RGB</span></Explanation></div>
        <div style={{ marginTop: 23 }}><Explanation heading="Coding"><span style={{ fontSize: 30 }}>Low-delay · intra-period = −1</span></Explanation></div>
      </div>
      <StudyTable label="Evaluation metrics and preferred direction" columns={<>
        <StudyHeading left>Metric</StudyHeading>
        <StudyHeading left>What it measures</StudyHeading>
        <StudyHeading>Better</StudyHeading>
      </>}>
        <StudyRow label="BPP"><StudyValue left>Bits per pixel</StudyValue><StudyValue>↓</StudyValue></StudyRow>
        <StudyRow label="PSNR"><StudyValue left>Pixel-level fidelity</StudyValue><StudyValue>↑</StudyValue></StudyRow>
        <StudyRow label="MS-SSIM"><StudyValue left>Multiscale structural similarity</StudyValue><StudyValue>↑</StudyValue></StudyRow>
        <StudyRow label="LPIPS"><StudyValue left>Perceptual feature distance</StudyValue><StudyValue>↓</StudyValue></StudyRow>
        <StudyRow label="DISTS"><StudyValue left>Differences in structure and texture</StudyValue><StudyValue>↓</StudyValue></StudyRow>
        <StudyRow label="FID / KID"><StudyValue left>Feature distribution distance</StudyValue><StudyValue>↓</StudyValue></StudyRow>
        <StudyRow label="FloLPIPS"><StudyValue left>Flow-guided temporal perceptual difference</StudyValue><StudyValue>↓</StudyValue></StudyRow>
      </StudyTable>
    </div>
  </Sheet>
);

const Results: Page = () => (
  <Sheet section="Contribution 3 | Perceptual compression" title="GVC1D needs fewer bits at matched quality" source="Zheng et al. · §4.2, Table 1">
    <p style={{ ...caption, marginBottom: 22 }}>BD-rate relative to GLC-Video (0%), averaged over the shared quality range.</p>
    <StudyTable label="BD-rate relative to GLC-Video across perceptual and fidelity metrics" columns={<>
      <StudyHeading left>Dataset</StudyHeading>
      <StudyHeading>LPIPS</StudyHeading>
      <StudyHeading>DISTS</StudyHeading>
      <StudyHeading>PSNR</StudyHeading>
      <StudyHeading>MS-SSIM</StudyHeading>
    </>}>
      <StudyRow label="HEVC-B" highlight><StudyValue>−60.4%</StudyValue><StudyValue>−68.8%</StudyValue><StudyValue>−53.8%</StudyValue><StudyValue>−45.1%</StudyValue></StudyRow>
      <StudyRow label="UVG"><StudyValue>−66.0%</StudyValue><StudyValue>−47.9%</StudyValue><StudyValue>−62.5%</StudyValue><StudyValue>−45.8%</StudyValue></StudyRow>
      <StudyRow label="MCL-JCV"><StudyValue>−62.1%</StudyValue><StudyValue>−61.5%</StudyValue><StudyValue>−54.7%</StudyValue><StudyValue>−33.0%</StudyValue></StudyRow>
    </StudyTable>
    <div style={{ ...panel, borderLeft: '5px solid ' + accent, padding: '27px 33px', marginTop: 37 }}>
      <h3 style={{ fontSize: 37, margin: '0 0 9px', color: accent }}>Reading the −60.4% result</h3>
      <p style={{ ...bodyText, fontSize: 32 }}>On HEVC-B, GVC1D uses 60.4% less bitrate on average than GLC-Video at matched LPIPS, over their shared quality range.</p>
    </div>
  </Sheet>
);

const RateDistortionCurves: Page = () => (
  <Sheet section="Contribution 3 | Rate–distortion curves" title="GVC1D leads on LPIPS and DISTS" source="Zheng et al. · §4.2, Figure 6, Appendix B.2">
    <div style={{ display: 'grid', gridTemplateColumns: '1080px 1fr', gap: 43, alignItems: 'center' }}>
      <PaperFigure src={rateDistortionFigure} alt="Original Figure 6. Across HEVC-B, UVG, and MCL-JCV, the red GVC1D curves are lower and farther left for LPIPS and DISTS." height={545} label="Figure 6 · LPIPS (top) and DISTS (bottom). GVC1D is red." />
      <div style={{ display: 'grid', gap: 24 }}>
        <Explanation heading="At the same bitrate"><span style={{ fontSize: 31 }}>Read vertically. Lower LPIPS or DISTS means better perceptual quality.</span></Explanation>
        <Explanation heading="At the same quality"><span style={{ fontSize: 31 }}>Read horizontally. Farther left means fewer bits per pixel.</span></Explanation>
        <p style={{ ...caption, borderLeft: '4px solid ' + accent, paddingLeft: 15 }}>Some distortion-oriented codecs achieve higher PSNR in the paper’s fidelity comparison.</p>
      </div>
    </div>
  </Sheet>
);

const TemporalResults: Page = () => (
  <Sheet section="Contribution 3 | Temporal consistency" title="Better perceptual consistency across frames" source="Zheng et al. · Appendix C, Figures 11 and 13">
    <div style={{ display: 'grid', gridTemplateColumns: '1040px 1fr', gap: 35, alignItems: 'start' }}>
      <div>
        <PaperFigure src={temporalRateFigure} alt="Figure 11. GVC1D's red FloLPIPS curves lie below the comparison curves on the three test datasets." height={275} label="Figure 11 · FloLPIPS vs. bitrate. Lower is better." />
        <p style={{ ...bodyText, fontSize: 32, marginTop: 23 }}>GVC1D scores lower on FloLPIPS across the tested datasets, indicating better temporal perceptual consistency.</p>
      </div>
      <div>
        <PaperFigure src={temporalFramesFigure} alt="Crop of Figure 13 showing GLC-Video and GVC1D at three times as a ball passes a railing." height={313} label="Figure 13 · GLC-Video (top) and GVC1D (bottom)" />
        <p style={{ ...bodyText, fontSize: 31, marginTop: 23 }}>The railing stays visually consistent as the ball moves.</p>
      </div>
    </div>
  </Sheet>
);

const LimitationsDivider: Page = () => (
  <SectionDivider
    title="Advantages and limitations"
    question="What are the strengths, weaknesses, or potential improvements of this method?"
  />
);

const Conclusion: Page = () => (
  <Sheet
    section="Advantages and limitations"
    title="1D latents improve perceptual compression"
    source={
      <span>
        Zheng et al. · §4.4, §5, Appendix B ·{' '}
        <a style={{ color: accent }} href="https://arxiv.org/abs/2603.15302v1" target="_blank" rel="noreferrer">Paper</a>
        <span aria-hidden="true"> · </span>
        <a style={{ color: accent }} href="https://gvc1d.github.io/" target="_blank" rel="noreferrer">Project page</a>
      </span>
    }
  >
    <p style={{ ...bodyText, background: mint, borderLeft: '5px solid ' + accent, fontWeight: 730, padding: '25px 30px' }}>
      1D tokens combine information within each frame. Fixed-size recurrent memory lets the codec reuse it across frames.
    </p>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 29, marginTop: 37 }}>
      <CodecCard name="Fidelity" examples="Perceptual quality and pixel fidelity" description="Plausible textures can differ from the source. Some distortion-oriented codecs score higher on PSNR." />
      <CodecCard name="Throughput" examples="A100 · FP16 · 1080p" description="Encoding runs at 3.82 FPS and decoding at 4.83 FPS, below real-time playback at 30 FPS." />
      <CodecCard name="Deployment" examples="Fixed at 32 tokens per window" description="Memory retention over longer clips, random access, and error resilience still need evaluation." />
    </div>
    <p style={{ ...caption, marginTop: 27 }}>The paper identifies lossless compression as future work.</p>
  </Sheet>
);

const ExperimentDivider: Page = () => (
  <SectionDivider
    title="Experimental Results"
    question="How do the codecs compare at similar bitrates?"
  />
);

type TestSequence = 'TestSeq1' | 'TestSeq2' | 'TestSeq3';
type TestCodec = 'GVC1D' | 'HEVC' | 'VVC';

const experimentRuns = summaryCsv.trim().split(/\r?\n/).slice(1).filter((line) => line.trim()).map((line) => {
  const [sequence, codec, , bitrate, delta, , , msssim, lpips] = line.split(',');
  return {
    sequence: sequence as TestSequence,
    codec: codec as TestCodec,
    bitrate: Number(bitrate),
    delta: Number(delta),
    msssim: Number(msssim),
    lpips: Number(lpips),
  };
});

const experimentRun = (sequence: TestSequence, codec: TestCodec) => {
  const run = experimentRuns.find((entry) => entry.sequence === sequence && entry.codec === codec);
  if (!run) throw new Error('Missing operating point for ' + sequence + ' / ' + codec);
  return run;
};

const largestRateGap = Math.max(...experimentRuns.map((run) => Math.abs(run.delta)));

const SequenceRates = ({ sequence }: { sequence: TestSequence }) => (
  <StudyRow label={sequence}>
    <StudyValue><span style={{ color: '#000' }}>{experimentRun(sequence, 'GVC1D').bitrate.toFixed(2)}</span></StudyValue>
    <StudyValue><span style={{ color: '#000' }}>{experimentRun(sequence, 'HEVC').bitrate.toFixed(2)}</span></StudyValue>
    <StudyValue><span style={{ color: '#000' }}>{experimentRun(sequence, 'VVC').bitrate.toFixed(2)}</span></StudyValue>
  </StudyRow>
);

const ExperimentSetup: Page = () => (
  <Sheet section="Experimental Results" title="Codec comparison at similar bitrates" source="Local results · sources/summary.csv · Paper protocol · Zheng et al. §4.1, Appendix B.1">
    <div style={{ display: 'grid', gridTemplateColumns: '590px 1fr', gap: 42, alignItems: 'start' }}>
      <div style={{ display: 'grid', gap: 24 }}>
        <Explanation heading="3 sequences × 3 codecs">Compare three codecs at one operating point each per sequence.</Explanation>
        <Explanation heading="Quality metrics">LPIPS measures perceptual distance. MS-SSIM measures structural similarity.</Explanation>
      </div>
      <div>
        <h3 style={{ fontSize: 36, margin: '0 0 15px' }}>Bitrate (kbps)</h3>
        <StudyTable label="Bitrate by test sequence and codec" columns={<>
          <StudyHeading left>Sequence</StudyHeading>
          <StudyHeading>GVC1D</StudyHeading><StudyHeading>HEVC</StudyHeading><StudyHeading>VVC</StudyHeading>
        </>}>
          <SequenceRates sequence="TestSeq1" />
          <SequenceRates sequence="TestSeq2" />
          <SequenceRates sequence="TestSeq3" />
        </StudyTable>
        <p style={{ ...caption, marginTop: 15 }}>Each baseline is within {Math.ceil(largestRateGap * 100) / 100}% of the GVC1D rate for the same clip.</p>
      </div>
    </div>
    <div style={{ borderTop: '1px solid ' + rule, paddingTop: 20, marginTop: 35 }}>
      <p style={caption}><strong style={{ color: ink }}>Paper protocol for reference</strong> · HEVC-B, UVG, MCL-JCV · RGB · 96 frames · low delay</p>
    </div>
  </Sheet>
);

const codecColors: Record<TestCodec, string> = {
  GVC1D: accent,
  HEVC: '#8b9bad',
  VVC: '#405771',
};

const CodecKey = ({ codec }: { codec: TestCodec }) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
    <span aria-hidden="true" style={{ width: 18, height: 18, borderRadius: 4, background: codecColors[codec] }} />
    {codec}
  </span>
);

type QualityMetric = 'lpips' | 'msssim';

const metricScoreStyle = (run: (typeof experimentRuns)[number], metric: QualityMetric): CSSProperties => {
  const scores = experimentRuns.filter((entry) => entry.sequence === run.sequence).map((entry) => entry[metric]);
  const best = metric === 'msssim' ? Math.max(...scores) : Math.min(...scores);
  return run[metric] === best ? { color: accent, fontWeight: 750 } : { color: '#000' };
};

const MetricBar = ({ sequence, codec, metric }: { sequence: TestSequence; codec: TestCodec; metric: QualityMetric }) => {
  const run = experimentRun(sequence, codec);
  const value = run[metric];
  return (
    <div role="img" aria-label={codec + ' ' + value.toFixed(3)} style={{ display: 'grid', gridTemplateColumns: '1fr 67px', gap: 11, alignItems: 'center' }}>
      <div aria-hidden="true" style={{ background: '#eef2f6', height: 14, borderRadius: 3 }}>
        <div style={{ background: codecColors[codec], width: value * 100 + '%', height: '100%', borderRadius: 3 }} />
      </div>
      <span aria-hidden="true" style={{ fontSize: 25, lineHeight: 1.15, textAlign: 'right', fontVariantNumeric: 'tabular-nums', ...metricScoreStyle(run, metric) }}>
        {value.toFixed(3)}
      </span>
    </div>
  );
};

const MetricGroup = ({ sequence, metric }: { sequence: TestSequence; metric: QualityMetric }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '128px 1fr', alignItems: 'center', padding: '9px 0', borderTop: '1px solid ' + rule }}>
    <strong style={{ fontSize: 25 }}>{sequence}</strong>
    <div style={{ display: 'grid', gap: 4 }}>
      <MetricBar sequence={sequence} codec="GVC1D" metric={metric} />
      <MetricBar sequence={sequence} codec="HEVC" metric={metric} />
      <MetricBar sequence={sequence} codec="VVC" metric={metric} />
    </div>
  </div>
);

const ExperimentMetric = ({ metric, title, direction }: { metric: QualityMetric; title: string; direction: string }) => (
  <section aria-label={title + ' · ' + direction + ' · bar axis 0 to 1'} style={{ ...panel, padding: '20px 25px' }}>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 18, marginBottom: 12 }}>
      <h3 style={{ fontSize: 38, lineHeight: 1.2, margin: 0 }}>{title}</h3><p style={caption}>{direction}</p>
    </div>
    <MetricGroup sequence="TestSeq1" metric={metric} />
    <MetricGroup sequence="TestSeq2" metric={metric} />
    <MetricGroup sequence="TestSeq3" metric={metric} />
    <div aria-hidden="true" style={{ display: 'flex', justifyContent: 'space-between', margin: '2px 78px 0 128px', color: '#000', fontSize: 22 }}>
      <span>0</span><span>0.5</span><span>1.0</span>
    </div>
  </section>
);

const ExperimentResults: Page = () => (
  <Sheet section="Experimental Results" title="Lower LPIPS at a cost in MS-SSIM" source="Local results · sources/summary.csv · One operating point per sequence and codec">
    <div aria-label="Codec legend" style={{ display: 'flex', gap: 32, marginBottom: 12, fontSize: 26, fontWeight: 700 }}>
      <CodecKey codec="GVC1D" /><CodecKey codec="HEVC" /><CodecKey codec="VVC" />
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
      <ExperimentMetric metric="lpips" title="LPIPS" direction="↓ Lower is better" />
      <ExperimentMetric metric="msssim" title="MS-SSIM" direction="↑ Higher is better" />
    </div>
    <p style={{ ...bodyText, fontSize: 30, marginTop: 20 }}>
      GVC1D has lower scores on both metrics across all three clips. TestSeq2 shows the largest LPIPS gap.
    </p>
  </Sheet>
);

const experimentDemos = {
  TestSeq1: { codec: 'HEVC', src: seq1Demo, poster: seq1Poster, detail: 'Compare the ship’s rigging and the patterned border.' },
  TestSeq2: { codec: 'VVC', src: seq2Demo, poster: seq2Poster, detail: 'Watch the thin branches and stone embankment as the pedestrian moves.' },
  TestSeq3: { codec: 'VVC', src: seq3Demo, poster: seq3Poster, detail: 'Compare the lettering on the poster behind the speakers.' },
} satisfies Record<TestSequence, { codec: TestCodec; src: string; poster: string; detail: string }>;

const DemoButton = ({ sequence, selected, onSelect }: { sequence: TestSequence; selected: boolean; onSelect: (sequence: TestSequence) => void }) => (
  <button type="button" aria-pressed={selected} onClick={() => onSelect(sequence)} style={{
    ...panel, background: selected ? mint : white, borderColor: selected ? accent : rule,
    color: selected ? accent : ink, font: 'inherit', fontSize: 25, fontWeight: 720, padding: '9px 21px', cursor: 'pointer',
  }}>
    {sequence} · vs {experimentDemos[sequence].codec}
  </button>
);

const DemoMetrics = ({ sequence, codec }: { sequence: TestSequence; codec: TestCodec }) => {
  const run = experimentRun(sequence, codec);
  return (
    <div style={{ textAlign: 'center', fontSize: 25, color: ink, fontVariantNumeric: 'tabular-nums' }}>
      <strong style={{ color: codec === 'GVC1D' ? accent : ink }}>{codec}</strong>
      <span> · {run.bitrate.toFixed(2)} kbps · LPIPS {run.lpips.toFixed(3)} · MS-SSIM {run.msssim.toFixed(3)}</span>
    </div>
  );
};

const ExperimentDemos: Page = () => {
  const [sequence, setSequence] = useState<TestSequence>('TestSeq1');
  const demo = experimentDemos[sequence];
  return (
    <Sheet section="Experimental Results" title="Side-by-side video comparisons" source="Local demos · sources/demo · Metrics from sources/summary.csv">
      <div role="group" aria-label="Choose a comparison video" style={{ display: 'flex', gap: 15, marginBottom: 13 }}>
        <DemoButton sequence="TestSeq1" selected={sequence === 'TestSeq1'} onSelect={setSequence} />
        <DemoButton sequence="TestSeq2" selected={sequence === 'TestSeq2'} onSelect={setSequence} />
        <DemoButton sequence="TestSeq3" selected={sequence === 'TestSeq3'} onSelect={setSequence} />
      </div>
      <div style={{ width: 1600, margin: '0 auto' }}>
        <video
          key={sequence}
          src={demo.src}
          poster={demo.poster}
          aria-label={sequence + ' · GVC1D versus ' + demo.codec}
          controls
          loop
          muted
          playsInline
          preload="metadata"
          style={{ display: 'block', width: '100%', height: 450, borderRadius: 10, background: '#112844', objectFit: 'contain' }}
        />
        <div aria-live="polite" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', marginTop: 12 }}>
          <DemoMetrics sequence={sequence} codec="GVC1D" />
          <DemoMetrics sequence={sequence} codec={demo.codec} />
        </div>
        <p style={{ ...caption, textAlign: 'center', marginTop: 6 }}>{demo.detail}</p>
      </div>
    </Sheet>
  );
};

const DiscussionDivider: Page = () => (
  <SectionDivider title="Discussion" question="What do the scores and reconstructed details tell us?" />
);

const ExperimentDiscussion: Page = () => {
  const vvc = experimentRun('TestSeq2', 'VVC');
  const gvc1d = experimentRun('TestSeq2', 'GVC1D');
  return (
    <Sheet
      section="Discussion"
      title="The fidelity–perception trade-off"
      source={
        <span>
          Local QP4 runs ·{' '}
          <a style={{ color: accent }} href="https://arxiv.org/html/2603.15302v1#A2.SS2" target="_blank" rel="noreferrer">Zheng et al., App. B.2</a>
        </span>
      }
    >
      <p style={{ ...bodyText, marginBottom: 32 }}>
        At similar bitrates, GVC1D QP4 has lower LPIPS and lower MS-SSIM than VVC on all three clips.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: '780px minmax(0, 1fr)', gap: 52, alignItems: 'start' }}>
        <section>
          <h3 style={{ fontSize: 35, margin: '0 0 13px' }}>TestSeq2</h3>
          <StudyTable label="ParkRun scores at similar bitrates" columns={<>
            <StudyHeading left>Metric</StudyHeading>
            <StudyHeading>VVC</StudyHeading>
            <StudyHeading>GVC1D QP4</StudyHeading>
          </>}>
            <StudyRow label="LPIPS ↓">
              <StudyValue><span style={metricScoreStyle(vvc, 'lpips')}>{vvc.lpips.toFixed(3)}</span></StudyValue>
              <StudyValue><span style={metricScoreStyle(gvc1d, 'lpips')}>{gvc1d.lpips.toFixed(3)}</span></StudyValue>
            </StudyRow>
            <StudyRow label="MS-SSIM ↑">
              <StudyValue><span style={metricScoreStyle(vvc, 'msssim')}>{vvc.msssim.toFixed(3)}</span></StudyValue>
              <StudyValue><span style={metricScoreStyle(gvc1d, 'msssim')}>{gvc1d.msssim.toFixed(3)}</span></StudyValue>
            </StudyRow>
          </StudyTable>
          <p style={{ ...caption, marginTop: 15 }}>
            VVC {vvc.bitrate.toFixed(2)} kbps · GVC1D QP4 {gvc1d.bitrate.toFixed(2)} kbps
          </p>
        </section>
        <div style={{ display: 'grid', gap: 24 }}>
          <Explanation heading="Consistent with the paper">
            Better perceptual similarity can come with lower structural fidelity.
          </Explanation>
          <Explanation heading="Where artifacts can appear">
            In regions with many fine details, the decoder can produce plausible contours that differ from the source.
          </Explanation>
        </div>
      </div>
    </Sheet>
  );
};

const UmbrellaCrop = ({ label, left }: { label: string; left: number }) => {
  const displayWidth = 395;
  const scale = displayWidth / 504;
  return (
    <div>
      <strong style={{ display: 'block', fontSize: 25, marginBottom: 6 }}>{label}</strong>
      <div style={{ position: 'relative', width: displayWidth, height: 300 * scale, overflow: 'hidden', borderRadius: 8 }}>
        <img
          src={parkrunUmbrellaEdge}
          alt={label + ' umbrella rim at ParkRun frame 110, with the right edge marked by an arrow'}
          style={{ position: 'absolute', width: 1920 * scale, maxWidth: 'none', top: -645 * scale, left: -left * scale }}
        />
      </div>
    </div>
  );
};

const ExperimentArtifacts: Page = () => (
  <Sheet
    section="Discussion"
    title="Fine details shift in space and time"
    source={
      <span>
        Local QP4 runs · ParkRun ·{' '}
        <a style={{ color: accent }} href="https://chigland.github.io/SGVC/assets/figures/qualitative-comparison.pdf" target="_blank" rel="noreferrer">Related SGVC crops</a>
      </span>
    }
  >
    <div style={{ display: 'grid', gridTemplateColumns: '820px minmax(0, 1fr)', gap: '20px 48px', alignItems: 'center' }}>
      <img
        src={parkrunBranchMotion}
        alt="Camera-aligned ParkRun crops at quarter speed. The orange box shows the same branch tip in ground truth and the GVC1D QP4 reconstruction."
        width={852}
        height={345}
        style={{ display: 'block', width: '100%', height: 'auto', borderRadius: 8 }}
      />
      <Explanation heading="Across frames · Branch tip">
        Both views use the same camera alignment. In the orange box, the reconstructed branch changes shape and position more than the original.
      </Explanation>
      <div style={{ display: 'flex', gap: 16 }}>
        <UmbrellaCrop label="Ground truth" left={326} />
        <UmbrellaCrop label="GVC1D QP4" left={1134} />
      </div>
      <Explanation heading="Within frame 110 · Umbrella rim">
        The reconstructed rim is rounder and its right edge sits lower than in the original.
      </Explanation>
    </div>
  </Sheet>
);

const ExperimentConclusion: Page = () => (
  <Sheet
    section="Conclusion"
    title="Conclusion"
    source={
      <span>
        <a style={{ color: accent }} href="https://arxiv.org/html/2603.15302v1" target="_blank" rel="noreferrer">Zheng et al., §§3.1–3.2 and §4.2</a>
        {' · Local QP4 runs'}
      </span>
    }
  >
    <p style={{ ...bodyText, fontSize: 42, fontWeight: 730, maxWidth: 1400, marginBottom: 48 }}>
      GVC1D uses a learned decoder and compact 1D tokens to reduce the bits needed for perceptual quality.
    </p>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 36 }}>
      <Explanation heading="Decoder prior">
        Reconstruct plausible details from the latents, so fewer details need to be coded explicitly.
      </Explanation>
      <Explanation heading="Spatial redundancy">
        Summarize 256 patch embeddings with 32 flexible tokens per 256 × 256 window.
      </Explanation>
      <Explanation heading="Temporal redundancy">
        Reuse recent decoder features and long-term 1D memory across frames.
      </Explanation>
    </div>
    <p style={{ ...bodyText, fontSize: 30, background: mint, borderLeft: '5px solid ' + accent, marginTop: 45, padding: '19px 25px', fontWeight: 700 }}>
      Plausible details can shift from the source within a frame and across frames.
    </p>
  </Sheet>
);

const experimentCell: CSSProperties = { borderTop: '1px solid ' + rule, padding: '8px 16px', textAlign: 'right' };

const ExperimentDataRow = ({ sequence, codec, first = false }: { sequence: TestSequence; codec: TestCodec; first?: boolean }) => {
  const run = experimentRun(sequence, codec);
  return (
    <tr>
      {first && <th scope="rowgroup" rowSpan={3} style={{ ...experimentCell, textAlign: 'left', verticalAlign: 'middle', background: '#edf3f8' }}>{sequence}</th>}
      <th scope="row" style={{ ...experimentCell, textAlign: 'left', fontWeight: 700 }}>{codec}</th>
      <td style={experimentCell}>{run.bitrate.toFixed(3)}</td>
      <td style={experimentCell}>{run.delta > 0 ? '+' : ''}{run.delta.toFixed(3)}</td>
      <td style={{ ...experimentCell, ...metricScoreStyle(run, 'msssim') }}>{run.msssim.toFixed(6)}</td>
      <td style={{ ...experimentCell, ...metricScoreStyle(run, 'lpips') }}>{run.lpips.toFixed(6)}</td>
    </tr>
  );
};

const ExperimentDataGroup = ({ sequence }: { sequence: TestSequence }) => (
  <tbody>
    <ExperimentDataRow sequence={sequence} codec="GVC1D" first />
    <ExperimentDataRow sequence={sequence} codec="HEVC" />
    <ExperimentDataRow sequence={sequence} codec="VVC" />
  </tbody>
);

const ExperimentData: Page = () => (
  <Sheet
    section="Experimental Data · Reference only"
    title="Raw experimental data"
    source={null}
  >
    <table aria-label="Raw operating points by sequence and codec" style={{ width: '100%', background: white, color: '#000', borderCollapse: 'collapse', borderBottom: '1px solid ' + rule, fontSize: 28, lineHeight: 1.2, fontVariantNumeric: 'tabular-nums' }}>
      <thead style={{ color: muted, fontSize: 24 }}>
        <tr>
          <th scope="col" style={{ ...experimentCell, textAlign: 'left' }}>Sequence</th>
          <th scope="col" style={{ ...experimentCell, textAlign: 'left' }}>Codec</th>
          <th scope="col" style={experimentCell}>Bitrate (kbps)</th>
          <th scope="col" style={experimentCell}>Δ bitrate (%)</th>
          <th scope="col" style={experimentCell}>MS-SSIM</th>
          <th scope="col" style={experimentCell}>LPIPS</th>
        </tr>
      </thead>
      <ExperimentDataGroup sequence="TestSeq1" />
      <ExperimentDataGroup sequence="TestSeq2" />
      <ExperimentDataGroup sequence="TestSeq3" />
    </table>
    <p style={{ ...caption, marginTop: 15 }}>
      Δ bitrate is relative to GVC1D on the same sequence. Green marks the best score for each metric within that sequence. Y-PSNR was not supplied.
    </p>
  </Sheet>
);

export const notes: (string | undefined)[] = [
  undefined,
  "先從一個問題開始。如果影片的碼率很低，我們該把有限的位元花在哪些資訊上？",
  "看這三張草地示意圖。位元很少時，逐像素最佳化容易把草葉平均成一片。生成式 decoder 可以用學到的先驗補出清楚的草葉，但位置可能和原圖不同。這就是感知品質和保真度之間的取捨。",
  "先看上圖。兩塊相似的天空，在 2D grid 裡還是各占一格。再看下圖，同一個物體移動時，資訊會落到不同格子，跨幀整合就更難。如果把每幀的格子都存起來，記憶體也會跟著影片長度成長。",
  "GVC1D 讓可學習的 1D tokens 透過 attention 彙整不同位置的資訊。同一幀裡，相似的 patches 可以共用較少的 tokens。跨幀時，模型再把這些資訊整合進固定大小的 memory，供下一幀使用。",
  "接下來沿著一張影格走完整個編解碼流程，看看 1D tokens 和時間 context 各在哪裡發揮作用。",
  "先從圖 2 左邊看。Encoder 把目前影格壓成 1D tokens，經量化與算術編碼寫成 bitstream。接收端解出 tokens，再重建影格。\n\n再看上半部。短期和長期 context 會同時提供給 encoder、entropy model 和 decoder。處理完這一幀後，再用解出的 tokens 和 decoder 特徵更新 context，接著處理下一幀。",
  "每個 256 × 256 的 window 有 256 個 patch embeddings。Encoder 把它們、可學習的 tokens 和 context 串接，做 self-attention，每個 window 最後取出 32 個 latent tokens。Local attention 在各 window 內平行處理，Global attention 讓不同 windows 交換資訊。",
  "右邊橘色的 buffer 取前一幀 decoder 的中間特徵，保留紋理和邊緣。左邊藍色的 1D memory 則用 learnable queries 從歷史狀態讀出較長期的場景資訊。兩路串在一起，讓三個編解碼階段都能利用已知的背景和細節。",
  "先把連續 latent 量化。每個 window 內，AR Transformer 根據前面已解出的 tokens 和 context 預測下一個 token 的機率，供算術編解碼使用。不同 windows 可以平行處理。解出的 tokens 接著和 mask tokens、context 一起送進 decoder，一次前向運算就能還原空間結構並輸出 RGB。",
  "先看圖 3 右邊。處理目前影格前，learnable queries 從舊 state 讀出長期 context。等這一幀解碼後，再看左邊，把解出的 tokens 跟舊 state 一起送進 Transformer，只留下更新後的 memory tokens，交給下一幀。\n\n編碼端和解碼端都用相同的解碼結果做更新，所以能同步維護同一份固定大小的 state，省下額外傳輸。",
  "訓練分三步。先從 TA-TiTok 權重出發，用 L2、LPIPS 和對抗損失學重建。接著加入 entropy model，一起最佳化碼率與重建品質。最後加入 Global Transformer 和 1D memory，做多解析度微調。式子裡的 λ 越大，訓練就越重視重建品質。",
  "接下來看三組證據。先看 1D tokens 聚合了哪些資訊，再用消融實驗看 memory 省了多少碼率，最後和其他 codec 比較感知品質。",
  "左圖的第 19 個 token 在馬跑動時，兩幀都集中在左前腿。右圖的第 4 個 token 原本關注背景，兔子出現後就轉向牠。這兩個例子顯示，把 1D token 用到條件式影片編碼後，attention 可以跟著畫面內容調整。",
  "以完整 GVC1D 為零點，表上的數字越高，表示達到相近 LPIPS 品質時需要的碼率越多。以 HEVC-B 為例，只加 AR 就從多用 67.8% 降到多用 20.1%。加上 2D memory 後還差 11.5%，換成 1D memory 則在三個資料集上都是表中最省的。",
  "論文在三個資料集上，每段測 96 個 RGB 影格，採低延遲編碼。讀表時把幾種指標分開看。BPP 看碼率，LPIPS 和 DISTS 看感知差異，PSNR 和 MS-SSIM 看保真度，FloLPIPS 則看跨影格的感知變化。",
  "先看 HEVC-B。在兩條曲線共同涵蓋的品質區間裡，GVC1D 相較 GLC-Video，達到相近 LPIPS 時平均少用 60.4% 的碼率。改用 DISTS 衡量品質，平均少用 68.8% 的碼率。",
  "看紅色的 GVC1D 曲線。固定碼率就上下比較，LPIPS 或 DISTS 越低越好。固定品質就左右比較，越靠左越省位元。三組測試都顯示 GVC1D 的感知壓縮優勢，而偏重像素保真的 codec 仍可能拿到更高的 PSNR。",
  "影片還要看連續播放時的穩定度。左圖的 FloLPIPS 用光流輔助比較原片和重建影片的跨幀變化，分數越低越好。右圖可以跟著球的移動看欄杆，GVC1D 在這三幀裡維持了比較一致的欄杆結構。",
  "最後回到實際使用。感知品質和碼率的優勢很明顯，但要部署，還得看細節保真度、速度，以及長影片的表現。",
  "GVC1D 的優點是用少量 1D tokens 彙整畫面，再用固定大小的 memory 重用跨幀資訊。代價是生成的紋理可能和原片不同，1080p 在 A100 上也只有約每秒 4 幀。每個 window 固定用 32 個 tokens，長時間的記憶保留、隨機存取和錯誤恢復也還需要驗證。論文目前著重在低碼率的有損壓縮。",
  undefined,
  "從前面的 paper results 切到我們這三支測試片。先看右表，每支片各比較 GVC1D、HEVC 和 VVC 的一個操作點，兩組 baseline 的 bitrate 都在同片 GVC1D 的 1.25% 以內。接著用 LPIPS 和 MS-SSIM 一起看品質。底下是原論文的測試設定供對照，本次三支片的比較以 summary.csv 為準。",
  "先看左圖。三支片的 GVC1D 都有最低 LPIPS，其中 TestSeq2 對 VVC 從 0.635 降到 0.211，約低 67%。再看右圖，同一支片的 MS-SSIM 卻從 0.766 降到 0.645，另外兩支片也同方向。這些操作點反映出感知特徵相似度和多尺度結構相似度的取捨。下一頁看畫面，特別留意 TestSeq2 的樹枝和 TestSeq3 的海報字樣。",
  "影片左邊都是 GVC1D。第一段看船的索具和右側花紋，兩邊 bitrate 幾乎一樣。第二段切到 TestSeq2，留意 VVC 畫面較平滑的樹枝和石岸，並對照它與 GVC1D 的 LPIPS 差距。第三段切到 TestSeq3，注意人物後方海報的小字形狀。GVC1D 的畫面有可見的細節，但有些字形和 VVC 的呈現不同，這就是為什麼要把局部畫面、LPIPS 與 MS-SSIM 合在一起解讀。",
  undefined,
  "先把本次結果和原論文接起來。在相近碼率下，三支片的 GVC1D QP4 比 VVC 有更低的 LPIPS，也有更低的 MS-SSIM。以 ParkRun 為例，LPIPS 從 0.635 降到 0.211，MS-SSIM 從 0.766 降到 0.645。三支影片的 VVC bitstream 碼率跟 GVC1D 估計碼率最多相差約 1.03%。這組實驗支持原論文討論的方向：感知特徵更接近原始影格時，結構保真度仍可能降低。下一頁用樹枝和雨傘看生成細節和原始輪廓可以差在哪裡。",
  "先看上方的慢速 GIF。兩版裁切使用從 GT 估出的同一套相機對齊。橘框內 GT 的枝梢相對穩定，GVC1D 的細線在連續影格會變形或偏移。這是 ParkRun 在 QP4 下的局部觀察。再看下方第 110 幀，左右都是同一時間點、同一位置的裁切。沿著箭頭比較右邊傘緣，GVC1D 的邊緣更圓，右側也比 GT 低。Wang 等人的 SGVC 比較提供另一組 GT 和 GVC-1D 的局部畫面可供對照。",
  "最後收在為什麼 generative codec 能節省碼率。Decoder 用訓練學到的影像 prior，從 compact latent 補出合理細節，有些資訊可以由重建模型推估。GVC1D 再用每個 window 的 32 個可學習 1D tokens 彙整 256 個 patch embeddings，減少空間冗餘。時間上用前一幀的 decoder features 與歷史的 1D memory，讓目前影格可以重用已知內容。這些設計讓它在論文的 RD 曲線上以更少的碼率達到相近的感知分數。ParkRun 也提醒我們，單幀傘緣與跨幀枝梢都可能與原始細節不同。評估時可以同時看感知分數、結構分數和播放中的局部細節。",
];

export default [
  Cover,
  MotivationDivider,
  Background,
  GridRedundancy,
  TokenAggregation,
  MethodDivider,
  Framework,
  Encoder,
  EncoderContext,
  Bitstream,
  Memory,
  Training,
  ContributionsDivider,
  Attention,
  MemoryAblation,
  Evaluation,
  Results,
  RateDistortionCurves,
  TemporalResults,
  LimitationsDivider,
  Conclusion,
  ExperimentDivider,
  ExperimentSetup,
  ExperimentResults,
  ExperimentDemos,
  DiscussionDivider,
  ExperimentDiscussion,
  ExperimentArtifacts,
  ExperimentConclusion,
  ExperimentData,
] satisfies Page[];
