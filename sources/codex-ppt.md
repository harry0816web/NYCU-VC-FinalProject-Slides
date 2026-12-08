# **GVC1D：Generative Video Compression with One-Dimensional Latent Representation**

Microsoft Research Asia、USTC、Communication University of China、University of Newcastle · 2026/03/16 · arXiv v1

[Paper](https://arxiv.org/pdf/2603.15302v1?utm_source=chatgpt.com) ｜ [Project Page](https://gvc1d.github.io/?utm_source=chatgpt.com)

這篇論文的核心思想是：**影片壓縮不應該只是壓縮每個空間區域的資訊，而應該壓縮整個畫面真正重要的資訊，以及這些資訊隨時間產生的變化。**

作者提出兩個主要設計：

- **1D Latent Representation**：不再使用固定空間對應關係的 2D latent grid，而是透過少量具有全域資訊聚合能力的 tokens 表示影格。
- **1D Memory**：透過 recurrent memory 保存長時間的語意資訊，進一步消除影片中的時間冗餘。

在 HEVC Class B 資料集上，相較於 GLC-Video，作者達到 LPIPS 下 60.4%、DISTS 下 68.8% 的 BD-rate 降幅。

[image](https://www.google.com/s2/favicons?domain=https://arxiv.org\&sz=32)

arXiv+1



# **1. Motivation**

## **1.1 為什麼需要 Generative Video Compression？**

首先需要了解三種影片壓縮方法的差異。

|                | Traditional Codec                    | Neural Video Codec                   | Generative Video Codec                       |
| -------------- | ------------------------------------ | ------------------------------------ | -------------------------------------------- |
| 代表方法           | H.265、H.266                          | DCVC 系列                              | GLC-Video、DiffVC、GVC1D                       |
| 核心技術           | Transform coding、motion compensation | Learned transform、conditional coding | Latent compression、generative reconstruction |
| 主要目標           | 降低失真與 bitrate                        | 學習更有效的壓縮方法                           | 保持人眼感知品質                                     |
| 極低 bitrate 的問題 | 區塊失真、模糊                              | 細節消失、模糊                              | 可能生成不完全忠於原始畫面的細節                             |

傳統影片壓縮通常希望在有限的 bitrate 下，讓重建影像與原始影像的 pixel-wise difference 盡可能小。

但在極低 bitrate 的情況下，沒有足夠的資訊能夠重建所有細節。若以 MSE 為主要最佳化目標，模型往往傾向產生平均化、模糊的結果。

概念示意圖，非論文實驗影像。

Generative Video Codec 的想法是，與其把所有細節都傳送給 decoder，不如只傳送必要資訊，再利用 decoder 學習到的影像先驗重建合理的細節。

例如草地上的每一根草，不一定要完整編碼；只要 decoder 能夠重建出具有相似外觀的草地，就可能具有良好的 perceptual quality。

但是，**看起來真實（realistic）不代表與原始影像完全一致（faithful）。** 這是整篇論文都需要注意的 perception-distortion trade-off。

## **1.2 第一個問題：Spatial Redundancy**

現有 generative video codec 大多仍使用 2D latent grid。

假設我們將一張 256 × 256 的影像切分成 16 × 16 大小的 patches，則會得到 256 個 spatial tokens。

**2D Latent Grid**

**1D Latent Tokens**

概念示意：1D token 可聚合不同空間區域的資訊，不代表每個 token 必然對應一個物件。

2D latent grid 有兩個問題：

**第一，Rigid Spatial Correspondence。** 每個 latent token 都具有固定的空間位置，即使相鄰的區域內容非常相似，仍需要使用多個 tokens 表示。

**第二，Uniform Token Allocation。** 複雜的建築物和單純的藍天，在相同面積下通常具有相同數量的 latent positions。雖然 entropy coding 可以分配不同的 bit 數，但 latent 結構本身仍受到固定 grid 的限制。

作者因此提出：能不能使用少量 learnable tokens，讓每個 token 自行學習要從整張影像聚合哪些資訊？

這就是 1D Latent Representation 的動機。

## **1.3 第二個問題：Temporal Redundancy**

影片除了 spatial redundancy，也具有 temporal redundancy。

假設影片是一個人在固定背景前走動：

每個 frame 的物件位置都不同，但人物的外觀、背景的建築物、場景的整體結構，可能在很長一段時間內都沒有改變。

若使用 2D latent，人物移動時會出現在不同的 spatial positions，使長期資訊聚合受到空間結構限制。

另外，如果直接把歷史 frames 的 tokens 堆疊起來，memory 的大小會隨著影片長度增加。

作者希望透過 1D tokens 保存較抽象、與固定位置較不相關的資訊，並使用固定大小的 recurrent memory 建模長期時間關係。

## **1.4 Motivation 總結**

| Problem             | 原因                | Proposed solution         |
| ------------------- | ----------------- | ------------------------- |
| Spatial redundancy  | 固定 2D grid 限制資訊聚合 | 1D latent tokens          |
| Temporal redundancy | 長期資訊難以緊密且有效地聚合    | 1D recurrent memory       |
| 低 bitrate 下畫面模糊     | 傳送的資訊不足以精確重建細節    | Generative reconstruction |

上台報告時，可以將這篇論文的 research question 濃縮成一句英文：

**Can we improve generative video compression by replacing rigid spatial latent grids with compact, semantically rich 1D tokens?**

# **2. Method**

這是整篇報告最重要的部分，建議分成五個模組介紹：

1. 1D Latent Encoder
2. Autoregressive Entropy Model
3. Generative Decoder
4. Short-term & Long-term Context Model
5. Training Strategy

## **2.1 Overall Framework**

先搭配原論文的 [Figure 2（PDF 第 4 頁）](https://arxiv.org/pdf/2603.15302v1?utm_source=chatgpt.com#page=4) 理解整個架構。

依照論文 Figure 2 簡化重繪。Context 同時提供給 encoder、entropy model 和 decoder。

GVC1D 是一個 frame-by-frame 的 conditional video codec。它不是把整段影片一次輸入 video diffusion model，而是依序壓縮、傳輸、重建每一個 frame，並在每次處理後更新時間 context。

用以下符號理解後續架構：

| Symbol           | Meaning                          |
| ---------------- | -------------------------------- |
| \\(x_t\\)        | 第 t 張原始影格                        |
| \\(\hat{x}\_t\\) | 第 t 張重建影格                        |
| \\(E_t\\)        | Patch embeddings                 |
| \\(L\\)          | Learnable latent tokens          |
| \\(y_t\\)        | Encoder 輸出的 compressed latent    |
| \\(\hat{y}\_t\\) | Quantized、entropy decoded latent |
| \\(C_s\\)        | Short-term context               |
| \\(C_l\\)        | Long-term context                |
| \\(M\\)          | Learnable mask tokens            |

## **2.2 1D Latent Encoder**

這是論文最核心的 contribution。

### **Step 1：Patch Embedding**

給定目前影格：

\\[ x_t\in\mathbb{R}^{3\times H\times W} \\]

首先使用 16 × 16 pixels 的 patch embedding，得到：

\\[ E_t\in\mathbb{R}^{D\times(hw)} \\]

其中：

\\[ h=\frac H{16},\qquad w=\frac W{16} \\]

對於一張 256 × 256 的影像，就會得到 256 個 image tokens。

### **Step 2：加入 Learnable Latent Tokens**

與一般 ViT 不同的是，作者額外引入一組可訓練的 latent tokens。

這些 tokens 在一開始並不包含當前影像的資訊，而是透過 Transformer attention，逐步從 image tokens 和 context 中抽取資訊。

以單一 256 × 256 window 為例，圖中 tokens 數量經簡化。

如果你熟悉 ViT 的 CLS token 或 Q-Former 的 learnable queries，可以用類似的概念理解。

Transformer 會透過：

\\[ \operatorname{Attention}(Q,K,V) =\operatorname{Softmax} \left(\frac{QK^\top}{\sqrt{d_k}}\right)V \\]

讓 learnable tokens 從其他 tokens 聚合資訊。

但這裡實際使用的是 concatenation 後的 self-attention，而不是單獨設計的 cross-attention module。

### **Step 3：Conditional Encoding**

作者不只將 image tokens 和 learnable tokens 放進 Transformer，也會加入時間 context：

\\[ C=C_l\oplus C_s \\]

因此 encoder 可以表示為：

\\[ \boxed{ y_t=\operatorname{Enc}(E_t\oplus L\oplus C) } \\]

其中 \\(\oplus\\) 表示 concatenation。

這個設計的重要性在於，encoder 已經知道過去有哪些資訊可以提供給 decoder。

假設背景的建築物已經被 long-term memory 保存，就不需要在每個 frame 的 latent 裡重新完整編碼建築物，而可以利用有限的 latent capacity 表示人物動作、光照變化等新資訊。

這就是 **Conditional Coding**。

不需要顯式計算：

\\[ r_t=x_t-x\_{t-1} \\]

而是直接學習在已知 context 的情況下，如何有效表示當前影格。

### **Step 4：Local Transformer & Global Transformer**

如果直接對高解析度影像做 global self-attention，計算成本會非常高。因此作者採用兩種 Transformer 交替處理。

**Local Transformer**

每個 window 獨立處理，可平行計算。

**Global Transformer**

跨 window 交換資訊，建立全域關係。

Local × Nₑ

Global × 1

Mₑ blocks

Local Transformer 將畫面分成多個 256 × 256 pixels 的 windows，每個 window 包含 16 × 16 個 image patches，再聚合為 32 個 latent tokens。

Global Transformer 則負責跨 window 的資訊交換，避免各個 window 完全獨立處理，並使用 2D RoPE 建模位置關係。

這裡有一個報告時非常容易講錯的地方：

**GVC1D 並不是將任意解析度的整張影像壓縮成 32 個 tokens，而是每個 256 × 256 window 使用 32 個 tokens。**

### **1D Token 數量計算器**

選擇影片解析度，觀察 patch tokens 與壓縮 latent tokens 的數量。

256²

512²

1024²

1080p

4K

Image patch tokens

# **256**

Compressed 1D tokens

# **32**

Windows

## **1**

Token 數量減少

## **87.5%**

示範假設將解析度向上 padding 至 256 的倍數。Token 數量減少 8 倍不等於實際 bitrate 減少 8 倍。

因此，1D 的意思並不是完全移除所有空間結構，而是移除壓縮 bottleneck 中 token 與局部 patch 的固定一對一關係。

[image](https://www.google.com/s2/favicons?domain=https://arxiv.org\&sz=32)

arXiv+1



## **2.3 Autoregressive Entropy Model**

前面的 Encoder 只是把影像轉換成更緊密的 latent representation，還沒有真正完成 bitstream compression。

接下來需要經過：

**Continuous Latents**

例如 [1.23, −0.78, 2.41, 0.12]

**Quantization**

例如 [1, −1, 2, 0]

**AR Transformer**

預測 quantized tokens 的機率分布

**Arithmetic Encoding**

將離散 symbols 編碼為 bitstream

011010010011...

### **為什麼需要 Entropy Model？**

假設有一個離散 symbol \\(z\\)，理想的編碼長度為：

\\[ R(z)=-\log_2 p(z) \\]

出現機率越高的 symbol，需要的 bit 數就越少。

### **Symbol probability 與理想編碼長度**

50%

1 bits

25%

2 bits

12.5%

3 bits

6.25%

4 bits

1.56%

6 bits

準確的 probability estimation 可以讓 entropy coding 更有效率。

### **為什麼使用 Autoregressive Transformer？**

假設 quantized latent sequence 為：

\\[ z=(z_1,z_2,\ldots,z_N) \\]

若假設每個 token 彼此獨立，則：

\\[ p(z)=\prod\_{i=1}^{N}p(z_i) \\]

但實際上，tokens 之間可能具有高度相關性。

因此作者採用 autoregressive probability modeling：

\\[ p(z\mid C)= \prod\_{i=1}^{N} p(z_i\mid z\_{\<i},C) \\]

這樣就能利用已經 decoded 的 tokens 和 context，更準確地預測下一個 token 的機率分布。

AR Transformer 預測下一個 token 的分布，而不是生成下一個影格。

由於每個 window 只有 32 個 tokens，autoregressive coding 的序列長度相對短，而不同 windows 可以平行處理，因此降低了 sequential decoding 的負擔。

### **它到底是不是一個真正的 Video Codec？**

是。至少在論文所提出的架構上，作者明確設計了 quantization、arithmetic encoder 和 arithmetic decoder。

它並不是單純把一個 embedding 傳給生成模型。

不過，必須區分兩種 bitrate：

\\[ \mathrm{Estimated\ BPP} =\frac{\sum_i-\log_2p(z_i\mid z\_{\<i},C)}{HW} \\]

\\[ \mathrm{Actual\ BPP} =\frac{\text{Actual bitstream size in bits}}{HW} \\]

前者是根據 entropy model 得到的理論估計，後者是實際輸出的檔案或 bitstream 大小，可能包含額外的編碼開銷。

論文說明了 arithmetic coding 的架構，但 v1 的實驗設定沒有清楚交代所有 RD 曲線是否包含完整實際 bitstream 的開銷，因此報告時不宜直接將兩者視為相同。

[image](https://www.google.com/s2/favicons?domain=https://arxiv.org\&sz=32)

arXiv+2



## **2.4 Generative Decoder**

Decoder 的問題是：

**如何從少量的 1D latent tokens 還原出具有完整空間結構的影像？**

作者引入 learnable mask tokens：

\\[ M\in\mathbb{R}^{D\times(hw)} \\]

與 encoder 的 latent tokens 不同，decoder 的 mask tokens 數量與原本的 image patches 數量相同。

因此，在單一 window 中：

Mask tokens 透過 Transformer attention，從 decoded latent tokens 與 temporal context 取得重建各個空間區域所需的資訊。

最後經由 convolution output head 轉換為 RGB image：

\\[ \boxed{ \hat{x}\_t= \operatorname{Out} \left(\operatorname{Dec} (\hat{y}\_t\oplus M\oplus C)\right) } \\]

### **這個 Generative Decoder 是 Diffusion Model 嗎？**

**不是。**

GVC1D 使用 Transformer-based decoder，並以 perceptual loss 和 adversarial loss 訓練。Encoder 和 Decoder 使用 TA-TiTok 的 pretrained weights 初始化。

因此它不需要像 diffusion model 一樣執行多次 denoising steps，而是直接透過神經網路完成 reconstruction。

這也是 GVC1D 和部分 diffusion-based generative compression 方法的重要差異。

## **2.5 Short-term & Long-term Context Model**

這是第二個主要 contribution。

作者認為 short-term context 和 long-term context 應該負責不同層次的資訊。

|                | Short-term Context           | Long-term Context            |
| -------------- | ---------------------------- | ---------------------------- |
| 資料來源           | 前一個 frame 的 decoder features | 歷史 frames 的 1D latent tokens |
| Representation | 2D spatial features          | 1D semantic tokens           |
| 保留資訊           | 局部結構、細節                      | 長期共通資訊、語意                    |
| 更新方法           | 使用最新 decoder features        | Recurrent Transformer        |
| 時間範圍           | 前一影格                         | 歷史累積資訊                       |

### **A. Short-term Context**

作者直接使用前一個 frame 的 decoder intermediate features：

\\[ C_s^t=f\_{t-1} \\]

由於相鄰 frames 通常非常相似，這些 features 對於還原影像的細節非常有幫助。

例如背景紋理、物件輪廓、相鄰影格的小幅移動。

但如果物件消失後隔了很久才重新出現，只依賴前一個 frame 的 feature 就可能不足。

### **B. Long-term 1D Memory**

作者設計了一個固定容量的 memory state，並將其分為兩個操作：**Update** 與 **Readout**。

### **1D Memory：Recurrent Update**

歷史資訊被持續整合至固定大小的 state，而不是將所有歷史 tokens 堆疊起來。

**Update Stage**

**Readout Stage**

依照論文 Figure 3 重繪。

**Update Stage**

將目前已解碼的 latent tokens \\(\hat{y}\_t\\) 與原本的 memory state \\(S\_{t-1}\\) 串接，再輸入 Transformer。

可以將其概念化為：

\\[ S_t= \operatorname{Select}\_{state} \left( T\_{\mathrm{update}} (\hat{y}\_t\oplus S\_{t-1}) \right) \\]

Transformer 的 self-attention 讓 memory tokens 從目前影格的 latent tokens 抽取新的資訊，同時整合之前保存的資訊。

最後只保留更新後的 memory tokens，丟棄其他輸出。

**Readout Stage**

使用一組 learnable query tokens \\(Q_l\\)，從 memory state 中抽取 long-term context：

\\[ C_l^t= \operatorname{Select}\_{query} \left( T\_{\mathrm{read}} (Q_l\oplus S\_{t-1}) \right) \\]

這裡的數學式是為了幫助理解而整理的表示法，並非論文原始公式編號。

### **C. 為什麼 Memory 不需要額外傳輸？**

這個問題非常適合在報告中強調。

因為 memory 是使用已經 quantized、decoded 的 latent tokens 更新的，所以 encoder 和 decoder 都可以維護相同的 memory state。

假設初始狀態和模型權重相同，兩端取得相同的 decoded latents，就可以各自計算出相同的下一個 state。

因此不需要在每個 frame 額外傳輸整個 memory。

這也解釋了為什麼 memory 不應直接使用只有 encoder 才能看到的原始影像資訊，否則 decoder 無法同步更新。

[image](https://www.google.com/s2/favicons?domain=https://arxiv.org\&sz=32)

arXiv+1



## **2.6 Training Strategy**

GVC1D 的 training loss 同時考慮 bitrate、reconstruction quality 與 perceptual quality。

### **Loss Function**

基本的 Rate-Distortion Optimization 為：

\\[ \mathcal L=R+\lambda D \\]

其中 distortion term 實際包含：

\\[ D= \\|x-\hat{x}\\|\_2 +1.1\mathcal L\_{\mathrm{LPIPS}} +0.1\mathcal L\_{\mathrm{adv}} \\]

| Loss              | 用途             |
| ----------------- | -------------- |
| Rate loss \\(R\\) | 降低編碼所需的 bit 數  |
| L2 loss           | 保持影像內容與原圖一致    |
| LPIPS loss        | 保持深度特徵層級的感知相似性 |
| Adversarial loss  | 促進自然、清晰的影像細節   |

這裡使用 adversarial loss，也是它可以被稱為 generative codec 的原因之一。

### **Three-stage Training**

## **1**

**Learn a compact representation**

訓練 Encoder 和 Decoder，使用 TA-TiTok pretrained weights 初始化。

OpenVid-HD · 256 × 256 · 2 frames · Batch 128

## **2**

**Learn rate-distortion optimization**

加入 entropy model，開始最佳化 bitrate，並逐漸增加訓練影片長度。

Vimeo · 256 × 256 · 2 → 32 frames · Batch 128 → 4

## **3**

**Learn global and long-term relationships**

依序引入 Global Transformer、1D Memory，進行多解析度影片 fine-tuning。

OpenVid-HD · 256 × 256 至 1280 × 2048 · 32 frames · Batch 2

作者也訓練 variable-bitrate model，從 0.07 到 1.5 的範圍中以 log-space 取樣八種 \\(\lambda\\)。

Rate-distortion trade-off

## **λ = 0.108**

低 bitrate 優先重建品質優先

\\[ \mathcal L=R+0.108D \\]

目前 rate loss 的相對重要性較高，模型傾向犧牲部分重建品質以降低 bitrate。

三階段訓練的合理性在於，先讓模型學會如何使用少量 latent tokens 重建影像，再學會降低 bitrate，最後學習更複雜的長期時間相關性。

[image](https://www.google.com/s2/favicons?domain=https://arxiv.org\&sz=32)

arXiv



# **3. Main Contribution & Experimental Results**

我會將這篇論文的 contribution 分成三個層次：representation、temporal modeling、compression performance。

## **3.1 Contribution 1：Semantic 1D Latent Representation**

作者聲稱是第一個將這類非固定空間對應的 1D latent representation 引入 video compression 的方法。

不過，1D tokenization 本身並不是全新的技術，它主要延伸了 TiTok、TA-TiTok 等 image tokenizer 的概念。

真正的創新在於將這類 representation 應用於 conditional video compression。

作者透過兩組 attention visualization 驗證其設計。

**Figure 4：Object Motion**

同一個 token 可以在不同時間關注同一個語意區域，例如馬的左前腿，即使該區域在影像中的位置已經改變。

**Figure 5：New Content**

當新的物體進入畫面時，原本關注背景的 token 可以轉而關注新物體，代表資訊聚合具有一定的適應性。

以上為原論文 attention visualization 的概念示意，報告建議直接使用原始 Figure 4、5。

這些結果顯示 tokens 具有 semantic region modeling 的能力，但不能直接證明它們具有完整的 object tracking 或 object-level understanding 能力。

## **3.2 Contribution 2：Efficient Long-term Memory**

作者證明，使用少量 1D latent tokens 管理 long-term memory，可以比使用 2D features 更有效地降低 bitrate。

來看論文最重要的 Ablation Study（Table 3）。

### **各個模組對壓縮效能的影響**

LPIPS BD-rate，HEVC-B dataset，以完整 GVC1D 為基準。越低越好。

Without AR & Memory

**+67.8%**

AR only

**+20.1%**

AR + 2D Memory

**+11.5%**

AR + 1D Memory (Ours)

**0.0%**

完整的實驗結果：

| Model variant      | HEVC-B | UVG    | MCL-JCV |
| ------------------ | ------ | ------ | ------- |
| 無 AR、無 Memory      | +67.8% | +67.4% | +41.8%  |
| AR、無 Memory        | +20.1% | +40.6% | +24.2%  |
| AR + 2D Memory     | +11.5% | +16.8% | +7.3%   |
| **AR + 1D Memory** | **0%** | **0%** | **0%**  |

這張表有三個重要結論：

- Autoregressive entropy model 能夠有效消除 token 之間的冗餘。
- Long-term context 能提供額外的 temporal compression 效益。
- 使用 1D features 管理 memory 的效果優於論文中比較的 2D memory 設計。

## **3.3 Ablation：Token 數量與維度**

作者也研究了 latent tokens 的最佳大小。

### **不同 Latent Size 的 BD-rate**

HEVC-B · LPIPS · 以 32 × 16 為基準

16 × 32

512 values

+41.7%

16 × 64

1024 values

+20.1%

32 × 16

512 values

0.0%

32 × 32

1024 values

+14.2%

64 × 16

1024 values

+24.2%

最值得注意的是：

\\[ 16\times32=32\times16=512 \\]

雖然兩者包含相同數量的 scalar values，但 32 × 16 的效能明顯更好。

這代表不只是 latent capacity 的大小重要，**資訊如何被分配至不同 tokens 也很重要。**

可能的解釋是，更多 tokens 可以提供更多獨立的資訊聚合位置；但如果 tokens 過多，又可能導致 bitrate 增加。

最終作者選擇每個 window 使用 32 tokens，每個 token 的 channel dimension 為 16。

[image](https://www.google.com/s2/favicons?domain=https://arxiv.org\&sz=32)

arXiv



## **3.4 Contribution 3：State-of-the-art Perceptual Compression**

### **Experimental Setup**

| 項目                 | 設定                  |
| ------------------ | ------------------- |
| Test datasets      | HEVC-B、UVG、MCL-JCV  |
| Evaluation length  | 96 frames           |
| Color space        | RGB                 |
| Coding setting     | Low-delay           |
| Intra-period       | −1                  |
| Rate metric        | BPP                 |
| Perceptual metrics | LPIPS、DISTS、FID、KID |
| Fidelity metrics   | PSNR、MS-SSIM        |
| Temporal metric    | FloLPIPS            |

### **評估指標的意義**

這邊一定要先理解不同 metric 衡量的目標，否則很容易錯誤解讀結果。

| Metric    | 衡量內容                                | 越好方向 |
| --------- | ----------------------------------- | ---- |
| BPP       | 平均每個 pixel 的編碼 bit 數                | ↓    |
| PSNR      | Pixel-level reconstruction accuracy | ↑    |
| MS-SSIM   | 多尺度結構相似性                            | ↑    |
| LPIPS     | 深度特徵的感知差異                           | ↓    |
| DISTS     | 結構與紋理的感知差異                          | ↓    |
| FID / KID | 生成與真實影像分布的差異                        | ↓    |
| FloLPIPS  | 時間變化下的感知品質                          | ↓    |

### **Quantitative Results**

### **Bitrate savings compared with GLC-Video**

Table 1 · BD-rate savings (%)

LPIPS

DISTS

**HEVC-B**

60.4%

68.8%

**UVG**

66.0%

47.9%

**MCL-JCV**

62.1%

61.5%

完整 BD-rate 數據（以 GLC-Video 為 anchor）：

| Dataset | LPIPS  | DISTS  | PSNR   | MS-SSIM |
| ------- | ------ | ------ | ------ | ------- |
| HEVC-B  | −60.4% | −68.8% | −53.8% | −45.1%  |
| UVG     | −66.0% | −47.9% | −62.5% | −45.8%  |
| MCL-JCV | −62.1% | −61.5% | −54.7% | −33.0%  |

例如 −60.4% LPIPS BD-rate 的意義是，在可比較的感知品質範圍內，GVC1D 平均可以使用比 GLC-Video 少約 60.4% 的 bitrate。

**不是 LPIPS 數值降低了 60.4%，也不是影片檔案大小在任何情況下都減少 60.4%。**

### **如何看 RD Curve？**

Distortion-oriented codec

GLC-Video

GVC1D

RD curve 概念示意，非論文原始測量數據。正式報告使用 Figure 6。

在 LPIPS、DISTS 等越低越好的指標下，RD curve 越靠近左下角越好。

你可以從兩個角度解讀：相同 bitrate 時，哪個方法品質更好；或者相同品質時，哪個方法需要的 bitrate 更少。

### **PSNR 是否也超越傳統 Codec？**

沒有。

雖然 GVC1D 的 PSNR 表現優於同樣以感知品質為目標的 GLC-Video，但仍落後於部分以 pixel-level distortion 為最佳化目標的 codecs。

因此，最準確的結論是：

**GVC1D 在論文所測試的 perceptual video compression setting 中取得 SOTA，而不是在所有 video compression metrics 上都取得 SOTA。**

### **Temporal Consistency**

作者在 Appendix C 中也評估 FloLPIPS，並觀察不同影格的重建結果。其結果支持 GVC1D 具有較佳的時間感知一致性，而不只是讓單一 frame 變得清楚。

這一部分很適合用影片展示，因為 perceptual video compression 不能只考慮單張影像的生成品質，也需要避免 flickering。

[image](https://www.google.com/s2/favicons?domain=https://arxiv.org\&sz=32)

arXiv



# **4. Advantages and Limitations**

## **4.1 Advantages**

| Advantage                   | 說明                                         |
| --------------------------- | ------------------------------------------ |
| High compression efficiency | 少量 latent tokens 搭配 entropy coding，降低 rate |
| Semantic representation     | Latent tokens 不受固定 patch correspondence 限制 |
| Long-term temporal modeling | Recurrent memory 能利用跨影格的共通資訊               |
| Fixed-size memory           | Memory 不隨影片長度線性增加                          |
| High perceptual quality     | 在極低 bitrate 下仍能產生較清晰、自然的影像                 |
| No iterative diffusion      | 不需要多次 diffusion denoising                  |
| Variable bitrate            | 同一模型支援不同 rate-distortion trade-off         |

我認為這篇論文最值得強調的優點是，它並不是單純使用更強大的 decoder，而是**從 representation 的角度重新思考壓縮效率**。

1D representation 不只是影響 encoder 的壓縮能力，也同時影響 entropy model 的建模方式和 long-term memory 的設計。

## **4.2 Limitations**

### **Limitation 1：Perceptual Quality ≠ Fidelity**

Generative decoder 可能生成原本不存在的細節。

例如人物的五官、衣服上的文字、道路標誌或細微紋理，雖然重建結果可能看起來合理，但不一定與原始影片完全相同。

這會限制它在醫療影像、監視錄影、工業檢測等需要精確重建的場景中的應用。

### **Limitation 2：Fixed Token Allocation**

雖然 1D tokens 可以彈性地關注不同空間區域，但每個 window 仍固定使用 32 個 tokens。

**Simple Window**

單純背景

**Complex Window**

建築物、車輛與複雜紋理

32 tokens

32 tokens

簡單的 window 和複雜的 window 仍使用相同數量的 latent slots，儘管實際 entropy-coded bits 可以不同。

因此仍有改進空間，例如根據內容複雜度動態決定 token 數量，或採用 variable-length tokenization。

### **Limitation 3：Not Real-Time**

作者在 A100 GPU、FP16、1080p 的情況下測試 coding speed。

### **1080p Coding Time**

每個 frame 所需秒數，越低越好

Encoding

Decoding

**DCVC-FM**

0.183 s

0.190 s

**GLC-Video**

0.290 s

0.183 s

**GVC1D**

0.262 s

0.207 s

GVC1D Encoding

# **3.82 FPS**

GVC1D Decoding

# **4.83 FPS**

即使在 A100 GPU 上，也無法達到一般 30 FPS 的 real-time video processing。

雖然其運算速度與 GLC-Video 接近，但 autoregressive entropy modeling 及 Transformer-based encoder、decoder 仍會帶來運算負擔。

[image](https://www.google.com/s2/favicons?domain=https://arxiv.org\&sz=32)

arXiv



### **Limitation 4：Fixed-size Memory 仍可能遺忘資訊**

Memory 的大小固定，並不代表可以無限期地保存所有歷史資訊。

假設影片先出現一個人，接著切換到非常複雜的其他場景，五分鐘後才重新出現這個人，原本的資訊可能已經被新的 latent tokens 覆寫。

作者主要 RD 實驗使用 96 frames，而訓練使用最長 32 frames 的 sequences。這些實驗支持 long-term context 的有效性，但不足以證明模型能夠處理數分鐘甚至數小時的長期依賴。

這是我認為很有研究價值的 limitation。

### **Limitation 5：缺乏 Random Access 與 Error Resilience 的驗證**

因為每一個 frame 的解碼依賴先前的 context，可能造成以下問題：

- 從影片中間開始播放時，需要取得先前的 memory state 或重新解碼。
- 傳輸過程若發生 bitstream corruption，可能導致後續 memory 不同步。
- Scene cut 後，舊的 memory 是否仍有幫助，需要額外驗證。

這些是 recurrent video codec 在實際部署時可能面臨的問題，但這篇論文沒有針對它們進行充分的實驗分析。

### **Limitation 6：無法做到 Lossless Compression**

這是作者在 Conclusion 中明確提出的 limitation。

由於 bottleneck 的資訊容量有限，GVC1D 目前主要針對低 bitrate 的 lossy compression，而不是高保真或 lossless compression。

其中 Limitation 1–5 是根據架構與實驗範圍整理出的批判性分析，並不全部是作者自行提出的缺點。

# **5. 上台報告建議**

假設你的報告時間為 15 分鐘，我會建議安排 12 張投影片。

| Slide | 主題                       | 建議素材                             | 時間      |
| ----- | ------------------------ | -------------------------------- | ------- |
| 1     | Title                    | Paper title                      | 0.5 min |
| 2     | Background               | Traditional vs. Generative Codec | 1 min   |
| 3     | Motivation               | Figure 1：2D vs. 1D               | 1.5 min |
| 4     | Overall Framework        | Figure 2                         | 1 min   |
| 5     | 1D Latent Encoder        | Token aggregation                | 2 min   |
| 6     | Entropy Model & Decoder  | Coding pipeline                  | 1.5 min |
| 7     | Long-term Memory         | Figure 3                         | 2 min   |
| 8     | Training Objective       | Rate-distortion loss             | 1 min   |
| 9     | Semantic Analysis        | Figure 4、5                       | 1 min   |
| 10    | Experimental Results     | Figure 6、7                       | 1.5 min |
| 11    | Ablation Study           | Table 2、3                        | 1 min   |
| 12    | Advantages & Limitations | Critical discussion              | 1 min   |

其中 Figure 2 和 Figure 3 是整篇報告最重要的兩張圖，應該要能夠不看稿完整解釋。

