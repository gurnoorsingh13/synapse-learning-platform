/**
 * lab-content.js — AI Lab modal content
 * HTML templates for the 6 interactive lab experiences.
 * onclick handlers replaced with data-action attributes for event delegation.
 * @module data/lab-content
 */

/**
 * @typedef {Object} LabEntry
 * @property {string} title - Lab modal title
 * @property {string} html  - HTML template string for the lab body
 */

/** @type {Object<string, LabEntry>} */
export const LAB_CONTENT = {
  drawing: {
    title: '✏️ Quick Draw AI — Pattern Recognition Lab',
    html: `
    <p style="color:var(--dim);font-size:13px;margin-bottom:18px;line-height:1.7">Draw an object on the canvas. The AI analyzes patterns in your drawing and guesses what it is! Draw clearly and see how well the AI recognizes it.</p>
    <div style="display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start">
      <div>
        <canvas id="draw-canvas" width="320" height="280" style="background:#111;border:1px solid var(--border);border-radius:12px;cursor:crosshair;touch-action:none;display:block"></canvas>
        <div style="display:flex;gap:8px;margin-top:10px">
          <button class="btn btn-s btn-sm" data-action="clearDraw">🗑️ Clear</button>
          <button class="btn btn-p btn-sm" data-action="guessDraw">🤖 AI Guess!</button>
        </div>
      </div>
      <div style="flex:1;min-width:200px">
        <div style="font-family:var(--fd);font-size:10px;letter-spacing:2px;color:var(--dim);margin-bottom:14px">AI PREDICTION</div>
        <div id="draw-guess" style="font-family:var(--fd);font-size:28px;color:var(--blue);margin-bottom:20px;min-height:40px">Draw something!</div>
        <div style="font-family:var(--fd);font-size:10px;letter-spacing:2px;color:var(--dim);margin-bottom:10px">CONFIDENCE SCORES</div>
        <div id="draw-bars"></div>
        <p style="color:var(--dim);font-size:12px;margin-top:16px;line-height:1.7">💡 Real AI drawing recognition (like Google Quick Draw) uses a Convolutional Neural Network trained on 50 million drawings!</p>
      </div>
    </div>
  `
  },

  voice: {
    title: '🎙️ Voice AI Studio — Speech Synthesis Lab',
    html: `
    <p style="color:var(--dim);font-size:13px;margin-bottom:18px;line-height:1.7">Type any text below and click Speak. The Web Speech API converts text to speech using neural voice synthesis. Watch the waveform animate as the AI speaks!</p>
    <div style="display:flex;gap:10px;margin-bottom:16px">
      <input id="voice-input" style="flex:1;background:rgba(0,0,0,.3);border:1px solid var(--border);border-radius:12px;padding:12px 16px;color:var(--text);font-family:var(--fb);font-size:14px;outline:none" placeholder="Type something to speak..." value="Hello! I am an Artificial Intelligence. I can understand and generate human language.">
      <button class="btn btn-p btn-sm" data-action="speakText">🔊 Speak</button>
      <button class="btn btn-s btn-sm" data-action="stopSpeech">⏹ Stop</button>
    </div>
    <canvas id="wave-canvas" width="600" height="100" style="width:100%;height:80px;background:rgba(0,0,0,.4);border-radius:12px;border:1px solid var(--border)"></canvas>
    <div style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap">
      <button class="btn btn-s btn-sm" data-action="speakPreset" data-preset="The quick brown fox jumps over the lazy dog">🦊 Fox sentence</button>
      <button class="btn btn-s btn-sm" data-action="speakPreset" data-preset="Machine Learning is when computers learn from data without being explicitly programmed">🧠 ML definition</button>
      <button class="btn btn-s btn-sm" data-action="speakPreset" data-preset="In the year 2050, artificial intelligence will be everywhere">🚀 Future vision</button>
    </div>
    <p style="color:var(--dim);font-size:12px;margin-top:14px;line-height:1.7">💡 Modern voice AI (like Siri, Google Assistant, Alexa) uses deep learning models with millions of parameters to generate natural-sounding speech from text.</p>
  `
  },

  sentiment: {
    title: '💬 Sentiment Analyzer — NLP Lab',
    html: `
    <p style="color:var(--dim);font-size:13px;margin-bottom:18px;line-height:1.7">Type any sentence and the AI will analyze its emotional content — positive, negative, or neutral — just like how social media platforms analyze comments.</p>
    <div style="display:flex;gap:10px;margin-bottom:14px">
      <input id="sent-input" style="flex:1;background:rgba(0,0,0,.3);border:1px solid var(--border);border-radius:12px;padding:12px 16px;color:var(--text);font-family:var(--fb);font-size:14px;outline:none" placeholder="Type a sentence..." value="I absolutely love learning about AI! It is so exciting and amazing!">
      <button class="btn btn-p btn-sm" data-action="analyzeSentiment">🔍 Analyze</button>
    </div>
    <div id="sent-result" style="margin-top:16px"></div>
    <div style="margin-top:16px;display:flex;gap:8px;flex-wrap:wrap">
      <button class="btn btn-s btn-sm" data-action="sentimentPreset" data-preset="I hate when technology fails. It is so frustrating and annoying!">😠 Negative</button>
      <button class="btn btn-s btn-sm" data-action="sentimentPreset" data-preset="The weather today is okay. Nothing special happened.">😐 Neutral</button>
      <button class="btn btn-s btn-sm" data-action="sentimentPreset" data-preset="This is absolutely the best day ever! Everything is perfect and wonderful!">😊 Positive</button>
    </div>
    <p style="color:var(--dim);font-size:12px;margin-top:14px;line-height:1.7">💡 Companies like Amazon use sentiment analysis on millions of product reviews to automatically understand customer satisfaction without reading each one.</p>
  `
  },

  image: {
    title: '🎨 Image Generation — Diffusion Model Lab',
    html: `
    <p style="color:var(--dim);font-size:13px;margin-bottom:18px;line-height:1.7">Type a description and watch AI generate an abstract representation. Real AI image generators (like DALL-E, Midjourney) use diffusion models to create images from pure noise, guided by your text.</p>
    <div style="display:flex;gap:10px;margin-bottom:16px">
      <input id="img-prompt" style="flex:1;background:rgba(0,0,0,.3);border:1px solid var(--border);border-radius:12px;padding:12px 16px;color:var(--text);font-family:var(--fb);font-size:14px;outline:none" placeholder="e.g. futuristic city at night..." value="futuristic Punjab city with glowing AI towers at night">
      <button class="btn btn-p btn-sm" data-action="generateImage">🎨 Generate</button>
    </div>
    <canvas id="gen-canvas" width="560" height="280" style="width:100%;border-radius:14px;border:1px solid var(--border)"></canvas>
    <div id="gen-status" style="font-family:var(--fd);font-size:10px;letter-spacing:2px;color:var(--dim);text-align:center;margin-top:10px">READY TO GENERATE</div>
    <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap">
      <button class="btn btn-s btn-sm" data-action="imagePreset" data-preset="robot teacher in a cyberpunk classroom">🤖 Robot teacher</button>
      <button class="btn btn-s btn-sm" data-action="imagePreset" data-preset="deep sea neural network glowing blue">🌊 Neural ocean</button>
      <button class="btn btn-s btn-sm" data-action="imagePreset" data-preset="AI brain made of stars and galaxies">🌌 AI brain</button>
    </div>
  `
  },

  numbers: {
    title: '🔢 Number Classifier — Neural Network Lab',
    html: `
    <p style="color:var(--dim);font-size:13px;margin-bottom:18px;line-height:1.7">Draw a digit from 0 to 9 on the canvas. The neural network will try to identify which number you drew — just like how AI reads handwritten checks and postal codes!</p>
    <div style="display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start">
      <div>
        <canvas id="num-canvas" width="240" height="240" style="background:#000;border:1px solid var(--border);border-radius:12px;cursor:crosshair;touch-action:none;display:block"></canvas>
        <div style="display:flex;gap:8px;margin-top:10px">
          <button class="btn btn-s btn-sm" data-action="clearNum">🗑️ Clear</button>
          <button class="btn btn-p btn-sm" data-action="classifyNum">🤖 Classify!</button>
        </div>
      </div>
      <div style="flex:1;min-width:180px">
        <div style="font-family:var(--fd);font-size:10px;letter-spacing:2px;color:var(--dim);margin-bottom:10px">DIGIT DETECTED</div>
        <div id="num-result" style="font-family:var(--fd);font-size:72px;color:var(--blue);text-align:center;margin-bottom:14px;text-shadow:var(--gb)">?</div>
        <div id="num-conf" style="font-family:var(--fd);font-size:11px;color:var(--dim);text-align:center">Draw a digit 0-9</div>
        <p style="color:var(--dim);font-size:12px;margin-top:16px;line-height:1.7">💡 MNIST dataset has 70,000 handwritten digit images. Neural networks trained on it achieve 99.7% accuracy!</p>
      </div>
    </div>
  `
  },

  bias: {
    title: '⚖️ AI Bias Lab — Synapse Ethics Lab',
    html: `
    <p style="color:var(--dim);font-size:13px;margin-bottom:20px;line-height:1.7">AI learns from data. If that data is biased, the AI becomes biased. Explore real examples of AI bias and understand why fairness in AI matters.</p>
    <div id="bias-scenarios">
      <div style="background:rgba(248,113,113,.06);border:1px solid rgba(248,113,113,.2);border-radius:14px;padding:22px;margin-bottom:14px">
        <div style="font-family:var(--fd);font-size:12px;color:var(--red);margin-bottom:10px">⚠️ REAL CASE: Amazon Hiring AI (2018)</div>
        <p style="color:var(--text);font-size:14px;line-height:1.7;margin-bottom:12px">Amazon built an AI to screen job resumes. After training it on 10 years of hiring data (mostly men in tech), the AI learned to discriminate against women — penalizing resumes that included the word "women's" (e.g., "women's chess club"). Amazon had to shut it down.</p>
        <div style="font-family:var(--fd);font-size:10px;color:var(--dim)">BIAS SOURCE: Historical training data reflected existing gender bias in the industry</div>
      </div>
      <div style="background:rgba(251,146,60,.06);border:1px solid rgba(251,146,60,.2);border-radius:14px;padding:22px;margin-bottom:14px">
        <div style="font-family:var(--fd);font-size:12px;color:var(--orange);margin-bottom:10px">⚠️ REAL CASE: Facial Recognition & Skin Tone</div>
        <p style="color:var(--text);font-size:14px;line-height:1.7;margin-bottom:12px">MIT researchers found that commercial facial recognition AI had 99% accuracy for white men but only 65% accuracy for dark-skinned women. The training data had far more images of white men, so the AI was much better at recognizing them.</p>
        <div style="font-family:var(--fd);font-size:10px;color:var(--dim)">BIAS SOURCE: Non-representative training dataset</div>
      </div>
      <div style="background:rgba(139,92,246,.07);border:1px solid rgba(139,92,246,.25);border-radius:14px;padding:22px">
        <div style="font-family:var(--fd);font-size:12px;color:var(--purple);margin-bottom:10px">💡 HOW TO FIX AI BIAS</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:10px">
          <div style="background:rgba(74,222,128,.08);border:1px solid rgba(74,222,128,.2);border-radius:10px;padding:14px"><div style="color:var(--green);font-family:var(--fd);font-size:10px;margin-bottom:6px">DIVERSE DATA</div><div style="color:var(--dim);font-size:12px">Collect representative training data from all groups equally</div></div>
          <div style="background:rgba(74,222,128,.08);border:1px solid rgba(74,222,128,.2);border-radius:10px;padding:14px"><div style="color:var(--green);font-family:var(--fd);font-size:10px;margin-bottom:6px">AUDIT AI</div><div style="color:var(--dim);font-size:12px">Regularly test AI systems across different demographic groups</div></div>
          <div style="background:rgba(74,222,128,.08);border:1px solid rgba(74,222,128,.2);border-radius:10px;padding:14px"><div style="color:var(--green);font-family:var(--fd);font-size:10px;margin-bottom:6px">DIVERSE TEAMS</div><div style="color:var(--dim);font-size:12px">Build AI with diverse teams who notice different types of bias</div></div>
          <div style="background:rgba(74,222,128,.08);border:1px solid rgba(74,222,128,.2);border-radius:10px;padding:14px"><div style="color:var(--green);font-family:var(--fd);font-size:10px;margin-bottom:6px">TRANSPARENCY</div><div style="color:var(--dim);font-size:12px">Make AI decisions explainable so bias can be detected</div></div>
        </div>
      </div>
    </div>
  `
  }
};
