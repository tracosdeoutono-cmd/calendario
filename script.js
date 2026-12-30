// Injeta os temas visuais na página (versão V2 – 9 temas)
(function injectAllThemes() {
    if (document.getElementById("al-app-allthemes")) return;

    // Overlay animado para efeitos vivos
    if (!document.getElementById("al-theme-overlay")) {
        const overlay = document.createElement("div");
        overlay.id = "al-theme-overlay";
        document.body.appendChild(overlay);
    }

    const style = document.createElement("style");
    style.id = "al-app-allthemes";
    style.textContent = `
        @import url('https://fonts.googleapis.com/css2?family=Bungee&family=Caveat:wght@400;600;700&family=Cinzel:wght@500;700;900&family=Comfortaa:wght@400;700&family=Creepster&family=Fredoka:wght@400;600;700&family=Kalam:wght@300;400;700&family=Marck+Script&family=Monoton&family=Orbitron:wght@500;700;900&family=Outfit:wght@400;600;700;800&family=Patrick+Hand&family=Permanent+Marker&family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,800;0,900;1,400;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Press+Start+2P&family=Quicksand:wght@300;400;600;700&family=Righteous&family=Rubik+Glitch&family=Space+Grotesk:wght@400;600;700&family=Syne:wght@700;800&family=VT323&display=swap');

        * { box-sizing: border-box; }

        body {
            margin: 0;
            padding: 20px 16px 20px 16px;
            min-height: 100vh;
            transition: background-color 0.4s ease, color 0.3s ease;
            position: relative;
        }

        #result { max-width: 920px; margin: 0 auto; position: relative; z-index: 2; }

        /* Overlay animado global */
        #al-theme-overlay {
            position: fixed;
            top: 0; left: 0; width: 100%; height: 100%;
            pointer-events: none;
            z-index: 1;
            opacity: 0;
            transition: opacity 0.6s ease;
        }

        /* ══════════════════════════════════════════ */
        /* THEME POPUP & CIRCLE BUTTONS               */
        /* ══════════════════════════════════════════ */
        .theme-popup-wrapper {
            position: relative;
        }
        .theme-popup {
            position: absolute;
            right: 0;
            top: 42px;
            background: rgba(255,255,255,0.97);
            border: 1px solid rgba(0,0,0,0.1);
            border-radius: 14px;
            padding: 6px;
            z-index: 1000;
            min-width: 175px;
            box-shadow: 0 12px 45px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.04);
            backdrop-filter: blur(20px);
            animation: popupFadeIn 0.18s ease;
        }
        .theme-popup-item {
            padding: 9px 14px;
            cursor: pointer;
            border-radius: 10px;
            font-size: 14px;
            font-family: 'Plus Jakarta Sans', sans-serif !important;
            transition: background 0.12s ease;
            white-space: nowrap;
            color: inherit;
        }
        .theme-popup-item:hover {
            background: rgba(0,0,0,0.06);
        }
        .theme-popup-item.active {
            background: rgba(0,120,255,0.1);
            font-weight: 700;
        }
        @keyframes popupFadeIn {
            from { opacity: 0; transform: translateY(-6px) scale(0.97); }
            to { opacity: 1; transform: translateY(0) scale(1); }
        }

        .clock-btn {
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
            font-size: 16px;
            width: 36px;
            height: 36px;
            padding: 0;
            border: 1px solid rgba(0,0,0,0.2);
            background-color: rgba(255,255,255,0.9);
            box-shadow: 0 3px 8px rgba(0,0,0,0.18);
            backdrop-filter: blur(5px);
            flex-shrink: 0;
        }
        .clock-btn:hover {
            transform: scale(1.08);
            box-shadow: 0 4px 12px rgba(0,0,0,0.25);
        }
        .clock-btn:active {
            transform: scale(0.95);
        }

        /* ══════════════════════════════════════════ */
        /* 1. BRANCO CLÁSSICO                          */
        /* ══════════════════════════════════════════ */
        body[data-theme="white"], body:not([data-theme]) {
            font-family: 'Plus Jakarta Sans', sans-serif;
            background-color: #ffffff;
            color: #212529;
        }
        body[data-theme="white"] #al-theme-overlay,
        body:not([data-theme]) #al-theme-overlay { opacity: 0; }

        /* ══════════════════════════════════════════ */
        /* 2. OUTONO LUXURY                            */
        /* ══════════════════════════════════════════ */
        body[data-theme="outono"] {
            font-family: 'Outfit', sans-serif;
            background-color: #12100e;
            color: #fff8f0;
            background-image:
                radial-gradient(at 10% 10%, rgba(245, 158, 11, 0.14) 0px, transparent 45%),
                radial-gradient(at 90% 90%, rgba(234, 88, 12, 0.12) 0px, transparent 45%);
            background-attachment: fixed;
        }
        body[data-theme="outono"] div[style*="background-color: #f8f9fa"],
        body[data-theme="outono"] div[style*="border: 1px solid #ddd"] {
            background-color: rgba(26, 22, 19, 0.85) !important;
            border-color: rgba(245, 158, 11, 0.2) !important;
            color: #fff8f0 !important;
            border-radius: 16px !important;
            box-shadow: 0 10px 30px -10px rgba(0,0,0,0.5) !important;
        }
        body[data-theme="outono"] h2, body[data-theme="outono"] h3 { color: #fff !important; }
        body[data-theme="outono"] #al-theme-overlay { opacity: 0; }

        /* ══════════════════════════════════════════ */
        /* 3. RETRO TERMINAL                           */
        /* ══════════════════════════════════════════ */
        body[data-theme="cyber"] {
            font-family: 'VT323', monospace;
            background-color: #000000;
            color: #00ff41;
            background-image: repeating-linear-gradient(0deg, rgba(0,255,65,0.03) 0px, rgba(0,255,65,0.03) 1px, transparent 1px, transparent 3px);
            background-attachment: fixed;
            letter-spacing: 0.5px;
        }
        body[data-theme="cyber"] div[style*="background-color: #f8f9fa"],
        body[data-theme="cyber"] div[style*="border: 1px solid #ddd"] {
            background-color: rgba(0,20,0,0.8) !important;
            border: 1px solid #00ff41 !important;
            border-radius: 0px !important;
            box-shadow: 0 0 10px rgba(0,255,65,0.15), inset 0 0 30px rgba(0,255,65,0.03) !important;
            color: #00ff41 !important;
        }
        body[data-theme="cyber"] h1 { text-shadow: 0 0 10px rgba(0,255,65,0.5); }
        body[data-theme="cyber"] h2, body[data-theme="cyber"] h3 {
            color: #00ff41 !important; text-transform: uppercase; letter-spacing: 2px;
            text-shadow: 0 0 8px rgba(0,255,65,0.4); border-bottom: 1px dashed rgba(0,255,65,0.3); padding-bottom: 4px;
        }
        body[data-theme="cyber"] button { border-radius: 0px !important; font-family: 'VT323', monospace !important; text-transform: uppercase; letter-spacing: 1px; }
        body[data-theme="cyber"] hr { border-color: rgba(0,255,65,0.2) !important; }
        body[data-theme="cyber"] p, body[data-theme="cyber"] div, body[data-theme="cyber"] span { text-shadow: 0 0 4px rgba(0,255,65,0.15); }
        body[data-theme="cyber"] #al-theme-overlay { opacity: 0; }

        /* ══════════════════════════════════════════ */
        /* 4. CADERNO                                  */
        /* ══════════════════════════════════════════ */
        body[data-theme="cappuccino"] {
            font-family: 'Caveat', cursive;
            font-size: 18px;
            background-color: #fdf6e3;
            color: #2c1810;
            background-image:
                repeating-linear-gradient(transparent, transparent 31px, #e8d5b7 31px, #e8d5b7 32px),
                linear-gradient(90deg, transparent 60px, #f0c4c4 60px, #f0c4c4 61px, transparent 61px);
            background-attachment: local;
        }
        body[data-theme="cappuccino"] div[style*="background-color: #f8f9fa"],
        body[data-theme="cappuccino"] div[style*="border: 1px solid #ddd"] {
            background-color: #fffde7 !important; border: none !important;
            border-left: 4px solid #e88d67 !important; border-radius: 2px !important;
            box-shadow: 3px 3px 0px rgba(44,24,16,0.1) !important; color: #2c1810 !important;
            transform: rotate(-0.3deg);
        }
        body[data-theme="cappuccino"] h1 { font-size: 36px; text-decoration: underline wavy #e88d67; text-underline-offset: 6px; }
        body[data-theme="cappuccino"] h2, body[data-theme="cappuccino"] h3 { color: #c0392b !important; font-weight: 700; }
        body[data-theme="cappuccino"] button { font-family: 'Caveat', cursive !important; font-size: 17px !important; border-radius: 4px !important; border-style: dashed !important; }
        body[data-theme="cappuccino"] hr { border: none !important; border-bottom: 2px dashed #d4b896 !important; }
        body[data-theme="cappuccino"] #al-theme-overlay { opacity: 0; }

        /* ══════════════════════════════════════════ */
        /* 5. CARNAVAL                                 */
        /* ══════════════════════════════════════════ */
        body[data-theme="carnival"] {
            font-family: 'Fredoka', sans-serif;
            background-color: #fffdf0;
            color: #1a1a2e;
            background-image:
                repeating-linear-gradient(
                    -45deg,
                    transparent,
                    transparent 20px,
                    rgba(255, 0, 80, 0.04) 20px,
                    rgba(255, 0, 80, 0.04) 40px
                );
            background-attachment: fixed;
        }
        body[data-theme="carnival"] div[style*="background-color: #f8f9fa"],
        body[data-theme="carnival"] div[style*="border: 1px solid #ddd"] {
            background-color: #fff7cc !important;
            border: 3px solid #ff0050 !important;
            border-radius: 20px !important;
            color: #1a1a2e !important;
            box-shadow: 5px 5px 0px #ff0050, 8px 8px 0px rgba(255,0,80,0.2) !important;
            transform: rotate(0.3deg);
        }
        body[data-theme="carnival"] h1 { color: #ff0050; text-shadow: 3px 3px 0px rgba(255,0,80,0.15); }
        body[data-theme="carnival"] h2 { color: #0066ff !important; font-weight: 700; }
        body[data-theme="carnival"] h3 { color: #ff0050 !important; font-weight: 700; }
        body[data-theme="carnival"] button {
            font-family: 'Fredoka', sans-serif !important;
            border-radius: 50px !important;
            font-weight: 600 !important;
            box-shadow: 3px 3px 0px rgba(0,0,0,0.15) !important;
        }
        body[data-theme="carnival"] hr { border: none !important; height: 4px !important; background: repeating-linear-gradient(90deg, #ff0050, #ff0050 10px, #0066ff 10px, #0066ff 20px, #ffcc00 20px, #ffcc00 30px) !important; border-radius: 2px !important; }
        body[data-theme="carnival"] #al-theme-overlay { opacity: 0; }

        /* ══════════════════════════════════════════ */
        /* 6. SAKURA                                   */
        /* ══════════════════════════════════════════ */
        body[data-theme="sakura"] {
            font-family: 'Quicksand', sans-serif;
            font-weight: 400;
            background-color: #fff5f7;
            color: #5d3a4a;
            background-image:
                radial-gradient(ellipse at 80% 20%, rgba(251,113,133,0.12) 0%, transparent 50%),
                radial-gradient(ellipse at 20% 80%, rgba(244,114,182,0.08) 0%, transparent 50%),
                radial-gradient(circle 6px at 85% 15%, rgba(251,113,133,0.15) 0%, transparent 100%),
                radial-gradient(circle 4px at 10% 70%, rgba(244,114,182,0.12) 0%, transparent 100%),
                radial-gradient(circle 5px at 70% 85%, rgba(251,113,133,0.1) 0%, transparent 100%),
                radial-gradient(circle 3px at 30% 25%, rgba(244,114,182,0.13) 0%, transparent 100%);
            background-attachment: fixed;
        }
        body[data-theme="sakura"] div[style*="background-color: #f8f9fa"],
        body[data-theme="sakura"] div[style*="border: 1px solid #ddd"] {
            background-color: rgba(255,255,255,0.7) !important;
            border: none !important;
            border-left: 3px solid #f9a8d4 !important;
            border-radius: 12px !important;
            color: #5d3a4a !important;
            box-shadow: 0 4px 20px rgba(244,114,182,0.08) !important;
        }
        body[data-theme="sakura"] h1 { color: #be185d; font-weight: 300; letter-spacing: 2px; }
        body[data-theme="sakura"] h2, body[data-theme="sakura"] h3 { color: #db2777 !important; font-weight: 600; }
        body[data-theme="sakura"] button {
            font-family: 'Quicksand', sans-serif !important;
            border-radius: 10px !important;
            font-weight: 600 !important;
        }
        body[data-theme="sakura"] hr { border: none !important; height: 1px !important; background: linear-gradient(90deg, transparent, #f9a8d4, transparent) !important; }
        body[data-theme="sakura"] #al-theme-overlay { opacity: 0; }

        /* ══════════════════════════════════════════════════ */
        /* 7. AQUARELA (PINTURA ARTÍSTICA VIBRANTE)          */
        /* ══════════════════════════════════════════════════ */
        body[data-theme="aquarela"] {
            font-family: 'Kalam', cursive, sans-serif;
            font-size: 17px;
            background-color: #fcf8f2;
            color: #242436;
            background-image:
                radial-gradient(ellipse 480px 320px at 8% 12%, rgba(2, 132, 199, 0.22) 0%, rgba(2, 132, 199, 0.08) 60%, transparent 100%),
                radial-gradient(ellipse 420px 290px at 88% 10%, rgba(245, 158, 11, 0.22) 0%, rgba(245, 158, 11, 0.06) 60%, transparent 100%),
                radial-gradient(ellipse 400px 300px at 92% 80%, rgba(225, 29, 72, 0.18) 0%, rgba(225, 29, 72, 0.05) 60%, transparent 100%),
                radial-gradient(ellipse 380px 260px at 12% 88%, rgba(16, 185, 129, 0.20) 0%, rgba(16, 185, 129, 0.06) 60%, transparent 100%),
                radial-gradient(ellipse 340px 240px at 50% 50%, rgba(124, 58, 237, 0.14) 0%, rgba(124, 58, 237, 0.04) 65%, transparent 100%),
                radial-gradient(circle 3px at 18% 28%, rgba(2, 132, 199, 0.5) 0%, transparent 100%),
                radial-gradient(circle 4.5px at 22% 32%, rgba(225, 29, 72, 0.45) 0%, transparent 100%),
                radial-gradient(circle 2.5px at 78% 22%, rgba(245, 158, 11, 0.6) 0%, transparent 100%),
                radial-gradient(circle 3.5px at 84% 65%, rgba(124, 58, 237, 0.45) 0%, transparent 100%),
                radial-gradient(circle 4px at 28% 75%, rgba(16, 185, 129, 0.5) 0%, transparent 100%),
                radial-gradient(circle 2px at 60% 85%, rgba(225, 29, 72, 0.4) 0%, transparent 100%),
                radial-gradient(circle 3px at 45% 15%, rgba(2, 132, 199, 0.4) 0%, transparent 100%),
                radial-gradient(circle 1px at 30% 40%, rgba(0,0,0,0.03) 0%, transparent 100%),
                radial-gradient(circle 1px at 70% 60%, rgba(0,0,0,0.025) 0%, transparent 100%);
            background-attachment: fixed;
        }

        body[data-theme="aquarela"] div[style*="background-color: #f8f9fa"],
        body[data-theme="aquarela"] div[style*="border: 1px solid #ddd"] {
            background: linear-gradient(135deg, rgba(255, 255, 255, 0.86) 0%, rgba(255, 252, 246, 0.80) 50%, rgba(246, 250, 255, 0.82) 100%) !important;
            border: 2px solid transparent !important;
            border-left: 6px solid #0284c7 !important;
            border-radius: 20px 14px 22px 16px !important;
            color: #242436 !important;
            box-shadow:
                0 14px 35px -8px rgba(2, 132, 199, 0.15),
                0 6px 20px -4px rgba(225, 29, 72, 0.10),
                inset 0 0 35px rgba(255, 255, 255, 0.7) !important;
            backdrop-filter: blur(12px);
            transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        body[data-theme="aquarela"] div[style*="background-color: #f8f9fa"]:hover,
        body[data-theme="aquarela"] div[style*="border: 1px solid #ddd"]:hover {
            transform: translateY(-2px);
            box-shadow:
                0 18px 40px -6px rgba(2, 132, 199, 0.20),
                0 8px 24px -2px rgba(225, 29, 72, 0.14),
                inset 0 0 35px rgba(255, 255, 255, 0.8) !important;
        }

        body[data-theme="aquarela"] h1 {
            font-family: 'Caveat', cursive, sans-serif !important;
            font-size: 40px !important;
            font-weight: 700 !important;
            background: linear-gradient(125deg, #0369a1 0%, #6d28d9 30%, #be123c 65%, #c2410c 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            letter-spacing: 0.5px;
            filter: drop-shadow(2px 2px 8px rgba(109, 40, 217, 0.18));
            margin: 0;
            line-height: 1.15;
        }

        body[data-theme="aquarela"] h2 {
            font-family: 'Caveat', cursive, sans-serif !important;
            font-size: 28px !important;
            font-weight: 700 !important;
            color: #1e40af !important;
            text-shadow: 1px 1px 4px rgba(30, 64, 175, 0.15);
            margin-top: 18px !important;
        }

        body[data-theme="aquarela"] h3 {
            font-family: 'Caveat', cursive, sans-serif !important;
            font-size: 24px !important;
            font-weight: 700 !important;
            color: #be123c !important;
            text-shadow: 1px 1px 4px rgba(190, 18, 60, 0.12);
        }

        body[data-theme="aquarela"] button {
            font-family: 'Kalam', cursive, sans-serif !important;
            font-size: 15px !important;
            font-weight: 700 !important;
            border-radius: 50px !important;
            transition: all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1) !important;
        }
        body[data-theme="aquarela"] button:hover { transform: translateY(-2px) scale(1.03) !important; }
        body[data-theme="aquarela"] button:active { transform: scale(0.97) !important; }
        body[data-theme="aquarela"] button[onclick*="copyFromData"][onclick*="ePt"] { background: linear-gradient(135deg, #059669, #0284c7) !important; border: none !important; color: white !important; box-shadow: 0 4px 15px rgba(5, 150, 105, 0.3) !important; }
        body[data-theme="aquarela"] button[onclick*="copyFromData"][onclick*="eEs"] { background: linear-gradient(135deg, #e11d48, #d97706) !important; border: none !important; color: white !important; box-shadow: 0 4px 15px rgba(225, 29, 72, 0.3) !important; }
        body[data-theme="aquarela"] button[onclick*="switchMainView('cleaning')"] { background: linear-gradient(135deg, #2563eb, #7c3aed) !important; border: none !important; color: white !important; box-shadow: 0 4px 15px rgba(37, 99, 235, 0.3) !important; }
        body[data-theme="aquarela"] button[onclick*="switchMainView('occupancy')"] { background: linear-gradient(135deg, #059669, #10b981) !important; border: none !important; color: white !important; box-shadow: 0 4px 15px rgba(5, 150, 105, 0.3) !important; }
        body[data-theme="aquarela"] button[onclick*="switchMainView('laundry')"] { background: linear-gradient(135deg, #0284c7, #06b6d4) !important; border: none !important; color: white !important; box-shadow: 0 4px 15px rgba(2, 132, 199, 0.3) !important; }
        body[data-theme="aquarela"] button[onclick*="switchMainView('payments')"] { background: linear-gradient(135deg, #8b5cf6, #ec4899) !important; border: none !important; color: white !important; box-shadow: 0 4px 15px rgba(139, 92, 246, 0.3) !important; }
        body[data-theme="aquarela"] button[onclick*="switchMainView('hostkit')"] { background: linear-gradient(135deg, #0d9488, #0284c7) !important; border: none !important; color: white !important; box-shadow: 0 4px 15px rgba(13, 148, 136, 0.3) !important; }

        body[data-theme="aquarela"] hr {
            border: none !important;
            height: 4px !important;
            background: linear-gradient(90deg, transparent 0%, rgba(2, 132, 199, 0.5) 15%, rgba(124, 58, 237, 0.5) 38%, rgba(225, 29, 72, 0.5) 65%, rgba(245, 158, 11, 0.45) 85%, transparent 100%) !important;
            border-radius: 50px !important;
            margin: 20px 0 !important;
            filter: blur(0.25px);
        }

        body[data-theme="aquarela"] .theme-popup { background: rgba(255, 255, 255, 0.95) !important; border: 2px solid rgba(124, 58, 237, 0.25) !important; box-shadow: 0 15px 45px rgba(2, 132, 199, 0.2) !important; backdrop-filter: blur(20px); }
        body[data-theme="aquarela"] .theme-popup-item { font-family: 'Kalam', cursive, sans-serif !important; font-size: 15px !important; font-weight: 700; }
        body[data-theme="aquarela"] .theme-popup-item.active { background: linear-gradient(135deg, rgba(2, 132, 199, 0.15), rgba(225, 29, 72, 0.12)) !important; color: #1e40af !important; }
        body[data-theme="aquarela"] #al-theme-overlay { opacity: 0; }

        /* ══════════════════════════════════════════════════ */
        /* 8. JORNAL                                         */
        /* ══════════════════════════════════════════════════ */
        body[data-theme="jornal"] {
            font-family: 'Playfair Display', serif;
            background-color: #f0ebe2;
            color: #1a1a1a;
            background-image:
                repeating-linear-gradient(90deg, transparent, transparent calc(50% - 1px), rgba(0,0,0,0.04) calc(50% - 1px), rgba(0,0,0,0.04) calc(50% + 1px), transparent calc(50% + 1px)),
                radial-gradient(ellipse at 20% 30%, rgba(180,160,120,0.08) 0%, transparent 50%),
                radial-gradient(ellipse at 80% 70%, rgba(160,140,100,0.06) 0%, transparent 50%),
                linear-gradient(to bottom, rgba(0,0,0,0.01) 0%, rgba(0,0,0,0.04) 100%);
            background-attachment: fixed;
        }
        body[data-theme="jornal"] div[style*="background-color: #f8f9fa"],
        body[data-theme="jornal"] div[style*="border: 1px solid #ddd"] {
            background-color: rgba(255,255,252,0.7) !important; border: 1px solid #1a1a1a !important;
            border-top: 3px double #1a1a1a !important; border-radius: 0px !important;
            color: #1a1a1a !important; box-shadow: none !important;
        }
        body[data-theme="jornal"] h1 { font-weight: 900; font-size: 32px; text-transform: uppercase; letter-spacing: 2px; border-bottom: 3px double #1a1a1a; padding-bottom: 8px; line-height: 1.1; }
        body[data-theme="jornal"] h2 { color: #1a1a1a !important; font-weight: 700; font-style: italic; font-size: 18px; border-top: 1px solid #1a1a1a; padding-top: 6px; margin-top: 20px; }
        body[data-theme="jornal"] h3 { color: #444 !important; font-weight: 600; font-variant: small-caps; letter-spacing: 1px; }
        body[data-theme="jornal"] button { font-family: 'Playfair Display', serif !important; border-radius: 0px !important; font-variant: small-caps; letter-spacing: 1px; border: 1.5px solid #1a1a1a !important; font-weight: 600 !important; }
        body[data-theme="jornal"] hr { border: none !important; height: 1px !important; background: #1a1a1a !important; margin: 18px 0 !important; }
        body[data-theme="jornal"] #al-theme-overlay { opacity: 0; }
        body[data-theme="jornal"]::before { content: "✦ EDIÇÃO DIÁRIA ✦"; display: block; text-align: center; font-family: 'Playfair Display', serif; font-variant: small-caps; font-size: 11px; letter-spacing: 4px; color: rgba(0,0,0,0.35); border-bottom: 1px solid rgba(0,0,0,0.1); border-top: 1px solid rgba(0,0,0,0.1); padding: 4px 0; margin: -10px 0 14px 0; }

        /* ══════════════════════════════════════════════════ */
        /* 9. QUADRO NEGRO                                   */
        /* ══════════════════════════════════════════════════ */
        body[data-theme="quadro"] {
            font-family: 'Patrick Hand', cursive;
            font-size: 18px;
            background-color: #1a2e1a;
            color: #e2ddd0;
            background-image:
                linear-gradient(to bottom, #3e2b1a 0px, #5a3f24 4px, #3e2b1a 6px, transparent 7px),
                radial-gradient(ellipse 400px 300px at 25% 35%, rgba(255,255,255,0.018) 0%, transparent 100%),
                radial-gradient(ellipse 350px 250px at 70% 60%, rgba(255,255,255,0.015) 0%, transparent 100%),
                radial-gradient(ellipse 200px 150px at 55% 20%, rgba(255,255,255,0.01) 0%, transparent 100%),
                radial-gradient(circle 2px at 8% 25%, rgba(255,255,255,0.06) 0%, transparent 100%),
                radial-gradient(circle 3px at 15% 60%, rgba(255,255,255,0.04) 0%, transparent 100%),
                radial-gradient(circle 2px at 25% 45%, rgba(255,255,255,0.05) 0%, transparent 100%),
                radial-gradient(circle 1.5px at 35% 80%, rgba(255,255,255,0.06) 0%, transparent 100%),
                radial-gradient(circle 2px at 45% 20%, rgba(255,255,255,0.04) 0%, transparent 100%),
                radial-gradient(circle 3px at 55% 70%, rgba(255,255,255,0.03) 0%, transparent 100%),
                radial-gradient(circle 2px at 65% 35%, rgba(255,255,255,0.05) 0%, transparent 100%),
                radial-gradient(circle 1.5px at 75% 55%, rgba(255,255,255,0.04) 0%, transparent 100%),
                radial-gradient(circle 2px at 85% 15%, rgba(255,255,255,0.06) 0%, transparent 100%),
                radial-gradient(circle 3px at 92% 75%, rgba(255,255,255,0.03) 0%, transparent 100%),
                radial-gradient(circle 1px at 50% 90%, rgba(255,255,255,0.05) 0%, transparent 100%);
            background-attachment: fixed;
        }
        body[data-theme="quadro"] div[style*="background-color: #f8f9fa"],
        body[data-theme="quadro"] div[style*="border: 1px solid #ddd"] {
            background: transparent !important; border: 2px dashed rgba(255,255,255,0.35) !important;
            border-radius: 4px !important; color: #e2ddd0 !important; box-shadow: none !important; position: relative;
        }
        body[data-theme="quadro"] h1 { color: #ffffff; font-size: 34px; text-shadow: 1px 1px 3px rgba(0,0,0,0.3), 0 0 8px rgba(255,255,255,0.08); text-decoration: underline; text-underline-offset: 6px; text-decoration-style: solid; text-decoration-color: rgba(255,255,255,0.4); }
        body[data-theme="quadro"] h2 { color: #ffe066 !important; font-weight: 400; text-shadow: 0 0 6px rgba(255,224,102,0.15); }
        body[data-theme="quadro"] h3 { color: #7ecfff !important; font-weight: 400; text-shadow: 0 0 6px rgba(126,207,255,0.15); }
        body[data-theme="quadro"] button { font-family: 'Patrick Hand', cursive !important; font-size: 16px !important; border-radius: 4px !important; border: 2px dashed rgba(255,255,255,0.4) !important; background: transparent !important; color: #e2ddd0 !important; }
        body[data-theme="quadro"] button:hover { background: rgba(255,255,255,0.08) !important; }
        body[data-theme="quadro"] hr { border: none !important; height: 0px !important; border-bottom: 2px dashed rgba(255,255,255,0.2) !important; }
        body[data-theme="quadro"] #al-theme-overlay { opacity: 0; }
        body[data-theme="quadro"]::after { content: "▬▬"; position: fixed; bottom: 12px; right: 16px; font-size: 22px; color: rgba(255,255,255,0.12); letter-spacing: -2px; pointer-events: none; z-index: 0; }

        /* ══════════════════════════════════════════ */
        /* ANIMAÇÕES                                   */
        /* ══════════════════════════════════════════ */
        @keyframes pulse {
            0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(244,63,94,0.7); }
            70% { transform: scale(1); box-shadow: 0 0 0 8px rgba(244,63,94,0); }
            100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(244,63,94,0); }
        }

        /* ══════════════════════════════════════════ */
        /* AJUSTES ESCUROS PARA POPUP + BOTÕES        */
        /* ══════════════════════════════════════════ */
        body[data-theme="outono"] .theme-popup,
        body[data-theme="cyber"] .theme-popup,
        body[data-theme="quadro"] .theme-popup { background: rgba(12,12,12,0.95) !important; border-color: rgba(255,255,255,0.15) !important; color: #fff !important; }
        body[data-theme="outono"] .theme-popup-item:hover,
        body[data-theme="cyber"] .theme-popup-item:hover,
        body[data-theme="quadro"] .theme-popup-item:hover { background: rgba(255,255,255,0.08) !important; }
        body[data-theme="outono"] .theme-popup-item.active { background: rgba(245,158,11,0.15) !important; }
        body[data-theme="cyber"] .theme-popup-item.active { background: rgba(0,255,65,0.12) !important; }
        body[data-theme="quadro"] .theme-popup-item.active { background: rgba(255,224,102,0.12) !important; }
        body[data-theme="outono"] .clock-btn,
        body[data-theme="cyber"] .clock-btn,
        body[data-theme="quadro"] .clock-btn { background-color: rgba(10,10,10,0.85) !important; border-color: rgba(255,255,255,0.2) !important; }

        /* ══════════════════════════════════════════ */
        /* COMPONENTES EXCLUSIVOS DO TEMA OUTONO      */
        /* ══════════════════════════════════════════ */
        .pulse-dot { width: 8px; height: 8px; border-radius: 50%; display: inline-block; margin-right: 4px; animation: pulse 1.6s infinite; }
        .pulse-red { background-color: #f43f5e; box-shadow: 0 0 0 0 rgba(244,63,94,0.7); }
        .pulse-green { background-color: #10b981; box-shadow: 0 0 0 0 rgba(16,185,129,0.7); }
        .stat-box { background: rgba(18,16,14,0.7); border: 1px solid rgba(245,158,11,0.2); border-radius: 16px; padding: 18px; }
        .stat-val { font-size: 26px; font-weight: 800; color: #ffffff; margin-top: 4px; }
        .bar-bg { height: 6px; background: rgba(255,255,255,0.08); border-radius: 3px; overflow: hidden; margin-top: 10px; }
        .bar-fill { height: 100%; background: linear-gradient(90deg, #f59e0b, #ea580c); border-radius: 3px; }
        .segment-btn { font-family: inherit; padding: 10px 20px; font-size: 14px; font-weight: 600; border-radius: 12px; cursor: pointer; border: 1px solid rgba(245,158,11,0.2); background: rgba(255,255,255,0.04); color: #fff8f0; transition: all 0.25s ease; }
        .segment-btn.active-cleaning { background: linear-gradient(135deg, #f59e0b, #d97706); color: #000; font-weight: 700; box-shadow: 0 4px 15px rgba(245,158,11,0.35); border-color: #f59e0b; }
        .segment-btn.active-occupancy { background: linear-gradient(135deg, #10b981, #059669); color: #fff; font-weight: 700; box-shadow: 0 4px 15px rgba(16,185,129,0.35); border-color: #10b981; }
        .segment-btn.active-laundry { background: linear-gradient(135deg, #0284c7, #0369a1); color: #fff; font-weight: 700; box-shadow: 0 4px 15px rgba(2,132,199,0.35); border-color: #0284c7; }
        .segment-btn.active-payments { background: linear-gradient(135deg, #8b5cf6, #6d28d9); color: #fff; font-weight: 700; box-shadow: 0 4px 15px rgba(139,92,246,0.35); border-color: #8b5cf6; }
        .segment-btn.active-hostkit { background: linear-gradient(135deg, #0d9488, #0f766e); color: #fff; font-weight: 700; box-shadow: 0 4px 15px rgba(13,148,136,0.35); border-color: #0d9488; }
        body[data-theme="outono"] .clock-btn.active { background: linear-gradient(135deg, #ea580c, #c2410c) !important; box-shadow: 0 0 15px rgba(234,88,12,0.5) !important; border-color: transparent !important; }

        /* ══════════════════════════════════════════ */
        /* COMPONENTES DE STOCK DE LAVANDARIA         */
        /* ══════════════════════════════════════════ */
        .laundry-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
            gap: 10px;
            margin-top: 14px;
        }
        .laundry-item-card {
            border: 1px solid rgba(0,0,0,0.1);
            background: rgba(255,255,255,0.7);
            border-radius: 12px;
            padding: 12px 10px;
            text-align: center;
            box-shadow: 0 2px 6px rgba(0,0,0,0.04);
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
        }
        body[data-theme="outono"] .laundry-item-card {
            background: rgba(255,255,255,0.05);
            border-color: rgba(245,158,11,0.25);
            color: #fff8f0;
        }
        body[data-theme="cyber"] .laundry-item-card {
            background: rgba(0,255,65,0.05);
            border-color: #00ff41;
            color: #00ff41;
            border-radius: 0;
        }
        body[data-theme="quadro"] .laundry-item-card {
            background: rgba(255,255,255,0.05);
            border: 1px dashed rgba(255,255,255,0.3);
            color: #e2ddd0;
        }
        .laundry-item-val {
            font-size: 22px;
            font-weight: 800;
            margin: 4px 0 2px 0;
            color: #0284c7;
        }
        body[data-theme="outono"] .laundry-item-val { color: #f59e0b; }
        body[data-theme="cyber"] .laundry-item-val { color: #00ff41; }
        body[data-theme="quadro"] .laundry-item-val { color: #ffe066; }
        .laundry-item-lbl {
            font-size: 11px;
            font-weight: 600;
            opacity: 0.8;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            line-height: 1.2;
        }

        /* ══════════════════════════════════════════ */
        /* COMPONENTES DE DEFINIÇÕES E DISPOSITIVOS   */
        /* ══════════════════════════════════════════ */
        .toggle-switch-container {
            display: flex;
            align-items: center;
            justify-content: space-between;
            background: rgba(255,255,255,0.7);
            border: 1px solid rgba(0,0,0,0.1);
            border-radius: 14px;
            padding: 16px 20px;
            margin-bottom: 18px;
            box-shadow: 0 2px 6px rgba(0,0,0,0.03);
        }
        body[data-theme="outono"] .toggle-switch-container {
            background: rgba(255,255,255,0.05);
            border-color: rgba(245,158,11,0.25);
        }
        body[data-theme="cyber"] .toggle-switch-container {
            background: rgba(0,255,65,0.05);
            border-color: #00ff41;
            border-radius: 0;
        }
        body[data-theme="quadro"] .toggle-switch-container {
            background: rgba(255,255,255,0.05);
            border: 1px dashed rgba(255,255,255,0.3);
        }
        .toggle-pill {
            display: inline-flex;
            align-items: center;
            cursor: pointer;
            padding: 8px 18px;
            border-radius: 30px;
            font-size: 14px;
            font-weight: 700;
            border: none;
            transition: all 0.2s ease;
        }
        .toggle-pill.active {
            background: linear-gradient(135deg, #10b981, #059669);
            color: white;
            box-shadow: 0 3px 10px rgba(16,185,129,0.4);
        }
        .toggle-pill.inactive {
            background: #6c757d;
            color: white;
            opacity: 0.85;
        }
        .device-card {
            border: 1px solid rgba(0,0,0,0.1);
            border-radius: 12px;
            padding: 14px 16px;
            background: rgba(255,255,255,0.7);
            margin-bottom: 10px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 8px;
        }
        body[data-theme="outono"] .device-card {
            background: rgba(255,255,255,0.05);
            border-color: rgba(245,158,11,0.2);
        }
        body[data-theme="cyber"] .device-card {
            background: rgba(0,255,65,0.05);
            border-color: #00ff41;
            border-radius: 0;
        }
        body[data-theme="quadro"] .device-card {
            background: rgba(255,255,255,0.05);
            border: 1px dashed rgba(255,255,255,0.3);
        }
        .log-day-box,
        details.log-day-accordion {
            border: 1px solid rgba(0,0,0,0.1);
            border-radius: 12px;
            background: rgba(255,255,255,0.7);
            margin-bottom: 10px;
            overflow: hidden;
            transition: all 0.2s ease;
        }
        details.log-day-accordion summary {
            list-style: none;
            outline: none;
            color: #007bff;
        }
        details.log-day-accordion summary::-webkit-details-marker {
            display: none;
        }
        details.log-day-accordion summary:hover {
            background: rgba(0,123,255,0.05);
        }
        details.log-day-accordion[open] {
            box-shadow: 0 4px 12px rgba(0,0,0,0.05);
        }
        details.log-day-accordion[open] summary {
            border-bottom: 1px solid rgba(0,0,0,0.06);
            background: rgba(0,123,255,0.04);
        }
        details.log-day-accordion summary .log-day-arrow {
            transition: transform 0.2s ease;
            display: inline-block;
        }
        details.log-day-accordion[open] summary .log-day-arrow {
            transform: rotate(180deg);
        }

        body[data-theme="outono"] details.log-day-accordion,
        body[data-theme="outono"] .log-day-box {
            background: rgba(255,255,255,0.04) !important;
            border-color: rgba(245,158,11,0.2) !important;
        }
        body[data-theme="outono"] details.log-day-accordion summary {
            color: #f59e0b !important;
        }

        body[data-theme="cyber"] details.log-day-accordion,
        body[data-theme="cyber"] .log-day-box {
            background: rgba(0,255,65,0.04) !important;
            border-color: #00ff41 !important;
            border-radius: 0 !important;
        }
        body[data-theme="cyber"] details.log-day-accordion summary {
            color: #00ff41 !important;
        }

        body[data-theme="quadro"] details.log-day-accordion,
        body[data-theme="quadro"] .log-day-box {
            background: rgba(255,255,255,0.04) !important;
            border: 1px dashed rgba(255,255,255,0.3) !important;
        }
        body[data-theme="quadro"] details.log-day-accordion summary {
            color: #ffe066 !important;
        }

        /* ══════════════════════════════════════════ */
        /* BARRA SUPERIOR (LADO A LADO) & MENU        */
        /* ══════════════════════════════════════════ */
        body > h1:not(.al-badge-title), header > h1:not(.al-badge-title), .header > h1:not(.al-badge-title), #title, .page-title {
            display: none !important;
        }

        .top-navbar-row {
            display: flex !important;
            align-items: flex-start !important;
            justify-content: space-between !important;
            gap: 16px !important;
            width: 100% !important;
            margin-top: 10px !important;
            margin-bottom: 18px !important;
            position: relative !important;
            box-sizing: border-box !important;
        }

        .al-badge-title {
            display: inline-flex !important;
            align-items: center !important;
            justify-content: center !important;
            text-align: center !important;
            gap: 8px !important;
            background: linear-gradient(135deg, #007bff, #0056b3) !important;
            color: #ffffff !important;
            -webkit-text-fill-color: #ffffff !important;
            padding: 0 18px !important;
            height: 46px !important;
            border-radius: 11px !important;
            font-size: 22px !important;
            font-weight: 800 !important;
            font-family: 'Plus Jakarta Sans', sans-serif !important;
            box-shadow: 0 4px 14px rgba(0, 123, 255, 0.35) !important;
            border: 2px solid #007bff !important;
            letter-spacing: 0.3px !important;
            white-space: nowrap !important;
            line-height: 1 !important;
            user-select: none !important;
            margin: 0 !important;
            flex-shrink: 0 !important;
            cursor: pointer !important;
            outline: none !important;
            transition: transform 0.18s ease, filter 0.18s ease, box-shadow 0.18s ease !important;
            text-decoration: none !important;
            text-shadow: none !important;
            text-transform: none !important;
            box-sizing: border-box !important;
        }
        .al-badge-title:hover {
            transform: translateY(-1px) scale(1.02) !important;
            filter: brightness(1.06) !important;
        }
        .al-badge-title:active {
            transform: translateY(1px) scale(0.98) !important;
        }

        .al-section-title-badge {
            display: inline-flex !important;
            align-items: center !important;
            gap: 10px !important;
            background: linear-gradient(135deg, #007bff, #0056b3) !important;
            color: #ffffff !important;
            padding: 12px 22px !important;
            border-radius: 12px !important;
            font-size: 22px !important;
            font-weight: 800 !important;
            font-family: 'Plus Jakarta Sans', sans-serif !important;
            box-shadow: 0 4px 14px rgba(0, 123, 255, 0.3) !important;
            border: 2px solid #007bff !important;
            letter-spacing: 0.3px !important;
            line-height: 1.2 !important;
            user-select: none !important;
            box-sizing: border-box !important;
        }

        /* Estilos Adaptados por Tema para o Título Casas do Martim e Título da Secção */
        body[data-theme="outono"] .al-badge-title,
        body[data-theme="outono"] .al-section-title-badge {
            background: linear-gradient(135deg, rgba(245,158,11,0.25), rgba(234,88,12,0.35)) !important;
            border: 2px solid rgba(245,158,11,0.5) !important;
            color: #fff8f0 !important;
            -webkit-text-fill-color: #fff8f0 !important;
            font-family: 'Outfit', sans-serif !important;
            font-size: 22px !important;
            box-shadow: 0 4px 20px rgba(245,158,11,0.3) !important;
        }

        body[data-theme="cyber"] .al-badge-title,
        body[data-theme="cyber"] .al-section-title-badge {
            background: rgba(0,255,65,0.12) !important;
            border: 2px solid #00ff41 !important;
            border-radius: 0px !important;
            color: #00ff41 !important;
            -webkit-text-fill-color: #00ff41 !important;
            font-family: 'VT323', monospace !important;
            font-size: 25px !important;
            text-shadow: 0 0 10px rgba(0,255,65,0.6) !important;
            box-shadow: 0 0 15px rgba(0,255,65,0.25) !important;
        }

        body[data-theme="cappuccino"] .al-badge-title,
        body[data-theme="cappuccino"] .al-section-title-badge {
            background: #fffde7 !important;
            border: 2px dashed #e88d67 !important;
            border-radius: 6px !important;
            color: #2c1810 !important;
            -webkit-text-fill-color: #2c1810 !important;
            font-family: 'Caveat', cursive !important;
            font-size: 25px !important;
            box-shadow: 3px 3px 0px rgba(44,24,16,0.15) !important;
        }

        body[data-theme="carnival"] .al-badge-title,
        body[data-theme="carnival"] .al-section-title-badge {
            background: #fff7cc !important;
            border: 3px solid #ff0050 !important;
            border-radius: 30px !important;
            color: #ff0050 !important;
            -webkit-text-fill-color: #ff0050 !important;
            font-family: 'Fredoka', sans-serif !important;
            font-size: 21px !important;
            box-shadow: 4px 4px 0px #ff0050 !important;
        }

        body[data-theme="sakura"] .al-badge-title,
        body[data-theme="sakura"] .al-section-title-badge {
            background: rgba(255,255,255,0.9) !important;
            border: 2px solid #f9a8d4 !important;
            border-radius: 14px !important;
            color: #be185d !important;
            -webkit-text-fill-color: #be185d !important;
            font-family: 'Quicksand', sans-serif !important;
            font-size: 21px !important;
            box-shadow: 0 4px 15px rgba(244,114,182,0.25) !important;
        }

        body[data-theme="aquarela"] .al-badge-title,
        body[data-theme="aquarela"] .al-section-title-badge {
            background: linear-gradient(135deg, rgba(2, 132, 199, 0.22) 0%, rgba(124, 58, 237, 0.2) 50%, rgba(225, 29, 72, 0.2) 100%) !important;
            border: 2px solid #0284c7 !important;
            border-radius: 16px !important;
            color: #0369a1 !important;
            -webkit-text-fill-color: #0369a1 !important;
            font-family: 'Kalam', cursive, sans-serif !important;
            font-size: 22px !important;
            font-weight: 700 !important;
            box-shadow: 0 6px 20px rgba(2, 132, 199, 0.25) !important;
            backdrop-filter: blur(10px) !important;
        }

        body[data-theme="jornal"] .al-badge-title,
        body[data-theme="jornal"] .al-section-title-badge {
            background: #ffffff !important;
            border: 2px solid #1a1a1a !important;
            border-radius: 0px !important;
            color: #1a1a1a !important;
            -webkit-text-fill-color: #1a1a1a !important;
            font-family: 'Playfair Display', serif !important;
            font-size: 20px !important;
            font-variant: small-caps !important;
            box-shadow: none !important;
        }

        body[data-theme="quadro"] .al-badge-title,
        body[data-theme="quadro"] .al-section-title-badge {
            background: rgba(255,255,255,0.06) !important;
            border: 2px dashed rgba(255,255,255,0.5) !important;
            border-radius: 6px !important;
            color: #ffffff !important;
            -webkit-text-fill-color: #ffffff !important;
            font-family: 'Patrick Hand', cursive !important;
            font-size: 25px !important;
            text-shadow: 0 0 6px rgba(255,255,255,0.25) !important;
            box-shadow: none !important;
        }

        .floating-menu-container {
            position: relative !important;
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            justify-content: flex-start !important;
            z-index: 100 !important;
            margin-left: auto !important;
            margin-top: 0 !important;
            padding-top: 0 !important;
            flex-shrink: 0 !important;
            width: 46px !important;
            height: 46px !important;
        }
        .menu-trigger-btn {
            background: none !important;
            border: none !important;
            padding: 0 !important;
            margin: 0 !important;
            cursor: pointer !important;
            outline: none !important;
            transition: transform 0.2s ease, opacity 0.2s ease !important;
            display: block !important;
            height: 46px !important;
            width: 46px !important;
            box-sizing: border-box !important;
        }
        .menu-trigger-btn:hover {
            transform: scale(1.05);
            opacity: 0.92;
        }
        .menu-trigger-btn:active {
            transform: scale(0.96);
        }
        .menu-trigger-img {
            height: 46px !important;
            width: 46px !important;
            object-fit: cover !important;
            border-radius: 11px !important;
            box-shadow: 0 4px 14px rgba(0,0,0,0.18) !important;
            display: block !important;
            margin: 0 !important;
            padding: 0 !important;
        }
        .calendar-quick-btn {
            position: absolute !important;
            top: 54px !important;
            right: 0 !important;
            background: #ffffff !important;
            border: 1px solid rgba(0,0,0,0.12) !important;
            border-radius: 11px !important;
            width: 44px !important;
            height: 44px !important;
            font-size: 22px !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            cursor: pointer !important;
            outline: none !important;
            box-shadow: 0 4px 14px rgba(0,0,0,0.15) !important;
            transition: transform 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease !important;
            margin: 0 !important;
            padding: 0 !important;
            flex-shrink: 0 !important;
            z-index: 100 !important;
        }
        .calendar-quick-btn:hover {
            transform: scale(1.08);
            box-shadow: 0 6px 18px rgba(0,0,0,0.22);
        }
        .calendar-quick-btn:active {
            transform: scale(0.96);
        }
        .calendar-quick-btn.active {
            background: #0284c7 !important;
            border-color: #0284c7 !important;
            color: #ffffff !important;
            box-shadow: 0 0 0 2px rgba(2, 132, 199, 0.4);
        }
        .floating-sub-items {
            position: absolute !important;
            top: 54px !important;
            left: 50% !important;
            transform: translateX(-50%) !important;
            right: auto !important;
            display: flex !important;
            flex-direction: column !important;
            gap: 10px !important;
            align-items: center !important;
            transition: opacity 0.25s ease, transform 0.25s ease, max-height 0.25s ease !important;
            transform-origin: top center !important;
            z-index: 101 !important;
        }
        .floating-sub-items.with-calendar {
            top: 108px !important;
        }
        .floating-sub-items.menu-collapsed {
            opacity: 0 !important;
            transform: translateX(-50%) translateY(-8px) !important;
            pointer-events: none !important;
            max-height: 0 !important;
            overflow: hidden !important;
        }
        .floating-sub-items.menu-expanded {
            opacity: 1 !important;
            transform: translateX(-50%) translateY(0) !important;
            pointer-events: auto !important;
            max-height: 350px !important;
        }

        /* ══════════════════════════════════════════ */
        /* CABEÇALHO RETRÁTIL (TRANSIÇÃO SUAVE)       */
        /* ══════════════════════════════════════════ */
        .collapsible-header-section {
            display: block !important;
            width: 100% !important;
            clear: both !important;
            transition: max-height 0.22s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.2s ease, transform 0.22s cubic-bezier(0.25, 1, 0.5, 1), margin-bottom 0.22s ease !important;
            overflow: hidden !important;
            transform-origin: top left !important;
            will-change: max-height, opacity, transform;
        }
        .collapsible-header-section.header-collapsed {
            max-height: 0 !important;
            opacity: 0 !important;
            margin-bottom: 0 !important;
            pointer-events: none !important;
            transform: translateY(-8px) !important;
        }
        .collapsible-header-section.header-expanded {
            max-height: 360px !important;
            opacity: 1 !important;
            margin-bottom: 18px !important;
            pointer-events: auto !important;
            transform: translateY(0) !important;
        }

        /* ══════════════════════════════════════════ */
        /* PAINEL HOSTKIT (AUTO-FATURAÇÃO & STATS)    */
        /* ══════════════════════════════════════════ */
        .hk-wrap { display: flex; flex-direction: column; gap: 16px; }
        .hk-meta-bar {
            display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;
            padding: 12px 16px; border-radius: 12px;
            background: rgba(13, 148, 136, 0.08); border: 1px solid rgba(13, 148, 136, 0.25);
            font-size: 13px;
        }
        .hk-tablist { display: flex; gap: 8px; flex-wrap: wrap; }
        .hk-tab-btn {
            padding: 10px 16px; border-radius: 10px; font-weight: 700; font-size: 14px; cursor: pointer;
            border: 1.5px solid rgba(13, 148, 136, 0.35); background: rgba(255, 255, 255, 0.7); color: #0f766e;
            transition: transform 0.15s ease, background-color 0.2s ease;
        }
        .hk-tab-btn[aria-selected="true"] {
            background: linear-gradient(135deg, #0d9488, #0f766e); color: #ffffff; border-color: #0d9488;
            box-shadow: 0 4px 12px rgba(13, 148, 136, 0.25);
        }
        .hk-tab-btn:focus-visible, .hk-input:focus-visible, .hk-select:focus-visible {
            outline: 2px solid #0d9488; outline-offset: 2px;
        }
        .hk-kpi-grid {
            display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 12px;
        }
        .hk-card {
            background: rgba(255, 255, 255, 0.78); border: 1px solid rgba(0, 0, 0, 0.1);
            border-radius: 14px; padding: 14px 16px; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
        }
        .hk-card-label { font-size: 12px; opacity: 0.75; font-weight: 700; text-transform: uppercase; letter-spacing: 0.4px; }
        .hk-card-val { font-size: 24px; font-weight: 800; margin-top: 6px; font-variant-numeric: tabular-nums; }
        .hk-card-sub { font-size: 12px; opacity: 0.78; margin-top: 4px; font-variant-numeric: tabular-nums; }
        .hk-panel {
            background: rgba(255, 255, 255, 0.78); border: 1px solid rgba(0, 0, 0, 0.1);
            border-radius: 14px; padding: 16px; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
        }
        .hk-panel h2 { margin-top: 0; font-size: 17px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; }
        .hk-filters { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin-bottom: 12px; }
        .hk-input, .hk-select {
            padding: 8px 12px; border-radius: 8px; border: 1px solid rgba(0, 0, 0, 0.18);
            background: rgba(255, 255, 255, 0.92); color: #111827; font-size: 13px; font-family: inherit;
        }
        .hk-input { flex: 1 1 200px; min-width: 170px; }
        .hk-table-wrap { overflow-x: auto; border-radius: 10px; border: 1px solid rgba(0, 0, 0, 0.08); }
        .hk-table { width: 100%; border-collapse: collapse; font-size: 13px; }
        .hk-table th, .hk-table td {
            padding: 9px 10px; border-bottom: 1px solid rgba(0, 0, 0, 0.07); text-align: left; white-space: nowrap;
        }
        .hk-table th { font-size: 12px; text-transform: uppercase; letter-spacing: 0.3px; opacity: 0.8; background: rgba(0, 0, 0, 0.03); }
        .hk-table td.num, .hk-table th.num { text-align: right; font-variant-numeric: tabular-nums; }
        .hk-table tfoot td { font-weight: 800; border-top: 2px solid rgba(0, 0, 0, 0.12); background: rgba(0, 0, 0, 0.02); }
        .hk-load-bar {
            display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;
            margin-top: 12px; padding-top: 10px; border-top: 1px solid rgba(0, 0, 0, 0.08); font-size: 12.5px;
        }
        .hk-badge {
            display: inline-block; padding: 3px 8px; border-radius: 999px; font-size: 11.5px; font-weight: 700;
            font-variant-numeric: tabular-nums;
        }
        .hk-badge-ok { background: rgba(16, 185, 129, 0.16); color: #047857; }
        .hk-badge-warn { background: rgba(245, 158, 11, 0.18); color: #b45309; }
        .hk-badge-danger { background: rgba(239, 68, 68, 0.16); color: #dc2626; }
        .hk-badge-info { background: rgba(2, 132, 199, 0.14); color: #0369a1; }
        .hk-badge-muted { background: rgba(107, 114, 128, 0.16); color: #374151; }
        .hk-chart-wrap { overflow-x: auto; -webkit-overflow-scrolling: touch; padding: 6px 0; width: 100%; }
        .hk-table tr.hk-row-current td { background: rgba(249, 115, 22, 0.12); font-weight: 700; }
        .hk-table tr.hk-row-current td:first-child { box-shadow: inset 3px 0 0 #f97316; }
        .hk-chart-detail {
            margin-top: 12px; padding: 14px 16px; border-radius: 12px;
            background: rgba(13, 148, 136, 0.08); border: 1.5px solid rgba(13, 148, 136, 0.3);
            display: flex; flex-direction: column; gap: 10px;
        }
        .hk-chart-detail-head {
            display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; font-size: 14px;
        }
        .hk-chart-detail-grid {
            display: grid; grid-template-columns: repeat(auto-fit, minmax(145px, 1fr)); gap: 10px;
        }
        .hk-chart-detail-item {
            padding: 10px 12px; border-radius: 10px; background: rgba(255, 255, 255, 0.72);
            border: 1px solid rgba(0, 0, 0, 0.08);
        }
        .hk-chart-detail-lbl { font-size: 11px; text-transform: uppercase; letter-spacing: 0.35px; opacity: 0.78; font-weight: 700; }
        .hk-chart-detail-val { font-size: 18px; font-weight: 800; margin-top: 3px; font-variant-numeric: tabular-nums; }
        .hk-chart-detail-sub { font-size: 11.5px; opacity: 0.8; margin-top: 2px; font-variant-numeric: tabular-nums; }
        .hk-legend-badge {
            display: inline-flex; align-items: center; gap: 6px; padding: 3px 10px;
            border-radius: 999px; font-size: 12px; font-weight: 700;
            background: rgba(214, 37, 142, 0.12); color: #be185d;
        }
        .hk-legend-dot { width: 9px; height: 9px; border-radius: 50%; display: inline-block; background: linear-gradient(180deg, #F84A4E, #BD31A1); }
        .hk-al-filter-wrap { margin: 4px 0 10px 0; }
        .hk-al-drawer {
            margin-top: 8px; padding: 12px; border-radius: 12px;
            background: rgba(214, 37, 142, 0.05); border: 1px solid rgba(214, 37, 142, 0.22);
        }
        .hk-al-actions { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-bottom: 10px; }
        .hk-al-chips { display: flex; flex-wrap: wrap; gap: 6px; }
        body[data-theme] button.hk-al-chip {
            padding: 5px 11px !important; border-radius: 999px !important; font-size: 12px !important; font-weight: 700 !important;
            border: 1px solid rgba(0, 0, 0, 0.18) !important; background: rgba(255, 255, 255, 0.78) !important;
            color: #374151 !important; cursor: pointer; box-shadow: none !important; transform: none !important;
        }
        body[data-theme] button.hk-al-chip.selected {
            background: linear-gradient(135deg, #BD31A1, #F4335E) !important; color: #fff !important;
            border-color: #D6258E !important;
        }
        body[data-theme="outono"] .hk-al-drawer { background: rgba(245, 158, 11, 0.08); border-color: rgba(245, 158, 11, 0.28); }
        body[data-theme="outono"] button.hk-al-chip { background: rgba(255, 255, 255, 0.06) !important; color: #fff8f0 !important; border-color: rgba(245, 158, 11, 0.35) !important; }
        body[data-theme="cyber"] button.hk-al-chip { background: #000 !important; color: #00ff41 !important; border-color: #00ff41 !important; border-radius: 0 !important; }
        body[data-theme="cyber"] button.hk-al-chip.selected { background: #00ff41 !important; color: #000 !important; }
        body[data-theme] button.hk-collapse-btn {
            width: 100%; display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap;
            background: transparent !important; border: none !important; box-shadow: none !important;
            padding: 0 !important; margin: 0 !important; color: inherit !important; font: inherit !important;
            cursor: pointer; text-align: left; transform: none !important;
        }
        .hk-fp-alter-wrap {
            margin: 0 0 18px 0; padding: 14px 16px; border-radius: 14px;
            background: linear-gradient(135deg, rgba(214, 37, 142, 0.08), rgba(248, 74, 78, 0.07));
            border: 1.5px solid rgba(214, 37, 142, 0.38);
            box-shadow: 0 4px 14px rgba(214, 37, 142, 0.08);
            box-sizing: border-box;
        }
        .hk-fp-alter-title { font-size: 15px; font-weight: 800; margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; }
        .hk-fp-alter-card {
            margin-top: 10px; padding: 12px; border-radius: 10px;
            background: rgba(255, 255, 255, 0.85); border: 1px solid rgba(0, 0, 0, 0.1);
        }
        .hk-fp-alter-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(145px, 1fr)); gap: 8px; margin-top: 8px; }
        .hk-fp-alter-field label { display: block; font-size: 11px; font-weight: 700; opacity: 0.78; margin-bottom: 3px; text-transform: uppercase; }
        .hk-fp-alter-field input {
            width: 100%; padding: 7px 9px; border-radius: 8px; border: 1px solid rgba(0, 0, 0, 0.22);
            font-size: 13.5px; box-sizing: border-box; background: #fff; color: #111827;
        }
        .hk-fp-alter-actions { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-top: 10px; }
        body[data-theme="outono"] .hk-fp-alter-wrap { background: rgba(245, 158, 11, 0.11); border-color: rgba(245, 158, 11, 0.4); color: #fff8f0; }
        body[data-theme="outono"] .hk-fp-alter-card { background: rgba(24, 20, 17, 0.88); border-color: rgba(245, 158, 11, 0.25); color: #fff8f0; }
        body[data-theme="outono"] .hk-fp-alter-field input { background: rgba(12, 10, 8, 0.9); border-color: rgba(245, 158, 11, 0.35); color: #fff8f0; }
        body[data-theme="cyber"] .hk-fp-alter-wrap, body[data-theme="cyber"] .hk-fp-alter-card { background: #001400; border: 1px solid #00ff41; border-radius: 0; color: #00ff41; }
        body[data-theme="cyber"] .hk-fp-alter-field input { background: #000; border: 1px solid #00ff41; color: #00ff41; border-radius: 0; }
        .hk-fp-sysalert-wrap {
            margin: 0 0 16px 0; padding: 13px 15px; border-radius: 14px;
            background: linear-gradient(135deg, rgba(220, 38, 38, 0.09), rgba(245, 158, 11, 0.07));
            border: 1.5px solid rgba(220, 38, 38, 0.45);
            box-shadow: 0 4px 14px rgba(220, 38, 38, 0.1);
            color: #111827;
            box-sizing: border-box;
        }
        /* Keep first top-of-page banner clear of floating 📅 toggle button */
        #al-collapsible-header.header-collapsed + .hk-fp-sysalert-wrap,
        #al-collapsible-header.header-collapsed + .hk-fp-alter-wrap {
            margin-right: 58px;
        }
        .hk-fp-sysalert-wrap.warn-only {
            background: linear-gradient(135deg, rgba(245, 158, 11, 0.11), rgba(234, 88, 12, 0.06));
            border-color: rgba(217, 119, 6, 0.48);
            box-shadow: 0 4px 14px rgba(217, 119, 6, 0.1);
        }
        .hk-fp-sysalert-item {
            margin-top: 8px; padding: 9px 11px; border-radius: 10px;
            background: rgba(255, 255, 255, 0.88); border: 1px solid rgba(0, 0, 0, 0.1);
            font-size: 13px; line-height: 1.42; color: #111827;
        }
        .hk-fp-sysalert-badge {
            display: inline-block; padding: 2px 7px; border-radius: 6px; font-size: 11px;
            font-weight: 800; color: #ffffff; background: #b91c1c; margin-right: 6px; vertical-align: baseline;
        }
        .hk-fp-sysalert-badge.warn { background: #b45309; }
        body[data-theme="outono"] .hk-fp-sysalert-wrap { background: rgba(153, 27, 27, 0.28); border-color: rgba(248, 113, 113, 0.5); color: #fff8f0; }
        body[data-theme="outono"] .hk-fp-sysalert-item { background: rgba(24, 20, 17, 0.88); border-color: rgba(248, 113, 113, 0.28); color: #fff8f0; }
        body[data-theme="cyber"] .hk-fp-sysalert-wrap, body[data-theme="cyber"] .hk-fp-sysalert-item { background: #140000; border: 1px solid #ef4444; border-radius: 0; color: #fecaca; }
        @keyframes hkBarPulse {
            0%, 100% { box-shadow: 0 0 0 4px #f59e0b, 0 0 18px rgba(245, 158, 11, 0.85); transform: scaleY(1.08); }
            50% { box-shadow: 0 0 0 7px #fbbf24, 0 0 26px rgba(245, 158, 11, 1); transform: scaleY(1.12); }
        }
        .hk-tl-bar-pulse { animation: hkBarPulse 0.75s ease-in-out 4; z-index: 25 !important; }
        body[data-theme="outono"] .hk-legend-badge { background: rgba(56, 189, 248, 0.16); color: #38bdf8; }
        body[data-theme="outono"] .hk-legend-dot { background: #38bdf8; }
        body[data-theme="cyber"] .hk-legend-badge { background: rgba(250, 204, 21, 0.16); color: #facc15; border: 1px solid #facc15; }
        body[data-theme="cyber"] .hk-legend-dot { background: #facc15; }
        .hk-sort-btn,
        body[data-theme] .hk-table th button.hk-sort-btn {
            background: none !important; border: none !important; box-shadow: none !important; border-radius: 0 !important;
            padding: 2px 0 !important; margin: 0 !important; font: inherit !important;
            color: inherit !important; cursor: pointer; display: inline-flex; align-items: center; gap: 4px;
            text-transform: inherit; letter-spacing: inherit; width: 100%; justify-content: flex-start;
            transform: none !important;
        }
        .hk-table th.num .hk-sort-btn { justify-content: flex-end; }
        .hk-sort-btn:hover { opacity: 0.78; text-decoration: underline; }
        .hk-sort-btn:focus-visible { outline: 2px solid #0d9488; outline-offset: 2px; border-radius: 4px; }
        .hk-sort-arrow { font-size: 10px; opacity: 0.55; }
        .hk-sort-btn.active .hk-sort-arrow { opacity: 1; }
        .hk-share-bar { width: 84px; height: 7px; border-radius: 999px; background: rgba(0, 0, 0, 0.08); overflow: hidden; display: inline-block; vertical-align: middle; margin-right: 6px; }
        .hk-share-fill { height: 100%; background: linear-gradient(90deg, #0d9488, #0284c7); border-radius: 999px; }
        .hk-warn-box { padding: 10px 14px; border-radius: 10px; background: rgba(245, 158, 11, 0.12); border: 1px solid rgba(245, 158, 11, 0.35); font-size: 12.5px; }

        body[data-theme="outono"] .hk-meta-bar { background: rgba(245, 158, 11, 0.1); border-color: rgba(245, 158, 11, 0.28); }
        body[data-theme="outono"] .hk-card, body[data-theme="outono"] .hk-panel { background: rgba(26, 22, 19, 0.85); border-color: rgba(245, 158, 11, 0.22); color: #fff8f0; }
        body[data-theme="outono"] .hk-tab-btn { background: rgba(255, 255, 255, 0.05); border-color: rgba(245, 158, 11, 0.28); color: #fff8f0; }
        body[data-theme="outono"] .hk-tab-btn[aria-selected="true"] { background: linear-gradient(135deg, #0d9488, #0f766e); border-color: #14b8a6; color: #fff; }
        body[data-theme="outono"] .hk-input, body[data-theme="outono"] .hk-select { background: rgba(18, 16, 14, 0.9); border-color: rgba(245, 158, 11, 0.3); color: #fff8f0; }
        body[data-theme="outono"] .hk-table th { background: rgba(255, 255, 255, 0.05); }
        body[data-theme="outono"] .hk-table th, body[data-theme="outono"] .hk-table td { border-bottom-color: rgba(255, 255, 255, 0.08); }
        body[data-theme="outono"] .hk-load-bar { border-top-color: rgba(255, 255, 255, 0.1); }
        body[data-theme="outono"] .hk-chart-detail { background: rgba(245, 158, 11, 0.1); border-color: rgba(245, 158, 11, 0.32); }
        body[data-theme="outono"] .hk-chart-detail-item { background: rgba(18, 16, 14, 0.72); border-color: rgba(245, 158, 11, 0.22); }
        body[data-theme="outono"] .hk-badge-ok { color: #34d399; }
        body[data-theme="outono"] .hk-badge-warn { color: #fbbf24; }
        body[data-theme="outono"] .hk-badge-danger { color: #f87171; background: rgba(239, 68, 68, 0.18); }
        body[data-theme="outono"] .hk-badge-info { color: #38bdf8; }
        body[data-theme="outono"] .hk-badge-muted { color: #d1d5db; }
        body[data-theme="outono"] .hk-table tr.hk-row-current td { background: rgba(56, 189, 248, 0.13); }
        body[data-theme="outono"] .hk-table tr.hk-row-current td:first-child { box-shadow: inset 3px 0 0 #38bdf8; }
        body[data-theme="outono"] .hk-share-bar { background: rgba(255, 255, 255, 0.12); }

        body[data-theme="cyber"] .hk-card, body[data-theme="cyber"] .hk-panel, body[data-theme="cyber"] .hk-meta-bar, body[data-theme="cyber"] .hk-chart-detail, body[data-theme="cyber"] .hk-chart-detail-item { background: rgba(0, 20, 0, 0.85); border: 1px solid #00ff41; border-radius: 0; color: #00ff41; }
        body[data-theme="cyber"] .hk-tab-btn { background: #000; border: 1px solid #00ff41; color: #00ff41; border-radius: 0; }
        body[data-theme="cyber"] .hk-tab-btn[aria-selected="true"] { background: #00ff41; color: #000; }
        body[data-theme="cyber"] .hk-input, body[data-theme="cyber"] .hk-select { background: #001400; border: 1px solid #00ff41; color: #00ff41; border-radius: 0; }
        body[data-theme="cyber"] .hk-table th, body[data-theme="cyber"] .hk-table td { border-bottom-color: rgba(0, 255, 65, 0.25); }
        body[data-theme="cyber"] .hk-badge-ok, body[data-theme="cyber"] .hk-badge-warn, body[data-theme="cyber"] .hk-badge-info { color: #00ff41; border: 1px solid #00ff41; background: transparent; }
        body[data-theme="cyber"] .hk-badge-danger { color: #ff4d4d; border: 1px solid #ff4d4d; background: transparent; }
        body[data-theme="cyber"] .hk-table tr.hk-row-current td { background: rgba(250, 204, 21, 0.12); color: #facc15; }

        body[data-theme="quadro"] .hk-card, body[data-theme="quadro"] .hk-panel, body[data-theme="quadro"] .hk-meta-bar, body[data-theme="quadro"] .hk-chart-detail, body[data-theme="quadro"] .hk-chart-detail-item { background: rgba(255, 255, 255, 0.04); border: 1.5px dashed rgba(255, 255, 255, 0.35); color: #e2ddd0; }
        body[data-theme="quadro"] .hk-tab-btn { background: transparent; border: 1.5px dashed rgba(255, 255, 255, 0.4); color: #e2ddd0; }
        body[data-theme="quadro"] .hk-tab-btn[aria-selected="true"] { background: rgba(255, 224, 102, 0.2); border-color: #ffe066; color: #ffe066; }
        body[data-theme="quadro"] .hk-input, body[data-theme="quadro"] .hk-select { background: rgba(26, 46, 26, 0.92); border: 1px dashed rgba(255, 255, 255, 0.45); color: #e2ddd0; }
        body[data-theme="quadro"] .hk-badge-ok { color: #86efac; }
        body[data-theme="quadro"] .hk-badge-warn { color: #fde047; }
        body[data-theme="quadro"] .hk-badge-danger { color: #fca5a5; }
        body[data-theme="quadro"] .hk-badge-info { color: #7dd3fc; }
        body[data-theme="quadro"] .hk-table tr.hk-row-current td { background: rgba(255, 224, 102, 0.12); }
    `;
    document.head.appendChild(style);

    try {
        document.querySelectorAll('body > h1:not(.al-badge-title), header h1, #title, .page-title').forEach(el => {
            if (!el.closest('#result')) {
                el.style.display = 'none';
            }
        });
    } catch(e) {}
})();

const WORKER_BASE_URL = "https://al.tracosdeoutono.workers.dev";
const calendars = [
    { name: "Achada 1", url: `${WORKER_BASE_URL}?room=achada1` },
    { name: "Achada 2", url: `${WORKER_BASE_URL}?room=achada2` },
    { name: "Achada 3", url: `${WORKER_BASE_URL}?room=achada3` },
    { name: "Achada 4", url: `${WORKER_BASE_URL}?room=achada4` },
    { name: "Achada 5", url: `${WORKER_BASE_URL}?room=achada5` },
    { name: "Achada 6", url: `${WORKER_BASE_URL}?room=achada6` },
    { name: "Impasse 1", url: `${WORKER_BASE_URL}?room=impasse1` },
    { name: "Impasse 2", url: `${WORKER_BASE_URL}?room=impasse2` },
    { name: "Impasse 3", url: `${WORKER_BASE_URL}?room=impasse3` },
    { name: "Impasse 4", url: `${WORKER_BASE_URL}?room=impasse4` },
    { name: "Impasse 5", url: `${WORKER_BASE_URL}?room=impasse5` },
    { name: "Impasse Villa", url: `${WORKER_BASE_URL}?room=impassevilla` },
    { name: "Vizinho 1", url: `${WORKER_BASE_URL}?room=vizinho1` },
    { name: "Vizinho 2", url: `${WORKER_BASE_URL}?room=vizinho2` },
    { name: "Vizinho 3", url: `${WORKER_BASE_URL}?room=vizinho3` }
];

// ══════════════════════════════════════════════════
// CONFIGURAÇÃO DE ROUPA POR QUARTO (STOCK LAVANDARIA)
// ══════════════════════════════════════════════════
const ROOM_LINEN = {
    "Vizinho 1":     { edredonCasal: 1, edredonSolteiro: 0, lencolCasal: 0, lencolSolteiro: 2, capaAlmofada: 2, toalhaGrande: 2, toalhaPequena: 2 },
    "Vizinho 2":     { edredonCasal: 0, edredonSolteiro: 1, lencolCasal: 0, lencolSolteiro: 1, capaAlmofada: 1, toalhaGrande: 1, toalhaPequena: 1 },
    "Vizinho 3":     { edredonCasal: 1, edredonSolteiro: 0, lencolCasal: 1, lencolSolteiro: 0, capaAlmofada: 2, toalhaGrande: 2, toalhaPequena: 2 },
    "Achada 1":      { edredonCasal: 1, edredonSolteiro: 0, lencolCasal: 1, lencolSolteiro: 0, capaAlmofada: 2, toalhaGrande: 2, toalhaPequena: 3 },
    "Achada 2":      { edredonCasal: 0, edredonSolteiro: 1, lencolCasal: 0, lencolSolteiro: 1, capaAlmofada: 1, toalhaGrande: 1, toalhaPequena: 1 },
    "Achada 3":      { edredonCasal: 1, edredonSolteiro: 0, lencolCasal: 1, lencolSolteiro: 0, capaAlmofada: 2, toalhaGrande: 2, toalhaPequena: 2 },
    "Achada 4":      { edredonCasal: 1, edredonSolteiro: 0, lencolCasal: 1, lencolSolteiro: 0, capaAlmofada: 2, toalhaGrande: 2, toalhaPequena: 2 },
    "Achada 5":      { edredonCasal: 1, edredonSolteiro: 0, lencolCasal: 1, lencolSolteiro: 0, capaAlmofada: 2, toalhaGrande: 2, toalhaPequena: 2 },
    "Achada 6":      { edredonCasal: 0, edredonSolteiro: 3, lencolCasal: 0, lencolSolteiro: 3, capaAlmofada: 3, toalhaGrande: 3, toalhaPequena: 3 },
    "Impasse 1":     { edredonCasal: 1, edredonSolteiro: 0, lencolCasal: 1, lencolSolteiro: 0, capaAlmofada: 2, toalhaGrande: 2, toalhaPequena: 2 },
    "Impasse 2":     { edredonCasal: 1, edredonSolteiro: 0, lencolCasal: 1, lencolSolteiro: 0, capaAlmofada: 2, toalhaGrande: 2, toalhaPequena: 2 },
    "Impasse 3":     { edredonCasal: 0, edredonSolteiro: 2, lencolCasal: 0, lencolSolteiro: 2, capaAlmofada: 2, toalhaGrande: 2, toalhaPequena: 2 },
    "Impasse 4":     { edredonCasal: 0, edredonSolteiro: 2, lencolCasal: 0, lencolSolteiro: 2, capaAlmofada: 2, toalhaGrande: 2, toalhaPequena: 3 },
    "Impasse 5":     { edredonCasal: 1, edredonSolteiro: 0, lencolCasal: 1, lencolSolteiro: 0, capaAlmofada: 2, toalhaGrande: 2, toalhaPequena: 2 }
};

const ROOM_BEDS_INFO = {
    "Vizinho 1": { pt: "2 camas de solteiro coladas", es: "2 camas individuales juntas" },
    "Vizinho 2": { pt: "1 cama de solteiro", es: "1 cama individual" },
    "Vizinho 3": { pt: "1 cama de casal", es: "1 cama de matrimonio" },
    "Achada 1":  { pt: "1 cama de casal", es: "1 cama de matrimonio" },
    "Achada 2":  { pt: "1 cama de solteiro", es: "1 cama individual" },
    "Achada 3":  { pt: "1 cama de casal", es: "1 cama de matrimonio" },
    "Achada 4":  { pt: "1 cama de casal", es: "1 cama de matrimonio" },
    "Achada 5":  { pt: "1 cama de casal", es: "1 cama de matrimonio" },
    "Achada 6":  { pt: "3 camas de solteiro", es: "3 camas individuales" },
    "Impasse 1": { pt: "1 cama de casal", es: "1 cama de matrimonio" },
    "Impasse 2": { pt: "1 cama de casal", es: "1 cama de matrimonio" },
    "Impasse 3": { pt: "2 camas de solteiro", es: "2 camas individuales" },
    "Impasse 4": { pt: "2 camas de solteiro", es: "2 camas individuales" },
    "Impasse 5": { pt: "1 cama de casal", es: "1 cama de matrimonio" }
};

const LINEN_ITEMS_DEF = [
    { key: "edredonCasal",    label: "Edredões Casal",     short: "Edredão Casal",    emoji: "🛏️" },
    { key: "edredonSolteiro", label: "Edredões Solteiro",  short: "Edredão Solteiro", emoji: "🛏️" },
    { key: "lencolCasal",     label: "Lençóis Casal",      short: "Lençol Casal",     emoji: "🛏️" },
    { key: "lencolSolteiro",  label: "Lençóis Solteiro",   short: "Lençol Solteiro",  emoji: "🛏️" },
    { key: "capaAlmofada",    label: "Capas Almofada",     short: "Capa Almofada",    emoji: "枕" },
    { key: "toalhaGrande",    label: "Toalhas Grandes",    short: "Toalha Grande",    emoji: "🛁" },
    { key: "toalhaPequena",   label: "Toalhas Pequenas",   short: "Toalha Pequena",   emoji: "🧴" }
];

const THEME_LIST = [
    { key: 'white',      label: 'Original',     emoji: '⬜' },
    { key: 'outono',     label: 'Outono',        emoji: '🍂' },
    { key: 'cyber',      label: 'Terminal',      emoji: '🖥️' },
    { key: 'cappuccino', label: 'Caderno',       emoji: '📓' },
    { key: 'carnival',   label: 'Carnaval',      emoji: '🎪' },
    { key: 'sakura',     label: 'Sakura',        emoji: '🌸' },
    { key: 'aquarela',   label: 'Aquarela',      emoji: '🎨' },
    { key: 'jornal',     label: 'Jornal',        emoji: '📰' },
    { key: 'quadro',     label: 'Quadro Negro',  emoji: '🖍️' },
    { key: 'aleatorio',  label: 'Aleatório 🎲',  emoji: '🎲' },
];
const VALID_THEME_KEYS = THEME_LIST.map(t => t.key);

let currentRandomPresetName = "";
let unplayedRandomPool = [];

function getRandomUniverseCSS() {
    const universes = [
        { name: "Galáxia Cósmica 🌌", css: `@keyframes ale-nebula-spin { 0% { background-position: 0% 0%; filter: hue-rotate(0deg); } 50% { background-position: 100% 100%; filter: hue-rotate(45deg); } 100% { background-position: 0% 0%; filter: hue-rotate(0deg); } } @keyframes ale-galaxy-card-float { 0%, 100% { transform: translateY(0px); box-shadow: 0 10px 35px rgba(112, 26, 232, 0.3), inset 0 0 25px rgba(168, 85, 247, 0.15); } 50% { transform: translateY(-10px); box-shadow: 0 20px 50px rgba(56, 189, 248, 0.4), inset 0 0 35px rgba(56, 189, 248, 0.2); } } @keyframes ale-star-glow { 0%, 100% { text-shadow: 0 0 10px #38bdf8, 0 0 20px #c084fc; } 50% { text-shadow: 0 0 20px #f472b6, 0 0 40px #38bdf8; } } body[data-theme="aleatorio"] { font-family: 'Orbitron', 'Plus Jakarta Sans', sans-serif; background-color: #050212; color: #e0e7ff; background-image: radial-gradient(ellipse 600px 400px at 20% 30%, rgba(168, 85, 247, 0.35) 0%, transparent 70%), radial-gradient(ellipse 500px 400px at 80% 70%, rgba(56, 189, 248, 0.3) 0%, transparent 70%), radial-gradient(ellipse 400px 300px at 50% 50%, rgba(244, 114, 182, 0.2) 0%, transparent 70%); background-size: 200% 200%, 200% 200%, 200% 200%; animation: ale-nebula-spin 12s ease-in-out infinite; background-attachment: fixed; } body[data-theme="aleatorio"] div[style*="background-color: #f8f9fa"], body[data-theme="aleatorio"] div[style*="border: 1px solid #ddd"] { background: rgba(14, 10, 32, 0.85) !important; border: 1.5px solid rgba(168, 85, 247, 0.5) !important; border-radius: 20px !important; color: #e0e7ff !important; animation: ale-galaxy-card-float 4s ease-in-out infinite !important; backdrop-filter: blur(16px); } body[data-theme="aleatorio"] h1 { font-weight: 900; font-size: 36px; background: linear-gradient(135deg, #38bdf8 0%, #c084fc 40%, #f472b6 80%, #38bdf8 100%); background-size: 300% 300%; -webkit-background-clip: text; -webkit-text-fill-color: transparent; letter-spacing: 3px; animation: ale-nebula-spin 6s linear infinite, ale-star-glow 3s ease-in-out infinite; } body[data-theme="aleatorio"] h2 { color: #38bdf8 !important; text-shadow: 0 0 12px rgba(56, 189, 248, 0.6); font-weight: 700; } body[data-theme="aleatorio"] h3 { color: #c084fc !important; font-weight: 700; } body[data-theme="aleatorio"] button { border-radius: 14px !important; font-family: 'Orbitron', sans-serif !important; box-shadow: 0 0 18px rgba(168, 85, 247, 0.4) !important; border: 1px solid rgba(168, 85, 247, 0.6) !important; } body[data-theme="aleatorio"] hr { border: none !important; height: 2px !important; background: linear-gradient(90deg, transparent, #a855f7, #38bdf8, #f472b6, transparent) !important; }` },
        { name: "Synthwave 80s 🌅", css: `@keyframes ale-synth-grid { 0% { background-position: 0 0; } 100% { background-position: 0 40px; } } @keyframes ale-synth-border-pulse { 0%, 100% { border-color: #ec4899; box-shadow: 0 0 20px rgba(236, 72, 153, 0.4); } 50% { border-color: #06b6d4; box-shadow: 0 0 30px rgba(6, 182, 212, 0.5); } } body[data-theme="aleatorio"] { font-family: 'Righteous', cursive; background-color: #120224; color: #fdf4ff; background-image: repeating-linear-gradient(0deg, rgba(217, 70, 239, 0.15) 0px, rgba(217, 70, 239, 0.15) 1px, transparent 1px, transparent 40px), repeating-linear-gradient(90deg, rgba(6, 182, 212, 0.15) 0px, rgba(6, 182, 212, 0.15) 1px, transparent 1px, transparent 40px), radial-gradient(circle 320px at 50% 8%, rgba(244, 63, 94, 0.4) 0%, transparent 100%); background-size: 100% 40px, 40px 100%, 100% 100%; animation: ale-synth-grid 2s linear infinite; background-attachment: fixed; } body[data-theme="aleatorio"] div[style*="background-color: #f8f9fa"], body[data-theme="aleatorio"] div[style*="border: 1px solid #ddd"] { background: rgba(30, 8, 55, 0.88) !important; border: 2px solid #ec4899 !important; border-radius: 14px !important; color: #fdf4ff !important; animation: ale-synth-border-pulse 3s ease-in-out infinite !important; } body[data-theme="aleatorio"] h1 { font-size: 38px; background: linear-gradient(180deg, #fef08a 0%, #f43f5e 50%, #d946ef 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; letter-spacing: 2px; } body[data-theme="aleatorio"] h2 { color: #22d3ee !important; font-weight: 700; } body[data-theme="aleatorio"] h3 { color: #f472b6 !important; } body[data-theme="aleatorio"] button { font-family: 'Righteous', cursive !important; border-radius: 8px !important; box-shadow: 4px 4px 0px #06b6d4 !important; border: 2px solid #ec4899 !important; } body[data-theme="aleatorio"] hr { border: none !important; height: 3px !important; background: linear-gradient(90deg, #ec4899, #fef08a, #06b6d4) !important; }` },
        { name: "Selva Esmeralda 🌿", css: `@keyframes ale-firefly-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } } body[data-theme="aleatorio"] { font-family: 'Outfit', sans-serif; background-color: #03140b; color: #ecfdf5; background-image: radial-gradient(ellipse 600px 400px at 15% 20%, rgba(16, 185, 129, 0.3) 0%, transparent 65%), radial-gradient(ellipse 500px 400px at 85% 80%, rgba(245, 158, 11, 0.25) 0%, transparent 65%); background-attachment: fixed; } body[data-theme="aleatorio"] div[style*="background-color: #f8f9fa"], body[data-theme="aleatorio"] div[style*="border: 1px solid #ddd"] { background: rgba(8, 32, 18, 0.88) !important; border: 2px solid rgba(16, 185, 129, 0.45) !important; border-radius: 36px 8px 36px 8px !important; color: #ecfdf5 !important; animation: ale-firefly-float 5s ease-in-out infinite !important; } body[data-theme="aleatorio"] h1 { font-weight: 800; font-size: 34px; background: linear-gradient(135deg, #a7f3d0 0%, #10b981 40%, #fbbf24 85%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; } body[data-theme="aleatorio"] h2 { color: #34d399 !important; font-weight: 700; } body[data-theme="aleatorio"] h3 { color: #fbbf24 !important; font-weight: 700; } body[data-theme="aleatorio"] hr { border: none !important; height: 2px !important; background: linear-gradient(90deg, transparent, #10b981, #fbbf24, transparent) !important; }` },
        { name: "Candy Pop 🍭", css: `@keyframes ale-candy-wave { 0%, 100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } } @keyframes ale-candy-bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-7px); } } body[data-theme="aleatorio"] { font-family: 'Comfortaa', cursive; background: linear-gradient(135deg, #fdf2f8, #fce7f3, #fae8ff, #fef9c3); background-size: 300% 300%; animation: ale-candy-wave 6s ease infinite; color: #4a1d34; } body[data-theme="aleatorio"] div[style*="background-color: #f8f9fa"], body[data-theme="aleatorio"] div[style*="border: 1px solid #ddd"] { background: rgba(255,255,255,0.9) !important; border: 3.5px solid #f472b6 !important; border-radius: 32px !important; color: #4a1d34 !important; animation: ale-candy-bounce 3.5s ease-in-out infinite !important; } body[data-theme="aleatorio"] h1 { font-weight: 700; font-size: 34px; color: #db2777; } body[data-theme="aleatorio"] h2 { color: #a855f7 !important; font-weight: 700; } body[data-theme="aleatorio"] h3 { color: #ec4899 !important; font-weight: 700; } body[data-theme="aleatorio"] hr { border: none !important; height: 4px !important; background: linear-gradient(90deg, #f472b6, #c084fc, #fde047, #f472b6) !important; border-radius: 50px !important; }` },
        { name: "Neo-Brutalismo 👾", css: `@keyframes ale-brutal-tilt { 0%, 100% { transform: rotate(0deg); } 25% { transform: rotate(1deg); } 75% { transform: rotate(-1deg); } } body[data-theme="aleatorio"] { font-family: 'Space Grotesk', sans-serif; background-color: #fde047; color: #000000; background-image: radial-gradient(#000000 15%, transparent 16%), radial-gradient(#000000 15%, transparent 16%); background-size: 20px 20px; background-position: 0 0, 10px 10px; } body[data-theme="aleatorio"] div[style*="background-color: #f8f9fa"], body[data-theme="aleatorio"] div[style*="border: 1px solid #ddd"] { background: #ffffff !important; border: 4px solid #000000 !important; border-radius: 0px !important; color: #000000 !important; box-shadow: 10px 10px 0px #000000 !important; animation: ale-brutal-tilt 5s ease-in-out infinite !important; } body[data-theme="aleatorio"] h1 { font-weight: 900; font-size: 34px; text-transform: uppercase; background: #000000; color: #fde047; display: inline-block; padding: 6px 16px; } body[data-theme="aleatorio"] h2 { color: #000000 !important; font-weight: 800; text-transform: uppercase; } body[data-theme="aleatorio"] button { border-radius: 0px !important; border: 3.5px solid #000000 !important; font-weight: 800 !important; box-shadow: 5px 5px 0px #000000 !important; } body[data-theme="aleatorio"] hr { border: none !important; border-top: 4px solid #000000 !important; }` },
        { name: "Ouro Imperial 🏺", css: `@keyframes ale-gold-shimmer { 0% { background-position: -200% center; } 100% { background-position: 200% center; } } @keyframes ale-imperial-float { 0%, 100% { box-shadow: 0 10px 30px rgba(0,0,0,0.7), 0 0 20px rgba(217,119,6,0.3); } 50% { box-shadow: 0 16px 45px rgba(0,0,0,0.8), 0 0 35px rgba(251,191,36,0.5); } } body[data-theme="aleatorio"] { font-family: 'Cinzel', serif; background-color: #120e0a; color: #fef3c7; background-image: radial-gradient(ellipse at 50% 50%, rgba(217,119,6,0.22) 0%, transparent 80%); background-attachment: fixed; } body[data-theme="aleatorio"] div[style*="background-color: #f8f9fa"], body[data-theme="aleatorio"] div[style*="border: 1px solid #ddd"] { background: rgba(28,22,16,0.92) !important; border: 2px solid #d97706 !important; border-radius: 6px !important; color: #fef3c7 !important; animation: ale-imperial-float 4s ease-in-out infinite !important; } body[data-theme="aleatorio"] h1 { font-weight: 900; font-size: 34px; letter-spacing: 4px; background: linear-gradient(90deg, #d97706, #fbbf24, #fef08a, #fbbf24, #d97706); background-size: 200% auto; -webkit-background-clip: text; -webkit-text-fill-color: transparent; animation: ale-gold-shimmer 4s linear infinite; } body[data-theme="aleatorio"] h2 { color: #fbbf24 !important; font-weight: 700; } body[data-theme="aleatorio"] h3 { color: #d97706 !important; font-weight: 700; } body[data-theme="aleatorio"] hr { border-color: rgba(217,119,6,0.4) !important; }` },
        { name: "Abismo Oceânico 🌊", css: `@keyframes ale-ocean-undulate { 0%, 100% { background-position: 0% 0%; } 50% { background-position: 50% 100%; } } @keyframes ale-jelly-glow { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-9px); } } body[data-theme="aleatorio"] { font-family: 'Outfit', sans-serif; background-color: #010d1a; color: #e0f2fe; background-image: radial-gradient(ellipse 700px 500px at 20% 10%, rgba(6,182,212,0.28) 0%, transparent 70%), radial-gradient(ellipse 600px 400px at 80% 90%, rgba(59,130,246,0.32) 0%, transparent 70%); background-attachment: fixed; animation: ale-ocean-undulate 8s ease-in-out infinite; } body[data-theme="aleatorio"] div[style*="background-color: #f8f9fa"], body[data-theme="aleatorio"] div[style*="border: 1px solid #ddd"] { background: rgba(6,25,48,0.85) !important; border: 1.5px solid rgba(34,211,238,0.45) !important; border-radius: 22px !important; color: #e0f2fe !important; animation: ale-jelly-glow 4.5s ease-in-out infinite !important; } body[data-theme="aleatorio"] h1 { font-weight: 800; background: linear-gradient(135deg, #38bdf8 0%, #06b6d4 50%, #a5f3fc 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; } body[data-theme="aleatorio"] h2 { color: #38bdf8 !important; font-weight: 700; } body[data-theme="aleatorio"] h3 { color: #22d3ee !important; font-weight: 700; } body[data-theme="aleatorio"] hr { border-color: rgba(34,211,238,0.3) !important; }` },
        { name: "Cyberpunk 2077 ⚡", css: `body[data-theme="aleatorio"] { font-family: 'Orbitron', monospace; background-color: #08080c; color: #fef08a; background-image: repeating-linear-gradient(0deg, rgba(250,204,21,0.04) 0px, rgba(250,204,21,0.04) 1px, transparent 1px, transparent 4px), radial-gradient(circle 300px at 80% 20%, rgba(250,204,21,0.2) 0%, transparent 100%); background-attachment: fixed; } body[data-theme="aleatorio"] div[style*="background-color: #f8f9fa"], body[data-theme="aleatorio"] div[style*="border: 1px solid #ddd"] { background: rgba(16,16,24,0.94) !important; border: 2px solid #facc15 !important; border-left: 8px solid #facc15 !important; border-radius: 0px !important; color: #fef08a !important; box-shadow: 0 0 20px rgba(250,204,21,0.25) !important; } body[data-theme="aleatorio"] h1 { font-weight: 900; color: #facc15; text-transform: uppercase; letter-spacing: 3px; } body[data-theme="aleatorio"] h2 { color: #38bdf8 !important; text-transform: uppercase; font-weight: 800; } body[data-theme="aleatorio"] h3 { color: #facc15 !important; font-weight: 800; } body[data-theme="aleatorio"] button { border-radius: 0px !important; text-transform: uppercase; border: 2px solid #facc15 !important; } body[data-theme="aleatorio"] hr { border-color: rgba(250,204,21,0.5) !important; }` },
        { name: "Aurora Boreal 🌲", css: `@keyframes ale-aurora-sweep { 0% { background-position: 0% 50%; filter: hue-rotate(0deg); } 50% { background-position: 100% 50%; filter: hue-rotate(30deg); } 100% { background-position: 0% 50%; filter: hue-rotate(0deg); } } @keyframes ale-aurora-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } } body[data-theme="aleatorio"] { font-family: 'Space Grotesk', sans-serif; background: linear-gradient(135deg, #020c17, #063124, #12103a, #031e2b, #020c17); background-size: 300% 300%; animation: ale-aurora-sweep 10s ease infinite; color: #d1fae5; } body[data-theme="aleatorio"] div[style*="background-color: #f8f9fa"], body[data-theme="aleatorio"] div[style*="border: 1px solid #ddd"] { background: rgba(6,24,42,0.82) !important; border: 1.5px solid rgba(52,211,153,0.45) !important; border-radius: 22px !important; color: #d1fae5 !important; animation: ale-aurora-float 5s ease-in-out infinite !important; } body[data-theme="aleatorio"] h1 { font-weight: 800; font-size: 34px; background: linear-gradient(135deg, #a7f3d0 0%, #6ee7b7 40%, #c4b5fd 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; } body[data-theme="aleatorio"] h2 { color: #6ee7b7 !important; font-weight: 700; } body[data-theme="aleatorio"] h3 { color: #c4b5fd !important; font-weight: 700; } body[data-theme="aleatorio"] hr { border-color: rgba(52,211,153,0.35) !important; }` },
        { name: "Arcade 8-Bit 🕹️", css: `@keyframes ale-arcade-jump { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } } body[data-theme="aleatorio"] { font-family: 'Press Start 2P', cursive; font-size: 13px; background-color: #0f0024; color: #fef08a; background-image: linear-gradient(rgba(234,179,8,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(234,179,8,0.08) 1px, transparent 1px); background-size: 16px 16px; } body[data-theme="aleatorio"] div[style*="background-color: #f8f9fa"], body[data-theme="aleatorio"] div[style*="border: 1px solid #ddd"] { background: #1f083d !important; border: 4px solid #f43f5e !important; border-radius: 0px !important; color: #fef08a !important; box-shadow: 6px 6px 0px #eab308 !important; animation: ale-arcade-jump 3s ease-in-out infinite !important; } body[data-theme="aleatorio"] h1 { font-size: 24px; color: #eab308; text-shadow: 3px 3px 0px #f43f5e; } body[data-theme="aleatorio"] h2 { color: #38bdf8 !important; font-size: 16px; } body[data-theme="aleatorio"] h3 { color: #f43f5e !important; font-size: 14px; } body[data-theme="aleatorio"] hr { border: none !important; border-top: 4px dashed #eab308 !important; }` },
        { name: "Vulcão Magma 🌋", css: `@keyframes ale-magma-boil { 0%, 100% { filter: hue-rotate(0deg) brightness(1); } 50% { filter: hue-rotate(15deg) brightness(1.2); } } @keyframes ale-magma-pulse { 0%, 100% { border-color: rgba(239,68,68,0.5); } 50% { border-color: #f97316; } } body[data-theme="aleatorio"] { font-family: 'Outfit', sans-serif; background-color: #0f0303; color: #fed7aa; background-image: radial-gradient(ellipse 600px 400px at 20% 80%, rgba(239,68,68,0.35) 0%, transparent 70%), radial-gradient(ellipse 500px 350px at 80% 20%, rgba(249,115,22,0.3) 0%, transparent 70%); background-attachment: fixed; animation: ale-magma-boil 4s ease-in-out infinite; } body[data-theme="aleatorio"] div[style*="background-color: #f8f9fa"], body[data-theme="aleatorio"] div[style*="border: 1px solid #ddd"] { background: rgba(30,10,10,0.92) !important; border: 2px solid rgba(239,68,68,0.5) !important; border-radius: 18px !important; color: #fed7aa !important; animation: ale-magma-pulse 3s ease-in-out infinite !important; } body[data-theme="aleatorio"] h1 { font-weight: 900; font-size: 34px; background: linear-gradient(135deg, #fef08a 0%, #f97316 40%, #ef4444 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; } body[data-theme="aleatorio"] h2 { color: #f97316 !important; font-weight: 700; } body[data-theme="aleatorio"] h3 { color: #ef4444 !important; font-weight: 700; } body[data-theme="aleatorio"] hr { border-color: rgba(239,68,68,0.4) !important; }` },
        { name: "Holograma Prisma 🦄", css: `@keyframes ale-holo-sheen { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } } @keyframes ale-holo-glass { 0%, 100% { transform: translateY(0); border-color: rgba(192,132,252,0.5); } 50% { transform: translateY(-7px); border-color: rgba(6,182,212,0.6); } } body[data-theme="aleatorio"] { font-family: 'Comfortaa', sans-serif; background: linear-gradient(135deg, #fdf2f8, #f0fdf4, #e0f2fe, #faf5ff, #fdf2f8); background-size: 400% 400%; animation: ale-holo-sheen 8s ease infinite; color: #1e1b4b; } body[data-theme="aleatorio"] div[style*="background-color: #f8f9fa"], body[data-theme="aleatorio"] div[style*="border: 1px solid #ddd"] { background: rgba(255,255,255,0.85) !important; border: 2px solid rgba(192,132,252,0.5) !important; border-radius: 24px !important; color: #1e1b4b !important; animation: ale-holo-glass 4s ease-in-out infinite !important; } body[data-theme="aleatorio"] h1 { font-weight: 700; font-size: 34px; background: linear-gradient(135deg, #ec4899 0%, #8b5cf6 40%, #06b6d4 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; } body[data-theme="aleatorio"] h2 { color: #8b5cf6 !important; font-weight: 700; } body[data-theme="aleatorio"] h3 { color: #06b6d4 !important; font-weight: 700; } body[data-theme="aleatorio"] hr { border: none !important; height: 3px !important; background: linear-gradient(90deg, #ec4899, #8b5cf6, #06b6d4) !important; }` },
        { name: "Arco-Íris Giratório 🌈", css: `@keyframes ale-rainbow-bg { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } } @keyframes ale-spin-border { 0% { border-color: #ff0000; } 50% { border-color: #00ff00; } 100% { border-color: #ff0000; } } body[data-theme="aleatorio"] { font-family: 'Fredoka', sans-serif; background: linear-gradient(270deg, #ff0080, #ff8c00, #ffd700, #00ff80, #00bfff, #8000ff); background-size: 400% 400%; animation: ale-rainbow-bg 5s ease infinite; } body[data-theme="aleatorio"] div[style*="background-color: #f8f9fa"], body[data-theme="aleatorio"] div[style*="border: 1px solid #ddd"] { background: rgba(255,255,255,0.9) !important; border: 4px solid #ff0080 !important; border-radius: 24px !important; animation: ale-spin-border 2s linear infinite !important; } body[data-theme="aleatorio"] h1 { font-weight: 900; font-size: 38px; background: linear-gradient(90deg, #ff0080, #00bfff); -webkit-background-clip: text; -webkit-text-fill-color: transparent; } body[data-theme="aleatorio"] hr { background: linear-gradient(90deg, #ff0080, #00bfff) !important; height: 4px !important; }` },
        { name: "Letras Saltitantes 🎵", css: `@keyframes ale-bounce-h1 { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } } body[data-theme="aleatorio"] { font-family: 'Bungee', cursive; background: #0f0a2a; color: #fff; } body[data-theme="aleatorio"] h1 { animation: ale-bounce-h1 1s infinite; display: inline-block; }` },
        { name: "Matrix Glitch 💀", css: `@keyframes ale-glitch-shake { 0%, 100% { transform: translate(0,0); } 50% { transform: translate(-2px, 2px); } } body[data-theme="aleatorio"] { font-family: 'VT323', monospace; background: #000; color: #00ff41; } body[data-theme="aleatorio"] div[style*="background-color: #f8f9fa"] { background: #000 !important; border: 1px solid #00ff41 !important; } body[data-theme="aleatorio"] h1 { text-shadow: 2px 0 #ff0000; animation: ale-glitch-shake 0.1s infinite; }` },
        { name: "Disco Inferno 🕺", css: `@keyframes ale-disco-bg { 0% { background: #1a0533; } 50% { background: #33001a; } } body[data-theme="aleatorio"] { animation: ale-disco-bg 2s infinite; color: #fff; }` },
        { name: "Quadrados Loucos 🟥", css: `body[data-theme="aleatorio"] { background: #0f0f0f; color: #fff; } body[data-theme="aleatorio"] div[style*="border: 1px solid #ddd"] { border: 4px solid #facc15 !important; border-radius: 0 !important; }` },
        { name: "Explosão de Néon 💥", css: `body[data-theme="aleatorio"] { background: #000; color: #fff; } body[data-theme="aleatorio"] h1 { text-shadow: 0 0 10px #ff00ff, 0 0 20px #00ffff; }` },
        { name: "Psicodélico Ácido 🍄", css: `@keyframes ale-psych-bg { 0% { filter: hue-rotate(0deg); } 100% { filter: hue-rotate(360deg); } } body[data-theme="aleatorio"] { animation: ale-psych-bg 5s infinite; background: #0a0010; color: #fff; }` },
        { name: "Cartaz de Circo 🎠", css: `body[data-theme="aleatorio"] { background: #fef3c7; color: #1a0000; } body[data-theme="aleatorio"] h1 { text-transform: uppercase; color: #dc2626; }` },
        { name: "Cosmos Infinito ✨", css: `body[data-theme="aleatorio"] { background: #050520; color: #e0e7ff; } body[data-theme="aleatorio"] h1 { font-size: 36px; font-weight: 900; text-transform: uppercase; letter-spacing: 3px; display: inline-block; text-shadow: 3px 3px 0 rgba(51,153,255,0.5); } body[data-theme="aleatorio"] h2 { color: #3399ff !important; font-weight: 800; } body[data-theme="aleatorio"] h3 { color: #33ff99 !important; font-weight: 800; } body[data-theme="aleatorio"] hr { border: none !important; height: 3px !important; background: linear-gradient(90deg, #ff3366, #ffcc00, #33ff99, #3399ff, #cc33ff, #ff3366) !important; }` }
    ];

    if (!unplayedRandomPool || unplayedRandomPool.length === 0) {
        unplayedRandomPool = universes.map((_, i) => i);
        for (let i = unplayedRandomPool.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [unplayedRandomPool[i], unplayedRandomPool[j]] = [unplayedRandomPool[j], unplayedRandomPool[i]];
        }
    }

    const chosenIndex = unplayedRandomPool.pop();
    const chosen = universes[chosenIndex] || universes[0];
    currentRandomPresetName = chosen.name;
    return chosen.css;
}

function getThemeEmoji(key) {
    const t = THEME_LIST.find(x => x.key === key);
    return t ? t.emoji : '⬜';
}

const result = document.getElementById("result");
let globalReservations = [];
let hkLivePrunableRooms = new Set();
let cloudHistory = {};
let hostkitSnapshot = null;
let hostkitLoadError = null;
let hkWorkflowHealth = null;
let hkFailedCalendarRooms = [];
let hkSysAlertsCollapsed = false;
let hostkitSubTab = "invoicing"; // "invoicing" | "stats"
let hostkitSearchQuery = "";
let hostkitPropFilter = "";
let hostkitInvFilter = "all";
let hostkitArchFilter = "all";
let hostkitEmailsLimit = 10;
let hostkitResLimit = 10;
let hostkitPropSortKey = "monthly_avg";
let hostkitPropSortDir = "desc";
let hostkitMonthSortKey = "month";
let hostkitMonthSortDir = "asc";
let hostkitShowAllMonths = false;
let hostkitSelectedChartMonth = null;
let hostkitChartPropsOpen = false;
let hostkitChartSelectedProps = null;
let hostkitCrossOpen = false;
let currentView = "cleaning";
try {
    const urlParams = new URLSearchParams(window.location.search);
    const hash = (window.location.hash || "").toLowerCase();
    if (urlParams.has("worker") || urlParams.has("trabalhador") || urlParams.has("ajudante") || urlParams.has("es") || urlParams.has("espanhol") || hash.includes("worker") || hash.includes("trabalhador") || hash.includes("ajudante") || hash.includes("es")) {
        currentView = "worker";
    } else if (urlParams.has("hostkit") || urlParams.has("faturacao") || hash.includes("hostkit") || hash.includes("faturacao")) {
        currentView = "hostkit";
        const tabParam = (urlParams.get("tab") || "").toLowerCase();
        if (hash.includes("liquido") || hash.includes("salario") || hash.includes("stats") || tabParam === "net_profit" || tabParam === "liquido" || tabParam === "stats") {
            hostkitSubTab = "net_profit";
        }
    }
} catch(e) {}
let showHistoryMode = false;
let selectedHouse = "achada";
let showOccupancyStats = false;
let showPastStatsMode = false;
let selectedSnapshotDate = null;

// Estados para Stock de Lavandaria
let showLaundryHistory = false;
let showAddDropOffForm = false;
let showAddPickUpForm = false;
let showRoomConfigModal = false;

// Estados para Gestão de Pagamentos & Horas
let showPaymentsHistory = false;
let editingWorkId = null;

// Proteção para nunca gravar na cloud se o histórico não carregou
let historyLoadedOk = false;

// ══════════════════════════════════════════════════
// DIAS BLOQUEADOS (sincronizados na Cloud & localStorage)
// Datas no formato "YYYY-MM-DD" em que não se fazem
// limpezas, exceto turnarounds obrigatórios (saída e
// entrada no mesmo dia).
// ══════════════════════════════════════════════════
let blockedDates = [];
try {
    blockedDates = JSON.parse(localStorage.getItem("al_blocked_dates") || "[]");
    if (!Array.isArray(blockedDates)) blockedDates = [];
} catch(e) { blockedDates = []; }

let customCleanings = [];
try {
    customCleanings = JSON.parse(localStorage.getItem("al_custom_cleanings") || "[]");
    if (!Array.isArray(customCleanings)) customCleanings = [];
} catch(e) { customCleanings = []; }

let suppressedCleanings = [];
try {
    suppressedCleanings = JSON.parse(localStorage.getItem("al_suppressed_cleanings") || "[]");
    if (!Array.isArray(suppressedCleanings)) suppressedCleanings = [];
} catch(e) { suppressedCleanings = []; }

let dismissedSysAlerts = [];
try {
    dismissedSysAlerts = JSON.parse(localStorage.getItem("al_dismissed_sysalerts") || "[]");
    if (!Array.isArray(dismissedSysAlerts)) dismissedSysAlerts = [];
} catch(e) { dismissedSysAlerts = []; }

let dayNotes = [];
try {
    dayNotes = JSON.parse(localStorage.getItem("al_day_notes") || "[]");
    if (!Array.isArray(dayNotes)) dayNotes = [];
} catch(e) { dayNotes = []; }

let showBlockedDatesPanel = false;
let showCustomCleaningsPanel = false;
let showDayNotesPanel = false;
let showNext10DaysCalendar = false;

let customCleaningsMode = "add"; // "add" ou "remove"
let customSelectedHouse = "vizinho"; // "vizinho", "achada", "impasse"
let customSelectedRoom = "Vizinho 1";

function isBlockedDate(date) {
    return blockedDates.includes(formatDateKey(date));
}

function isSuppressedCleaning(dateKey, room) {
    return suppressedCleanings.some(s => s.dateKey === dateKey && s.room === room);
}

window.toggleBlockedDatesPanel = function() {
    showBlockedDatesPanel = !showBlockedDatesPanel;
    if (showBlockedDatesPanel) { showCustomCleaningsPanel = false; showDayNotesPanel = false; }
    showCleaningPlan();
};

window.toggleCustomCleaningsPanel = function() {
    showCustomCleaningsPanel = !showCustomCleaningsPanel;
    if (showCustomCleaningsPanel) { showBlockedDatesPanel = false; showDayNotesPanel = false; }
    showCleaningPlan();
};

window.toggleDayNotesPanel = function() {
    showDayNotesPanel = !showDayNotesPanel;
    if (showDayNotesPanel) { showBlockedDatesPanel = false; showCustomCleaningsPanel = false; }
    showCleaningPlan();
};

window.addDayNote = function() {
    const dateInput = document.getElementById('al-day-note-date');
    const textInput = document.getElementById('al-day-note-text');
    if (!dateInput || !dateInput.value || !textInput) return;
    const dk = dateInput.value;
    const text = textInput.value.trim();
    if (!text) return;

    dayNotes.push({
        id: "note_" + Date.now() + "_" + Math.random().toString(36).substr(2, 4),
        dateKey: dk,
        text,
        createdAt: new Date().toISOString()
    });
    dayNotes.sort((a, b) => String(a.dateKey || "").localeCompare(String(b.dateKey || "")));
    cloudHistory["_dayNotes"] = dayNotes;
    try { localStorage.setItem("al_day_notes", JSON.stringify(dayNotes)); } catch(e) {}
    if (historyLoadedOk) saveToCloudHistory(cloudHistory);

    textInput.value = "";
    showCleaningPlan();
};

window.removeDayNote = function(id) {
    dayNotes = dayNotes.filter(n => n && n.id !== id);
    cloudHistory["_dayNotes"] = dayNotes;
    try { localStorage.setItem("al_day_notes", JSON.stringify(dayNotes)); } catch(e) {}
    if (historyLoadedOk) saveToCloudHistory(cloudHistory);
    showCleaningPlan();
};

window.setCustomCleaningsMode = function(mode) {
    customCleaningsMode = mode;
    showCleaningPlan();
};

window.setCustomSelectedHouse = function(house) {
    customSelectedHouse = house;
    const rooms = getHouseRooms(house);
    if (rooms.length > 0 && !rooms.includes(customSelectedRoom)) {
        customSelectedRoom = rooms[0];
    }
    showCleaningPlan();
};

window.setCustomSelectedRoom = function(room) {
    customSelectedRoom = room;
    showCleaningPlan();
};

window.toggleNext10DaysCalendar = function(event) {
    if (event) event.stopPropagation();
    showNext10DaysCalendar = !showNext10DaysCalendar;
    showCleaningPlan();
};

window.addBlockedDate = function() {
    const input = document.getElementById('al-blocked-date-input');
    if (!input || !input.value) return;
    const dk = input.value; // já está em formato YYYY-MM-DD
    if (!blockedDates.includes(dk)) {
        blockedDates.push(dk);
        blockedDates.sort();
        cloudHistory["_blockedDates"] = blockedDates;
        try { localStorage.setItem("al_blocked_dates", JSON.stringify(blockedDates)); } catch(e) {}
        if (historyLoadedOk) saveToCloudHistory(cloudHistory);
        syncCleaningPlan();
    }
    input.value = '';
    showCleaningPlan();
};

window.removeBlockedDate = function(dk) {
    blockedDates = blockedDates.filter(d => d !== dk);
    cloudHistory["_blockedDates"] = blockedDates;
    try { localStorage.setItem("al_blocked_dates", JSON.stringify(blockedDates)); } catch(e) {}
    if (historyLoadedOk) saveToCloudHistory(cloudHistory);
    syncCleaningPlan();
    showCleaningPlan();
};

window.addCustomCleaning = function() {
    const dateInput = document.getElementById('al-custom-date-input');
    const noteInput = document.getElementById('al-custom-note-input');
    if (!dateInput || !dateInput.value) return;

    const dk = dateInput.value;
    const room = customSelectedRoom;
    const note = noteInput ? noteInput.value.trim() : "";

    const newCleaning = {
        id: "cust_" + Date.now() + "_" + Math.random().toString(36).substr(2, 4),
        dateKey: dk,
        room: room,
        note: note,
        createdAt: new Date().toISOString()
    };

    customCleanings.push(newCleaning);
    customCleanings.sort((a,b) => a.dateKey.localeCompare(b.dateKey));
    cloudHistory["_customCleanings"] = customCleanings;
    try { localStorage.setItem("al_custom_cleanings", JSON.stringify(customCleanings)); } catch(e) {}
    if (historyLoadedOk) saveToCloudHistory(cloudHistory);
    
    if (noteInput) noteInput.value = "";
    showCleaningPlan();
};

window.removeCustomCleaning = function(id) {
    customCleanings = customCleanings.filter(c => c.id !== id);
    cloudHistory["_customCleanings"] = customCleanings;
    try { localStorage.setItem("al_custom_cleanings", JSON.stringify(customCleanings)); } catch(e) {}
    if (historyLoadedOk) saveToCloudHistory(cloudHistory);
    showCleaningPlan();
};

window.addSuppressedCleaning = function(optDk, optRoom, optReason) {
    let dk = optDk;
    let room = optRoom;
    let reason = optReason;

    if (!dk || !room) {
        const dateInput = document.getElementById('al-custom-date-input');
        if (dateInput && dateInput.value) dk = dateInput.value;
        room = customSelectedRoom;
        const noteInput = document.getElementById('al-custom-note-input');
        reason = noteInput ? noteInput.value.trim() : "";
    }
    if (!dk || !room) return;

    const id = `${dk}_${room}`;
    if (!suppressedCleanings.some(s => s.id === id || (s.dateKey === dk && s.room === room))) {
        suppressedCleanings.push({
            id: id,
            dateKey: dk,
            room: room,
            reason: reason || "",
            createdAt: new Date().toISOString()
        });
        suppressedCleanings.sort((a,b) => a.dateKey.localeCompare(b.dateKey));
        cloudHistory["_suppressedCleanings"] = suppressedCleanings;
        try { localStorage.setItem("al_suppressed_cleanings", JSON.stringify(suppressedCleanings)); } catch(e) {}
        if (historyLoadedOk) saveToCloudHistory(cloudHistory);
    }
    const noteInput = document.getElementById('al-custom-note-input');
    if (noteInput) noteInput.value = "";
    showCleaningPlan();
};

window.removeSuppressedCleaning = function(idOrDk, optRoom) {
    suppressedCleanings = suppressedCleanings.filter(s => {
        if (optRoom) return !(s.dateKey === idOrDk && s.room === optRoom);
        return s.id !== idOrDk && s.dateKey !== idOrDk;
    });
    cloudHistory["_suppressedCleanings"] = suppressedCleanings;
    try { localStorage.setItem("al_suppressed_cleanings", JSON.stringify(suppressedCleanings)); } catch(e) {}
    if (historyLoadedOk) saveToCloudHistory(cloudHistory);
    showCleaningPlan();
};

// ══════════════════════════════════════════════════
// DEFINIÇÕES DA APP (Moradas nas Cópias, etc.)
// ══════════════════════════════════════════════════
function getAppSettings() {
    if (!cloudHistory["_settings"] || typeof cloudHistory["_settings"] !== 'object') {
        let localInclude = localStorage.getItem("al_include_addresses");
        let localShowBeds = localStorage.getItem("al_show_bed_types");
        cloudHistory["_settings"] = {
            includeAddresses: localInclude !== null ? localInclude === 'true' : true,
            showBedTypesOnScreen: localShowBeds !== null ? localShowBeds === 'true' : true
        };
    }
    if (cloudHistory["_settings"].includeAddresses === undefined) {
        cloudHistory["_settings"].includeAddresses = true;
    }
    if (cloudHistory["_settings"].showBedTypesOnScreen === undefined) {
        cloudHistory["_settings"].showBedTypesOnScreen = true;
    }
    return cloudHistory["_settings"];
}

window.toggleIncludeAddresses = function() {
    const settings = getAppSettings();
    settings.includeAddresses = !settings.includeAddresses;
    try { localStorage.setItem("al_include_addresses", String(settings.includeAddresses)); } catch(e) {}
    if (historyLoadedOk) saveToCloudHistory(cloudHistory);
    renderCurrentView();
};

window.toggleShowBedTypesOnScreen = function() {
    const settings = getAppSettings();
    settings.showBedTypesOnScreen = !settings.showBedTypesOnScreen;
    try { localStorage.setItem("al_show_bed_types", String(settings.showBedTypesOnScreen)); } catch(e) {}
    if (historyLoadedOk) saveToCloudHistory(cloudHistory);
    renderCurrentView();
};

// ══════════════════════════════════════════════════
// REGISTO E DETEÇÃO DE DISPOSITIVOS
// ══════════════════════════════════════════════════
function getDeviceFingerprint() {
    let devId = null;
    try {
        devId = localStorage.getItem("al_device_id");
    } catch(e) {}
    if (!devId) {
        devId = "dev_" + Math.random().toString(36).substring(2, 10) + "_" + Date.now().toString(36);
        try { localStorage.setItem("al_device_id", devId); } catch(e) {}
    }
    return devId;
}

function getWebGLRenderer() {
    try {
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
        if (gl) {
            const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
            if (debugInfo) {
                return gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || "";
            }
        }
    } catch(e) {}
    return "";
}

function detectDetailedIPhoneModel() {
    const ua = navigator.userAgent || "";
    const w = Math.min(window.screen.width, window.screen.height);
    const h = Math.max(window.screen.width, window.screen.height);
    const dpr = window.devicePixelRatio || 1;
    const gpu = getWebGLRenderer().toUpperCase();

    // 1. iPhone 16 Pro Max (440 x 956 @3x)
    if (w === 440 && h === 956) return "iPhone 16 Pro Max";
    // 2. iPhone 16 Pro (402 x 874 @3x)
    if (w === 402 && h === 874) return "iPhone 16 Pro";

    // 3. 430 x 932 @3x (iPhone 16 Plus / 15 Plus / 15 Pro Max)
    if (w === 430 && h === 932) {
        if (gpu.includes("A18")) return "iPhone 16 Plus";
        if (gpu.includes("A17")) return "iPhone 15 Pro Max";
        if (gpu.includes("A16")) return "iPhone 15 Plus";
        return "iPhone 15 / 16 Plus / Pro Max";
    }

    // 4. 428 x 926 @3x (iPhone 14 Pro Max / 14 Plus / 13 Pro Max / 12 Pro Max)
    if (w === 428 && h === 926) {
        if (gpu.includes("A16")) return "iPhone 14 Pro Max";
        if (gpu.includes("A15")) return "iPhone 14 Plus / 13 Pro Max";
        if (gpu.includes("A14")) return "iPhone 12 Pro Max";
        return "iPhone 14 Plus / 13 Pro Max / 12 Pro Max";
    }

    // 5. 393 x 852 @3x (iPhone 16 / 15 Pro / 15 / 14 Pro)
    if (w === 393 && h === 852) {
        if (gpu.includes("A18")) return "iPhone 16";
        if (gpu.includes("A17")) return "iPhone 15 Pro";
        if (gpu.includes("A16")) return "iPhone 15 / 14 Pro";
        return "iPhone 15 / 15 Pro / 16 / 14 Pro";
    }

    // 6. 390 x 844 @3x (iPhone 14 / 13 Pro / 13 / 12 Pro / 12)
    if (w === 390 && h === 844) {
        if (gpu.includes("A15")) return "iPhone 14 / 13 / 13 Pro";
        if (gpu.includes("A14")) return "iPhone 12 / 12 Pro";
        return "iPhone 14 / 13 / 12";
    }

    // 7. 375 x 812 @3x (iPhone 13 mini / 12 mini / 11 Pro / XS / X)
    if (w === 375 && h === 812) {
        if (dpr >= 3) {
            if (gpu.includes("A15")) return "iPhone 13 mini";
            if (gpu.includes("A14")) return "iPhone 12 mini";
            if (gpu.includes("A13")) return "iPhone 11 Pro";
            if (gpu.includes("A12")) return "iPhone XS";
            if (gpu.includes("A11")) return "iPhone X";
            return "iPhone 13 mini / 12 mini / 11 Pro / X";
        }
    }

    // 8. 414 x 896 (iPhone 11 Pro Max / XS Max / 11 / XR)
    if (w === 414 && h === 896) {
        if (dpr >= 3) {
            if (gpu.includes("A13")) return "iPhone 11 Pro Max";
            return "iPhone 11 Pro Max / XS Max";
        } else {
            return "iPhone 11 / XR";
        }
    }

    // 9. 414 x 736 @3x (iPhone 8 Plus / 7 Plus / 6s Plus)
    if (w === 414 && h === 736) {
        if (gpu.includes("A11")) return "iPhone 8 Plus";
        if (gpu.includes("A10")) return "iPhone 7 Plus";
        return "iPhone 8 Plus / 7 Plus / 6s Plus";
    }

    // 10. 375 x 667 @2x (iPhone SE 2/3 / 8 / 7 / 6s)
    if (w === 375 && h === 667) {
        if (gpu.includes("A15")) return "iPhone SE (3ª ger.)";
        if (gpu.includes("A13")) return "iPhone SE (2ª ger.)";
        if (gpu.includes("A11")) return "iPhone 8";
        if (gpu.includes("A10")) return "iPhone 7";
        return "iPhone SE / 8 / 7";
    }

    // 11. 320 x 568 @2x (iPhone SE 1 / 5s)
    if (w === 320 && h === 568) {
        return "iPhone SE (1ª ger.) / 5s";
    }

    // Fallback com versão de iOS
    let iosVer = "";
    const vm = ua.match(/OS\s+([\d_]+)\s+like/i);
    if (vm && vm[1]) iosVer = " iOS " + vm[1].replace(/_/g, '.');
    return `iPhone${iosVer ? ` (${iosVer})` : ''}`;
}

function detectDeviceName() {
    const ua = navigator.userAgent || "";
    let name = "Dispositivo";
    let icon = "💻";

    // 1. Detectar Navegador
    let browser = "";
    if (/CriOS\//i.test(ua)) browser = "Chrome iOS";
    else if (/FxiOS\//i.test(ua)) browser = "Firefox iOS";
    else if (/EdgiOS\//i.test(ua)) browser = "Edge iOS";
    else if (/Edg\//i.test(ua)) browser = "Edge";
    else if (/Chrome\//i.test(ua) && !/Chromium|Edg|CriOS/i.test(ua)) browser = "Chrome";
    else if (/Safari\//i.test(ua) && !/Chrome|CriOS/i.test(ua)) browser = "Safari";
    else if (/Firefox\//i.test(ua)) browser = "Firefox";
    else if (/OPR\//i.test(ua) || /Opera/i.test(ua)) browser = "Opera";

    // 2. Detectar iPhone / iPad / iOS
    if (/iPhone/i.test(ua)) {
        icon = "📱";
        const iphoneModel = detectDetailedIPhoneModel();
        name = `${iphoneModel}${browser ? ` (${browser})` : ''}`;
    }
    else if (/iPad/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) {
        icon = "📱";
        let iosVer = "";
        const vm = ua.match(/OS\s+([\d_]+)\s+like/i);
        if (vm && vm[1]) iosVer = " iPadOS " + vm[1].replace(/_/g, '.');
        name = `iPad${browser ? ` (${browser})` : (iosVer || ' (iPadOS)')}`;
    }
    // 3. Detectar Android e Modelo Específico do Hardware
    else if (/Android/i.test(ua)) {
        icon = "📱";
        let model = "";
        const m = ua.match(/Android\s+[^;]+;\s*([^;)]+?)(?:\s+Build|\))/i);
        if (m && m[1]) {
            model = m[1].trim().replace(/^wv\s+/i, '').replace(/;\s*wv/i, '');
        }

        if (model && model !== "K" && model.toLowerCase() !== "mobile") {
            let brand = "";
            if (/^SM-|^GT-|^SCH-/i.test(model)) brand = "Samsung ";
            else if (/^Pixel/i.test(model)) brand = "Google ";
            else if (/^Redmi|^Mi\s|^POCO|^2\d{3}[A-Z0-9]+/i.test(model)) brand = "Xiaomi ";
            else if (/^CPH|^RMX/i.test(model)) brand = "Oppo/Realme ";
            else if (/^moto/i.test(model)) brand = "Motorola ";
            else if (/^HUAWEI|^VOG-|^ELE-/i.test(model)) brand = "Huawei ";
            else if (/^ONEPLUS/i.test(model)) brand = "OnePlus ";

            name = `${brand}${model}${browser ? ` (${browser})` : ''}`;
        } else {
            name = (/Mobile/i.test(ua) ? "Android" : "Tablet Android") + (browser ? ` (${browser})` : '');
        }
    }
    // 4. Detectar Windows
    else if (/Windows NT 10\.0/i.test(ua)) {
        name = `Windows 10/11${browser ? ` (${browser})` : ' PC'}`;
        icon = "💻";
    }
    else if (/Windows NT 6\./i.test(ua)) {
        name = `Windows 7/8${browser ? ` (${browser})` : ' PC'}`;
        icon = "💻";
    }
    else if (/Windows/i.test(ua)) {
        name = `Windows PC${browser ? ` (${browser})` : ''}`;
        icon = "💻";
    }
    // 5. Detectar Mac / Linux
    else if (/Macintosh|Mac OS/i.test(ua)) {
        name = `Mac / MacBook${browser ? ` (${browser})` : ''}`;
        icon = "💻";
    }
    else if (/Linux/i.test(ua)) {
        name = `Computador Linux${browser ? ` (${browser})` : ''}`;
        icon = "💻";
    }

    return { name, icon };
}

function logDeviceAccess() {
    try {
        const devId = getDeviceFingerprint();
        const detected = detectDeviceName();

        if (!cloudHistory["_devices"] || typeof cloudHistory["_devices"] !== 'object') {
            cloudHistory["_devices"] = {};
        }

        const now = new Date();
        const nowMs = now.getTime();
        const todayStr = formatDateKey(now);
        const existing = cloudHistory["_devices"][devId] || {};
        const prevLastSeenMs = existing.lastSeen ? Date.parse(existing.lastSeen) : NaN;
        const prevDay = existing.lastSeen ? formatDateKey(new Date(existing.lastSeen)) : "";
        const metaChanged = !existing.id
            || existing.name !== detected.name
            || existing.platform !== (navigator.platform || "")
            || existing.screen !== `${window.innerWidth}x${window.innerHeight}`;
        const cooldownElapsed = !Number.isFinite(prevLastSeenMs)
            || (nowMs - prevLastSeenMs) >= 6 * 3600 * 1000
            || prevDay !== todayStr;

        if (!metaChanged && !cooldownElapsed) {
            return false;
        }

        cloudHistory["_devices"][devId] = {
            id: devId,
            name: detected.name,
            icon: detected.icon,
            platform: navigator.platform || "",
            screen: `${window.innerWidth}x${window.innerHeight}`,
            firstSeen: existing.firstSeen || now.toISOString(),
            lastSeen: now.toISOString(),
            visitsCount: (existing.visitsCount || 0) + 1
        };

        if (!Array.isArray(cloudHistory["_access_logs"])) {
            cloudHistory["_access_logs"] = [];
        }

        const lastLog = cloudHistory["_access_logs"][cloudHistory["_access_logs"].length - 1];
        const isRecent = lastLog && lastLog.deviceId === devId && (nowMs - new Date(lastLog.timestamp).getTime()) < 6 * 3600 * 1000;

        if (!isRecent) {
            cloudHistory["_access_logs"].push({
                deviceId: devId,
                deviceName: detected.name,
                icon: detected.icon,
                timestamp: now.toISOString(),
                dateKey: todayStr,
                timeStr: now.toLocaleTimeString("pt-PT", { hour: '2-digit', minute: '2-digit' })
            });

            if (cloudHistory["_access_logs"].length > 200) {
                cloudHistory["_access_logs"] = cloudHistory["_access_logs"].slice(-200);
            }
        }

        // Se o dispositivo suportar Client Hints de alta precisão (Chrome/Edge em Android ou PC), atualiza o modelo exato
        if (navigator.userAgentData && navigator.userAgentData.getHighEntropyValues) {
            navigator.userAgentData.getHighEntropyValues(['model', 'platform']).then(uaData => {
                if (uaData && uaData.model && uaData.model.trim() !== "") {
                    let brand = "";
                    const m = uaData.model.trim();
                    if (/^SM-|^GT-/i.test(m)) brand = "Samsung ";
                    else if (/^Pixel/i.test(m)) brand = "Google ";
                    else if (/^Redmi|^POCO/i.test(m)) brand = "Xiaomi ";

                    const exactName = `${brand}${m}`;
                    if (cloudHistory["_devices"] && cloudHistory["_devices"][devId] && cloudHistory["_devices"][devId].name !== exactName) {
                        cloudHistory["_devices"][devId].name = exactName;
                        if (historyLoadedOk) saveToCloudHistory(cloudHistory);
                    }
                }
            }).catch(() => {});
        }
        return true;
    } catch(e) {
        console.warn("Erro ao registar dispositivo:", e);
        return false;
    }
}

// TEMA INICIAL
let currentTheme = localStorage.getItem("al_theme") || "white";
if (!VALID_THEME_KEYS.includes(currentTheme)) currentTheme = "white";
document.body.setAttribute("data-theme", currentTheme);

function applyDynamicRandomTheme() {
    let dynStyle = document.getElementById("al-theme-aleatorio-dynamic");
    if (!dynStyle) {
        dynStyle = document.createElement("style");
        dynStyle.id = "al-theme-aleatorio-dynamic";
        document.head.appendChild(dynStyle);
    }
    dynStyle.textContent = getRandomUniverseCSS();
}

if (currentTheme === "aleatorio") {
    applyDynamicRandomTheme();
}

window.setTheme = function(themeKey) {
    currentTheme = themeKey;
    try { localStorage.setItem("al_theme", themeKey); } catch(e){}
    document.body.setAttribute("data-theme", currentTheme);
    if (themeKey === "aleatorio") applyDynamicRandomTheme();
    renderCurrentView();
};

window.rerollRandomTheme = function(event) {
    if (event) event.stopPropagation();
    currentTheme = "aleatorio";
    try { localStorage.setItem("al_theme", "aleatorio"); } catch(e){}
    document.body.setAttribute("data-theme", "aleatorio");
    applyDynamicRandomTheme();
    renderCurrentView();
};

let showFloatingSubMenu = false;
let showNavButtons = false;

window.toggleNavButtons = function(event) {
    if (event) event.stopPropagation();
    showNavButtons = !showNavButtons;
    const headerSec = document.getElementById('al-collapsible-header');
    if (headerSec) {
        if (showNavButtons) {
            headerSec.classList.remove('header-collapsed');
            headerSec.classList.add('header-expanded');
        } else {
            headerSec.classList.remove('header-expanded');
            headerSec.classList.add('header-collapsed');
        }
    }
};

window.toggleFloatingSubMenu = function(event) {
    if (event) event.stopPropagation();
    showFloatingSubMenu = !showFloatingSubMenu;
    const sub = document.getElementById('al-floating-sub-items');
    if (sub) {
        if (showFloatingSubMenu) {
            sub.classList.remove('menu-collapsed');
            sub.classList.add('menu-expanded');
        } else {
            sub.classList.remove('menu-expanded');
            sub.classList.add('menu-collapsed');
            const popup = document.getElementById('al-theme-popup');
            if (popup) popup.style.display = 'none';
        }
    }
};

window.toggleThemePopup = function(event) {
    if (event) event.stopPropagation();
    const popup = document.getElementById('al-theme-popup');
    if (popup) {
        const isOpen = popup.style.display === 'block';
        popup.style.display = isOpen ? 'none' : 'block';
    }
};

document.addEventListener('click', function(e) {
    const popup = document.getElementById('al-theme-popup');
    if (popup && popup.style.display === 'block') {
        if (!e.target.closest('.theme-popup-wrapper')) {
            popup.style.display = 'none';
        }
    }
    if (showFloatingSubMenu && !e.target.closest('.floating-menu-container')) {
        showFloatingSubMenu = false;
        const sub = document.getElementById('al-floating-sub-items');
        if (sub) {
            sub.classList.remove('menu-expanded');
            sub.classList.add('menu-collapsed');
        }
    }
});

function buildThemePopupHTML() {
    let items = THEME_LIST.map(t =>
        `<div onclick="event.stopPropagation(); window.setTheme('${t.key}')" class="theme-popup-item ${currentTheme===t.key?'active':''}">${t.emoji} ${t.label}</div>`
    ).join('');
    return `<div id="al-theme-popup" class="theme-popup" style="display: none;">${items}</div>`;
}

function renderNavigation() {
    const isCleaning = currentView === "cleaning";
    const isCalendar = currentView === "calendar";
    const isOccupancy = currentView === "occupancy";
    const isLaundry = currentView === "laundry";
    const isPayments = currentView === "payments";
    const isHostkit = currentView === "hostkit";
    const isSnapshots = currentView === "snapshots";
    const isSettings = currentView === "settings";
    const themeEmoji = getThemeEmoji(currentTheme);

    const floatingMenu = `
        <div class="floating-menu-container">
            <button onclick="window.toggleFloatingSubMenu(event)" class="menu-trigger-btn" title="Definições e Ferramentas">
                <img src="icone2.jpeg" alt="Menu" class="menu-trigger-img">
            </button>
            <button onclick="window.toggleTimelineCalendar(event)" class="calendar-quick-btn ${isCalendar?'active':''}" title="${isCalendar?'Voltar ao Início':'Calendário Geral (Estadias)'}">
                📅
            </button>
            <div id="al-floating-sub-items" class="floating-sub-items with-calendar ${showFloatingSubMenu ? 'menu-expanded' : 'menu-collapsed'}">
                <div class="theme-popup-wrapper">
                    <button onclick="window.toggleThemePopup(event)" class="clock-btn" title="Mudar Estilo">${themeEmoji}</button>
                    ${buildThemePopupHTML()}
                </div>
                ${currentTheme === 'aleatorio' ? `<button onclick="window.rerollRandomTheme(event)" class="clock-btn" title="Sortear Outro Estilo! (Atual: ${currentRandomPresetName})" style="background: linear-gradient(135deg, #ec4899, #8b5cf6); color: white; border: none;">🎲</button>` : ''}
                <button onclick="window.toggleHostkitView()" class="clock-btn ${isHostkit?'active':''}" title="${isHostkit?'Voltar ao Início':'Hostkit: Auto-Faturação & Estatísticas'}" style="${isHostkit?'background-color:#e2e6ea;':''}">🧾</button>
                <button onclick="window.toggleSnapshots()" class="clock-btn ${isSnapshots?'active':''}" title="${isSnapshots?'Voltar ao Início':'Ver Previsões'}" style="${isSnapshots?'background-color:#e2e6ea;':''}">🕒</button>
                <button onclick="window.toggleSettings()" class="clock-btn ${isSettings?'active':''}" title="${isSettings?'Voltar ao Início':'Definições e Dispositivos'}" style="${isSettings?'background-color:#e2e6ea;':''}">⚙️</button>
            </div>
        </div>
    `;

    // Linha de topo: [ 🏡 Casas do Martim ] à esquerda e [ Ícone Quadrado ] à direita
    const topBar = `
        <div class="top-navbar-row" style="margin-bottom: 18px;">
            <div onclick="window.toggleNavButtons(event)" class="al-badge-title" role="button" tabindex="0" title="Ver / Ocultar Menu de Limpezas e Casas">
                🏡 Casas do Martim
            </div>
            ${floatingMenu}
        </div>
    `;

    let navButtonsHtml = "";

    if (currentTheme === "outono") {
        navButtonsHtml = `
            <div style="margin-bottom: 24px; width: 100%; display: flex; flex-direction: column; gap: 8px; clear: both;">
                <button onclick="window.switchMainView('cleaning')" class="segment-btn ${isCleaning?'active-cleaning':''}">🧹 Limpezas</button>
                <button onclick="window.switchMainView('occupancy')" class="segment-btn ${isOccupancy?'active-occupancy':''}">📊 Disponibilidade</button>
                <button onclick="window.switchMainView('laundry')" class="segment-btn ${isLaundry?'active-laundry':''}">🧺 Stock Lavandaria</button>
                <button onclick="window.switchMainView('payments')" class="segment-btn ${isPayments?'active-payments':''}">💶 Pagamentos</button>
                <button onclick="window.switchMainView('hostkit')" class="segment-btn ${isHostkit?'active-hostkit':''}">🧾 Hostkit & Estatísticas</button>
            </div>`;
    } else {
        navButtonsHtml = `
            <div style="margin-bottom: 20px; width: 100%; display: flex; gap: 10px; flex-wrap: wrap; clear: both;">
                <button onclick="window.switchMainView('cleaning')" style="padding: 12px 18px; font-size: 15px; cursor: pointer; border-radius: 8px; border: 2px solid #007bff; background-color: ${isCleaning?'#007bff':'#ffffff'}; color: ${isCleaning?'#ffffff':'#007bff'}; font-weight: bold; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">🧹 Plano de Limpezas</button>
                <button onclick="window.switchMainView('occupancy')" style="padding: 12px 18px; font-size: 15px; cursor: pointer; border-radius: 8px; border: 2px solid #28a745; background-color: ${isOccupancy?'#28a745':'#ffffff'}; color: ${isOccupancy?'#ffffff':'#28a745'}; font-weight: bold; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">📊 Disponibilidade da Casa</button>
                <button onclick="window.switchMainView('laundry')" style="padding: 12px 18px; font-size: 15px; cursor: pointer; border-radius: 8px; border: 2px solid #0284c7; background-color: ${isLaundry?'#0284c7':'#ffffff'}; color: ${isLaundry?'#ffffff':'#0284c7'}; font-weight: bold; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">🧺 Stock Lavandaria</button>
                <button onclick="window.switchMainView('payments')" style="padding: 12px 18px; font-size: 15px; cursor: pointer; border-radius: 8px; border: 2px solid #8b5cf6; background-color: ${isPayments?'#8b5cf6':'#ffffff'}; color: ${isPayments?'#ffffff':'#8b5cf6'}; font-weight: bold; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">💶 Pagamentos</button>
                <button onclick="window.switchMainView('hostkit')" style="padding: 12px 18px; font-size: 15px; cursor: pointer; border-radius: 8px; border: 2px solid #0d9488; background-color: ${isHostkit?'#0d9488':'#ffffff'}; color: ${isHostkit?'#ffffff':'#0d9488'}; font-weight: bold; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">🧾 Hostkit & Estatísticas</button>
            </div>`;
    }

    return `
        ${topBar}
        <div id="al-collapsible-header" class="collapsible-header-section ${showNavButtons ? 'header-expanded' : 'header-collapsed'}">
            ${navButtonsHtml}
        </div>
    `;
}

function renderCurrentView() {
    if (currentView === "worker") showWorkerView();
    else if (currentView === "cleaning") showCleaningPlan();
    else if (currentView === "calendar") showTimelineCalendarView();
    else if (currentView === "occupancy") showOccupancyPlan();
    else if (currentView === "snapshots") showSnapshotsPlan();
    else if (currentView === "laundry") showLaundryStockView();
    else if (currentView === "settings") showSettingsView();
    else if (currentView === "payments") showPaymentsView();
    else if (currentView === "hostkit") showHostkitView();
}

window.toggleHostkitView = function() {
    if (currentView === "hostkit") {
        currentView = "cleaning";
    } else {
        currentView = "hostkit";
        if (!hostkitSnapshot) fetchHostkitData(false);
    }
    showFloatingSubMenu = false;
    renderCurrentView();
};

window.toggleTimelineCalendar = function(event) {
    if (event) event.stopPropagation();
    if (currentView === "calendar") {
        currentView = "cleaning";
    } else {
        currentView = "calendar";
        if (!hostkitSnapshot) fetchHostkitData(true);
    }
    showFloatingSubMenu = false;
    renderCurrentView();
};

window.toggleSnapshots = function() {
    if (currentView === "snapshots") {
        currentView = "cleaning";
    } else {
        currentView = "snapshots";
        selectedSnapshotDate = null;
    }
    renderCurrentView();
};

window.toggleSettings = function() {
    if (currentView === "settings") {
        currentView = "cleaning";
    } else {
        currentView = "settings";
    }
    renderCurrentView();
};

async function fetchWithTimeout(resource, options = {}, timeout = 10000) {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), timeout);
    const separator = resource.includes("?") ? "&" : "?";
    const noCacheUrl = `${resource}${separator}_t=${Date.now()}`;
    const noCacheOptions = { ...options, cache: 'no-store', signal: controller.signal };
    try { const response = await fetch(noCacheUrl, noCacheOptions); clearTimeout(id); return response; }
    catch (error) { clearTimeout(id); throw error; }
}

window.copyFromData = function(btnElement, encodedText) {
    const text = decodeURIComponent(encodedText);
    navigator.clipboard.writeText(text).then(() => {
        const originalText = btnElement.innerText;
        btnElement.innerText = "Copiado! ✅";
        setTimeout(() => { btnElement.innerText = originalText; }, 1500);
    }).catch(err => { console.error("Erro ao copiar:", err); });
};

window.switchMainView = function(view) {
    currentView = view;
    if (currentView === "snapshots") selectedSnapshotDate = null;
    renderCurrentView();
};
window.toggleHistoryView = function() { showHistoryMode = !showHistoryMode; showCleaningPlan(); };
window.toggleOccupancyStats = function() { showOccupancyStats = !showOccupancyStats; if (!showOccupancyStats) showPastStatsMode = false; showOccupancyPlan(); };
window.togglePastStats = function() { showPastStatsMode = !showPastStatsMode; showOccupancyPlan(); };
window.selectHouse = function(house) { selectedHouse = house; showOccupancyPlan(); };
window.selectSnapshot = function(dateKey) { selectedSnapshotDate = dateKey; showSnapshotsPlan(); };
window.dismissReview = function(keyOrRoom) {
    if (!cloudHistory["_reviews"] || typeof cloudHistory["_reviews"] !== 'object') return;
    const reviews = cloudHistory["_reviews"];
    let changed = false;
    Object.keys(reviews).forEach(k => {
        if (k === keyOrRoom || reviews[k]?.room === keyOrRoom || reviews[k]?.id === keyOrRoom) {
            delete reviews[k];
            changed = true;
        }
    });
    if (changed) {
        if (historyLoadedOk) saveToCloudHistory(cloudHistory);
        renderCurrentView();
    }
};

// ══════════════════════════════════════════════════
// PERSISTÊNCIA NA CLOUD & LOCALSTORAGE
// ══════════════════════════════════════════════════
async function fetchCloudHistory() {
    try {
        const res = await fetchWithTimeout(`${WORKER_BASE_URL}?action=getHistory`, {}, 8000);
        let data = await res.json();
        cloudHistory = typeof data === 'string' ? JSON.parse(data) : data;
        if (typeof cloudHistory !== 'object' || cloudHistory === null || Array.isArray(cloudHistory)) cloudHistory = {};
        historyLoadedOk = true;
        const initialCloudJson = JSON.stringify(cloudHistory);

        // Sincroniza e une dias bloqueados da cloud + local para nunca esquecer nenhum dia bloqueado
        let mergedBlocked = new Set(blockedDates);
        if (Array.isArray(cloudHistory["_blockedDates"])) {
            cloudHistory["_blockedDates"].forEach(d => mergedBlocked.add(d));
        }
        blockedDates = Array.from(mergedBlocked).sort();
        cloudHistory["_blockedDates"] = blockedDates;
        try { localStorage.setItem("al_blocked_dates", JSON.stringify(blockedDates)); } catch(e) {}

        // Sincroniza dados de pagamentos/horas da cloud
        if (cloudHistory["_payroll"] && typeof cloudHistory["_payroll"] === 'object') {
            try { localStorage.setItem("al_payroll_backup", JSON.stringify(cloudHistory["_payroll"])); } catch(e) {}
        } else {
            try {
                const localPayroll = JSON.parse(localStorage.getItem("al_payroll_backup") || 'null');
                if (localPayroll) cloudHistory["_payroll"] = localPayroll;
            } catch(e) {}
        }

        // Sincroniza dados de Bolt da cloud
        if (cloudHistory["_bolt"] && typeof cloudHistory["_bolt"] === 'object') {
            try { localStorage.setItem("al_bolt_backup", JSON.stringify(cloudHistory["_bolt"])); } catch(e) {}
        } else {
            try {
                const localBolt = JSON.parse(localStorage.getItem("al_bolt_backup") || 'null');
                if (localBolt) cloudHistory["_bolt"] = localBolt;
            } catch(e) {}
        }

        // Sincroniza limpezas específicas da cloud + local
        let mergedCustom = new Map();
        customCleanings.forEach(c => {
            if (c && c.dateKey && c.room) {
                const id = c.id || `${c.dateKey}_${c.room}`;
                mergedCustom.set(id, { ...c, id });
            }
        });
        if (Array.isArray(cloudHistory["_customCleanings"])) {
            cloudHistory["_customCleanings"].forEach(c => {
                if (c && c.dateKey && c.room) {
                    const id = c.id || `${c.dateKey}_${c.room}`;
                    mergedCustom.set(id, { ...c, id });
                }
            });
        }
        customCleanings = Array.from(mergedCustom.values()).sort((a,b) => a.dateKey.localeCompare(b.dateKey));
        cloudHistory["_customCleanings"] = customCleanings;
        try { localStorage.setItem("al_custom_cleanings", JSON.stringify(customCleanings)); } catch(e) {}

        // Sincroniza limpezas suprimidas/removidas da cloud + local
        let mergedSuppressed = new Map();
        suppressedCleanings.forEach(s => {
            if (s && s.dateKey && s.room) {
                const id = s.id || `${s.dateKey}_${s.room}`;
                mergedSuppressed.set(id, { ...s, id });
            }
        });
        if (Array.isArray(cloudHistory["_suppressedCleanings"])) {
            cloudHistory["_suppressedCleanings"].forEach(s => {
                if (s && s.dateKey && s.room) {
                    const id = s.id || `${s.dateKey}_${s.room}`;
                    mergedSuppressed.set(id, { ...s, id });
                }
            });
        }
        suppressedCleanings = Array.from(mergedSuppressed.values()).sort((a,b) => a.dateKey.localeCompare(b.dateKey));
        cloudHistory["_suppressedCleanings"] = suppressedCleanings;
        try { localStorage.setItem("al_suppressed_cleanings", JSON.stringify(suppressedCleanings)); } catch(e) {}

        // Sincroniza avisos dispensados/apagados da primeira página
        const mergedDismissedAlerts = new Set(dismissedSysAlerts.map(x => String(x || "")).filter(Boolean));
        if (Array.isArray(cloudHistory["_dismissedSysAlerts"])) {
            cloudHistory["_dismissedSysAlerts"].forEach(k => {
                if (k) mergedDismissedAlerts.add(String(k));
            });
        }
        dismissedSysAlerts = Array.from(mergedDismissedAlerts).slice(-150);
        cloudHistory["_dismissedSysAlerts"] = dismissedSysAlerts;
        try { localStorage.setItem("al_dismissed_sysalerts", JSON.stringify(dismissedSysAlerts)); } catch(e) {}

        // Sincroniza notas diárias da cloud + local
        const mergedNotes = new Map();
        dayNotes.forEach(n => {
            if (n && n.dateKey && n.text) {
                const id = n.id || `${n.dateKey}_${n.text.slice(0, 16)}`;
                mergedNotes.set(id, { ...n, id });
            }
        });
        if (Array.isArray(cloudHistory["_dayNotes"])) {
            cloudHistory["_dayNotes"].forEach(n => {
                if (n && n.dateKey && n.text) {
                    const id = n.id || `${n.dateKey}_${n.text.slice(0, 16)}`;
                    mergedNotes.set(id, { ...n, id });
                }
            });
        }
        dayNotes = Array.from(mergedNotes.values()).sort((a, b) => String(a.dateKey || "").localeCompare(String(b.dateKey || "")));
        cloudHistory["_dayNotes"] = dayNotes;
        try { localStorage.setItem("al_day_notes", JSON.stringify(dayNotes)); } catch(e) {}

        // Regista o acesso do dispositivo apenas quando há alterações reais (evita escritas KV repetidas)
        const deviceChanged = logDeviceAccess();
        if (deviceChanged || JSON.stringify(cloudHistory) !== initialCloudJson) {
            saveToCloudHistory(cloudHistory);
        }
    }
    catch (e) {
        console.warn("Aviso: Histórico não carregou da cloud. A usar armazenamento local.", e);
        try {
            cloudHistory = JSON.parse(localStorage.getItem("al_cloud_history_backup") || "{}");
            if (Array.isArray(cloudHistory["_blockedDates"])) {
                let mergedBlocked = new Set(blockedDates);
                cloudHistory["_blockedDates"].forEach(d => mergedBlocked.add(d));
                blockedDates = Array.from(mergedBlocked).sort();
            }
            if (!cloudHistory["_payroll"]) {
                const localPayroll = JSON.parse(localStorage.getItem("al_payroll_backup") || 'null');
                if (localPayroll) cloudHistory["_payroll"] = localPayroll;
            }
            if (!cloudHistory["_bolt"]) {
                const localBolt = JSON.parse(localStorage.getItem("al_bolt_backup") || 'null');
                if (localBolt) cloudHistory["_bolt"] = localBolt;
            }
            if (Array.isArray(cloudHistory["_customCleanings"])) {
                let mergedCustom = new Map();
                customCleanings.forEach(c => {
                    if (c && c.dateKey && c.room) {
                        const id = c.id || `${c.dateKey}_${c.room}`;
                        mergedCustom.set(id, { ...c, id });
                    }
                });
                cloudHistory["_customCleanings"].forEach(c => {
                    if (c && c.dateKey && c.room) {
                        const id = c.id || `${c.dateKey}_${c.room}`;
                        mergedCustom.set(id, { ...c, id });
                    }
                });
                customCleanings = Array.from(mergedCustom.values()).sort((a,b) => a.dateKey.localeCompare(b.dateKey));
            }
            if (Array.isArray(cloudHistory["_suppressedCleanings"])) {
                let mergedSuppressed = new Map();
                suppressedCleanings.forEach(s => {
                    if (s && s.dateKey && s.room) {
                        const id = s.id || `${s.dateKey}_${s.room}`;
                        mergedSuppressed.set(id, { ...s, id });
                    }
                });
                cloudHistory["_suppressedCleanings"].forEach(s => {
                    if (s && s.dateKey && s.room) {
                        const id = s.id || `${s.dateKey}_${s.room}`;
                        mergedSuppressed.set(id, { ...s, id });
                    }
                });
                suppressedCleanings = Array.from(mergedSuppressed.values()).sort((a,b) => a.dateKey.localeCompare(b.dateKey));
            }
            if (Array.isArray(cloudHistory["_dismissedSysAlerts"])) {
                const mergedDismissedAlerts = new Set(dismissedSysAlerts.map(x => String(x || "")).filter(Boolean));
                cloudHistory["_dismissedSysAlerts"].forEach(k => {
                    if (k) mergedDismissedAlerts.add(String(k));
                });
                dismissedSysAlerts = Array.from(mergedDismissedAlerts).slice(-150);
            }
            if (Array.isArray(cloudHistory["_dayNotes"])) {
                const mergedNotes = new Map();
                dayNotes.forEach(n => {
                    if (n && n.dateKey && n.text) {
                        const id = n.id || `${n.dateKey}_${n.text.slice(0, 16)}`;
                        mergedNotes.set(id, { ...n, id });
                    }
                });
                cloudHistory["_dayNotes"].forEach(n => {
                    if (n && n.dateKey && n.text) {
                        const id = n.id || `${n.dateKey}_${n.text.slice(0, 16)}`;
                        mergedNotes.set(id, { ...n, id });
                    }
                });
                dayNotes = Array.from(mergedNotes.values()).sort((a, b) => String(a.dateKey || "").localeCompare(String(b.dateKey || "")));
            }
        } catch(err) { cloudHistory = {}; }
        historyLoadedOk = false;
        logDeviceAccess();
    }
}

async function saveToCloudHistory(newEntries) {
    try {
        localStorage.setItem("al_cloud_history_backup", JSON.stringify(newEntries));
        await fetchWithTimeout(`${WORKER_BASE_URL}?action=saveHistory`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newEntries)
        }, 8000);
    } catch (e) {
        console.error("Erro ao guardar histórico:", e);
    }
}

async function loadCalendars() {
    result.innerHTML = `
        <div style="display: flex; justify-content: flex-start; align-items: center; padding: 25px 0 20px 0;">
            <div style="display: inline-flex; align-items: center; gap: 10px; padding: 10px 18px; border-radius: 12px; background: rgba(0, 123, 255, 0.08); border: 1.5px solid rgba(0, 123, 255, 0.22); color: #007bff; font-size: 15px; font-weight: 700; box-shadow: 0 4px 12px rgba(0, 123, 255, 0.06); font-family: 'Plus Jakarta Sans', sans-serif;">
                <span style="font-size: 18px; line-height: 1;">⏳</span>
                <span>A ligar à Cloud e a carregar calendários...</span>
            </div>
        </div>
    `;

    try {
        const historyPromise = fetchCloudHistory();
        const hostkitPromise = fetchHostkitData(false);
        const healthPromise = fetchWorkflowHealth(false);
        const icalCachePromise = fetchWithTimeout(`ical-cache.json?_t=${Date.now()}`, {}, 6000)
            .then(r => (r.ok ? r.json() : null))
            .catch(() => null);

        const calendarPromises = calendars.map(async (calendar) => {
            try {
                const sep = calendar.url.includes("?") ? "&" : "?";
                const response = await fetchWithTimeout(`${calendar.url}${sep}_t=${Date.now()}`, {}, 12000);
                if (!response.ok) return { room: calendar.name, items: [], resolved: false, liveFresh: false };
                const text = await response.text();
                if (!text || !text.includes("BEGIN:VCALENDAR")) {
                    return { room: calendar.name, items: [], resolved: false, liveFresh: false };
                }
                const xCache = String(response.headers.get("X-Cache") || "").toUpperCase();
                const liveFresh = !xCache || xCache === "HIT" || xCache === "MEM-HIT" || xCache === "REFRESH";
                return {
                    room: calendar.name,
                    items: parseICS(text, calendar.name),
                    resolved: true,
                    liveFresh,
                };
            } catch (e) {
                console.warn("Erro ou atraso extremo ao carregar " + calendar.name + ". A usar backup local/Hostkit.");
                return { room: calendar.name, items: [], resolved: false, liveFresh: false };
            }
        });
        const [_, __, ___, icalCacheData, perRoomResults] = await Promise.all([
            historyPromise,
            hostkitPromise,
            healthPromise,
            icalCachePromise,
            Promise.all(calendarPromises),
        ]);

        hkFailedCalendarRooms = perRoomResults.filter(e => !e.resolved).map(e => e.room);

        const prunableRooms = new Set();
        const combined = [];
        const cutoffDate = addDays(new Date(), -7);
        cutoffDate.setHours(0, 0, 0, 0);
        const cutoffKey = formatDateKey(cutoffDate);

        perRoomResults.forEach(entry => {
            if (entry.resolved) {
                combined.push(...entry.items);
                if (entry.liveFresh) prunableRooms.add(entry.room);
                return;
            }
            const cachedList = icalCacheData && icalCacheData.rooms && icalCacheData.rooms[entry.room];
            if (Array.isArray(cachedList) && cachedList.length > 0) {
                cachedList.forEach(ev => {
                    if (!ev || !ev.checkIn || !ev.checkOut) return;
                    const ci = parseDateKey(ev.checkIn);
                    const co = parseDateKey(ev.checkOut);
                    if (co > ci) {
                        combined.push({
                            room: entry.room,
                            checkIn: ci,
                            checkOut: co,
                            code: ev.code || "",
                            phone: ev.phone || "",
                            summary: ev.summary || "Reserved",
                        });
                    }
                });
                return;
            }
            if (hostkitSnapshot && Array.isArray(hostkitSnapshot.reservations)) {
                hostkitSnapshot.reservations.forEach(r => {
                    if (!r || r.property_name !== entry.room || !r.check_in || !r.check_out) return;
                    if (r.check_out < cutoffKey) return;
                    const ci = parseDateKey(r.check_in);
                    const co = parseDateKey(r.check_out);
                    if (co > ci) {
                        combined.push({
                            room: entry.room,
                            checkIn: ci,
                            checkOut: co,
                            code: r.rcode || "",
                            phone: "",
                            summary: "Reserved",
                        });
                    }
                });
            }
        });

        hkLivePrunableRooms = prunableRooms;
        globalReservations = combined;
        syncPersistentStayHistory(globalReservations, prunableRooms);
        syncCleaningPlan(prunableRooms);
        renderCurrentView();
    } catch (err) {
        result.innerHTML = `<p style="color: red; font-weight: bold;">Erro geral: ${err.message}</p>`;
    }
}

function parseDate(d) {
    return new Date(Number(d.substring(0,4)), Number(d.substring(4,6))-1, Number(d.substring(6,8)));
}

function parseDateKey(key) {
    if (!key || typeof key !== 'string') return new Date();
    const parts = key.split("-");
    if (parts.length < 3) return new Date(key);
    return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
}

function parseICS(text, roomName) {
    const r = [];
    if (!text || !text.includes("BEGIN:VEVENT")) return r;
    const unfoldedText = String(text).replace(/\r?\n[ \t]/g, "");
    for (const event of unfoldedText.split("BEGIN:VEVENT")) {
        const summary = event.match(/SUMMARY:(.*)/i);
        if (summary && /not available|unavailable|blocked|indispon/i.test(summary[1].trim())) {
            continue;
        }
        const s = event.match(/DTSTART(?:;[^:]*)?:(\d{8})/);
        const e = event.match(/DTEND(?:;[^:]*)?:(\d{8})/);
        if (s && e) {
            const checkIn = parseDate(s[1]);
            const checkOut = parseDate(e[1]);
            if (checkOut > checkIn) {
                let code = "";
                const codeMatch = event.match(/details\/([A-Z0-9]+)/i);
                if (codeMatch) code = codeMatch[1];
                let phone = "";
                const phoneMatch = event.match(/Phone Number[^\d]*(\d+)/i);
                if (phoneMatch) phone = phoneMatch[1];
                const sumText = summary ? summary[1].trim() : "";
                r.push({ room: roomName, checkIn, checkOut, code, phone, summary: sumText });
            }
        }
    }
    return r;
}

function syncPersistentStayHistory(liveReservations, prunableRooms = null) {
    if (!cloudHistory["_stay_history"] || typeof cloudHistory["_stay_history"] !== 'object') {
        cloudHistory["_stay_history"] = {};
    }
    const store = cloudHistory["_stay_history"];
    const prevStayJson = JSON.stringify(store);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayKey = formatDateKey(today);

    const activeKeys = new Set();
    const liveCodes = new Map();

    if (Array.isArray(liveReservations)) {
        liveReservations.forEach(r => {
            if (!r || !r.room || !r.checkIn || !r.checkOut) return;
            const inKey = formatDateKey(r.checkIn);
            const outKey = formatDateKey(r.checkOut);
            const stayKey = `${r.room}_${inKey}_${outKey}`;
            const codeU = String(r.code || '').trim().toUpperCase();
            activeKeys.add(stayKey);
            if (codeU) liveCodes.set(codeU, stayKey);

            store[stayKey] = {
                room: r.room,
                checkIn: inKey,
                checkOut: outKey,
                code: r.code || '',
                phone: r.phone || '',
                summary: r.summary || ''
            };
        });
    }

    // Remove imediatamente cópias antigas com o mesmo código Airbnb (ex: reserva alterada)
    if (liveCodes.size > 0) {
        Object.keys(store).forEach(k => {
            const item = store[k];
            const itemCode = String((item && item.code) || '').trim().toUpperCase();
            if (itemCode && liveCodes.has(itemCode) && liveCodes.get(itemCode) !== k) {
                delete store[k];
            }
        });
    }

    // Só apaga reservas ativas/futuras desaparecidas se o feed ao vivo desse alojamento respondeu sem apagão global!
    const minMajority = Math.ceil(calendars.length * 0.5);
    const canPruneAny = prunableRooms instanceof Set && prunableRooms.size >= minMajority && Array.isArray(liveReservations) && liveReservations.length > 0;
    if (canPruneAny) {
        Object.keys(store).forEach(k => {
            const item = store[k];
            if (item && item.room && prunableRooms.has(item.room) && item.checkOut && item.checkOut >= todayKey) {
                if (!activeKeys.has(k)) {
                    delete store[k];
                }
            }
        });
    }

    if (JSON.stringify(store) !== prevStayJson) {
        try { localStorage.setItem("al_cloud_history_backup", JSON.stringify(cloudHistory)); } catch(e) {}
        if (historyLoadedOk) {
            saveToCloudHistory(cloudHistory);
        }
    }
}

function getAllReservationsWithHistory() {
    const map = new Map();
    const keyByCode = new Map();
    const putUnique = (key, rec) => {
        const codeU = String((rec && rec.code) || '').trim().toUpperCase();
        if (codeU) {
            const prevKey = keyByCode.get(codeU);
            if (prevKey && prevKey !== key) {
                map.delete(prevKey);
            }
            keyByCode.set(codeU, key);
        }
        map.set(key, rec);
    };

    if (cloudHistory["_stay_history"] && typeof cloudHistory["_stay_history"] === 'object') {
        Object.values(cloudHistory["_stay_history"]).forEach(item => {
            if (item && item.room && item.checkIn && item.checkOut) {
                const cIn = parseDateKey(item.checkIn);
                const cOut = parseDateKey(item.checkOut);
                if (cOut > cIn) {
                    const key = `${item.room}_${item.checkIn}_${item.checkOut}`;
                    putUnique(key, {
                        room: item.room,
                        checkIn: cIn,
                        checkOut: cOut,
                        code: item.code || '',
                        phone: item.phone || '',
                        summary: item.summary || ''
                    });
                }
            }
        });
    }
    if (Array.isArray(globalReservations)) {
        globalReservations.forEach(r => {
            if (r && r.room && r.checkIn && r.checkOut) {
                const inKey = formatDateKey(r.checkIn);
                const outKey = formatDateKey(r.checkOut);
                const key = `${r.room}_${inKey}_${outKey}`;
                putUnique(key, r);
            }
        });
    }
    return Array.from(map.values());
}

function sameDay(a, b) { return a.getFullYear()===b.getFullYear() && a.getMonth()===b.getMonth() && a.getDate()===b.getDate(); }
function addDays(date, days) { const d = new Date(date); d.setDate(d.getDate()+days); return d; }
function isSunday(date) { return date.getDay()===0; }
function getDaysBetween(a, b) { return Math.round((b.getTime()-a.getTime())/(1000*60*60*24)); }

function formatDateKey(date) {
    return date.getFullYear() + "-" + (date.getMonth() + 1).toString().padStart(2, '0') + "-" + date.getDate().toString().padStart(2, '0');
}

function getGarbageTasks(date) {
    const dayOfWeek = date.getDay();
    const tasks = [];
    if (dayOfWeek === 1) {
        tasks.push({ pt: "♻️ Colocar lixo reciclável (Impasse)", es: "♻️ Sacar basura reciclable (Impasse)" });
        tasks.push({ pt: "🗑️ Colocar lixo (Impasse)", es: "🗑️ Sacar basura (Impasse)" });
        tasks.push({ pt: "🗑️ Colocar lixo (Achada)", es: "🗑️ Sacar basura (Achada)" });
    } else if (dayOfWeek === 3) {
        tasks.push({ pt: "♻️ Colocar lixo reciclável (Achada)", es: "♻️ Sacar basura reciclable (Achada)" });
    } else if (dayOfWeek === 4) {
        tasks.push({ pt: "🗑️ Colocar lixo (Impasse)", es: "🗑️ Sacar basura (Impasse)" });
    } else if (dayOfWeek === 5) {
        tasks.push({ pt: "🗑️ Colocar lixo (Achada)", es: "🗑️ Sacar basura (Achada)" });
    }
    return tasks;
}

function getCleaningInfo(reservation, allReservations) {
    const checkout = reservation.checkOut;

    const nextR = allReservations
        .filter(r => r.room === reservation.room && r.checkIn >= checkout && r !== reservation)
        .sort((a, b) => a.checkIn - b.checkIn)[0];

    const sameDayTurnaround = nextR && sameDay(checkout, nextR.checkIn);
    let bestDay = checkout;
    let isForcedSunday = false;

    if (sameDayTurnaround) {
        bestDay = checkout;
        if (isSunday(checkout)) isForcedSunday = true;
    } else {
        let candidate = isSunday(checkout) ? addDays(checkout, 1) : checkout;
        let safety = 0;
        while ((isSunday(candidate) || isBlockedDate(candidate)) && safety < 14) {
            candidate = addDays(candidate, 1);
            safety++;
        }
        bestDay = candidate;
    }

    const hasCheckout = sameDay(bestDay, checkout);
    const hasCheckin = nextR ? sameDay(bestDay, nextR.checkIn) : false;

    return {
        date: bestDay,
        sunday: isForcedSunday,
        urgent: nextR ? sameDay(bestDay, nextR.checkIn) : false,
        hasCheckout,
        hasCheckin
    };
}

function syncCleaningPlan(prunableRooms = hkLivePrunableRooms) {
    try {
        let today = new Date();
        today.setHours(0,0,0,0);
        const todayStr = formatDateKey(today);
        let hasChanges = false;
        const canVerifyRoom = (roomName) => (
            prunableRooms instanceof Set
            && prunableRooms.size >= Math.ceil(calendars.length * 0.5)
            && prunableRooms.has(roomName)
        );

        if (!cloudHistory["_plan"] || typeof cloudHistory["_plan"] !== 'object') {
            cloudHistory["_plan"] = {};
            hasChanges = true;
        }
        const plan = cloudHistory["_plan"];

        const activeCleanings = {};
        globalReservations.forEach(res => {
            const info = getCleaningInfo(res, globalReservations);
            const checkinStr = formatDateKey(res.checkIn);
            const checkoutStr = formatDateKey(res.checkOut);
            const cleaningStr = formatDateKey(info.date);
            const key = `${res.room}|${checkoutStr}`;

            activeCleanings[key] = {
                room: res.room,
                checkinKey: checkinStr,
                checkoutKey: checkoutStr,
                cleaningKey: cleaningStr,
                cleaningIso: info.date.toISOString(),
                sunday: info.sunday,
                urgent: info.urgent,
                hasCheckout: info.hasCheckout,
                hasCheckin: info.hasCheckin
            };
        });

        Object.keys(activeCleanings).forEach(key => {
            const active = activeCleanings[key];
            const existing = plan[key];

            if (!existing) {
                plan[key] = active;
                hasChanges = true;
            } else {
                const cleanDate = parseDateKey(existing.cleaningKey);
                if (cleanDate >= today) {
                    if (existing.cleaningKey !== active.cleaningKey ||
                        existing.checkinKey !== active.checkinKey ||
                        existing.cleaningIso !== active.cleaningIso ||
                        existing.sunday !== active.sunday ||
                        existing.urgent !== active.urgent ||
                        existing.hasCheckout !== active.hasCheckout ||
                        existing.hasCheckin !== active.hasCheckin) {
                        plan[key] = active;
                        hasChanges = true;
                    }
                }
            }
        });

        if (!cloudHistory["_reviews"] || typeof cloudHistory["_reviews"] !== 'object') {
            cloudHistory["_reviews"] = {};
            hasChanges = true;
        }
        const reviews = cloudHistory["_reviews"];

        // Limpa revisões obsoletas, passadas ou inválidas
        Object.keys(reviews).forEach(k => {
            const rev = reviews[k];
            if (!rev || !rev.targetDateKey || !rev.room) {
                delete reviews[k];
                hasChanges = true;
                return;
            }
            const targetDate = parseDateKey(rev.targetDateKey);
            const cancelledDate = parseDateKey(rev.cancelledOn || todayStr);
            const checkinDate = rev.checkinKey ? parseDateKey(rev.checkinKey) : null;
            const checkoutDate = rev.originalCheckout ? parseDateKey(rev.originalCheckout) : null;

            // 1. Se a data prevista de rever já passou, remove
            if (targetDate < today) {
                delete reviews[k];
                hasChanges = true;
                return;
            }

            // 2. Se o hóspede nunca chegou a entrar (checkin posterior ao cancelamento) ou já tinha saído (checkout anterior), remove
            if (checkinDate && checkinDate > cancelledDate) {
                delete reviews[k];
                hasChanges = true;
                return;
            }
            if (checkoutDate && checkoutDate < cancelledDate) {
                delete reviews[k];
                hasChanges = true;
                return;
            }

            // 3. Se já houver nova reserva ativa a decorrer para esse quarto, não faz sentido manter aviso
            const hasNewActive = globalReservations.some(r => r.room === rev.room && r.checkOut >= today);
            if (hasNewActive) {
                delete reviews[k];
                hasChanges = true;
                return;
            }
        });

        Object.keys(plan).forEach(key => {
            const existing = plan[key];
            const cleanDate = parseDateKey(existing.cleaningKey);

            if (cleanDate >= today) {
                if (!activeCleanings[key]) {
                    if (!canVerifyRoom(existing.room)) {
                        return;
                    }
                    const checkinDate = existing.checkinKey ? parseDateKey(existing.checkinKey) : null;
                    const checkoutDate = existing.checkoutKey ? parseDateKey(existing.checkoutKey) : null;

                    // CRITÉRIO FUNDAMENTAL: Só gera revisão se a estadia estava ATIVAMENTE a decorrer
                    // e NÃO foi apenas alterada (encurtada/prolongada) para outras datas no mesmo quarto
                    const stillActiveOnRoom = globalReservations.some(r =>
                        r.room === existing.room && (formatDateKey(r.checkIn) === existing.checkinKey || r.checkOut >= today)
                    );
                    const wasActivelyOccurringStay = !stillActiveOnRoom && checkinDate && checkoutDate && (checkinDate <= today) && (checkoutDate >= today);

                    if (wasActivelyOccurringStay) {
                        let reviewDate = addDays(today, 1);
                        if (isSunday(reviewDate)) reviewDate = addDays(reviewDate, 1);
                        const reviewTargetKey = formatDateKey(reviewDate);

                        reviews[key] = {
                            id: key,
                            room: existing.room,
                            checkinKey: existing.checkinKey || "",
                            targetDateKey: reviewTargetKey,
                            targetIso: reviewDate.toISOString(),
                            cancelledOn: todayStr,
                            originalCheckout: existing.checkoutKey
                        };
                    }

                    delete plan[key];
                    hasChanges = true;
                }
            }
        });

        if (!cloudHistory["_snapshots"] || typeof cloudHistory["_snapshots"] !== 'object') {
            cloudHistory["_snapshots"] = {};
            hasChanges = true;
        }
        if (!cloudHistory["_snapshots"][todayStr]) {
            let sp = {};
            const lim = addDays(today, 6);
            globalReservations.forEach(res => {
                const info = getCleaningInfo(res, globalReservations);
                if (info.date >= today && info.date <= lim) {
                    const sdk = formatDateKey(info.date);
                    if (!sp[sdk]) sp[sdk] = { dateIso: info.date.toISOString(), rooms: [] };
                    if (!sp[sdk].rooms.some(r => r.room === res.room)) {
                        sp[sdk].rooms.push({ room: res.room, sunday: info.sunday, urgent: info.urgent });
                    }
                }
            });
            cloudHistory["_snapshots"][todayStr] = sp;
            hasChanges = true;
        }

        if (hasChanges && historyLoadedOk) {
            saveToCloudHistory(cloudHistory);
        }
    } catch(err) {
        console.error("Erro na sincronização:", err);
    }
}

function showSnapshotsPlan() {
    let html=renderNavigation(); html+=`<h1>🕒 Previsões Passadas</h1>`;
    const snapshots=cloudHistory["_snapshots"]||{}; const snapshotKeys=Object.keys(snapshots).sort().reverse();
    if (snapshotKeys.length===0) { html+=`<p>Ainda não há previsões guardadas. A primeira foi gerada agora!</p>`; result.innerHTML=html; return; }
    if (!selectedSnapshotDate) {
        html+=`<p style="color: #555;">Escolhe um dia para ver o plano que estava previsto nesse momento:</p><div style="display: flex; gap: 10px; flex-wrap: wrap; margin-top: 20px;">`;
        snapshotKeys.forEach(key => {
            const d = parseDateKey(key);
            html+=`<button onclick="window.selectSnapshot('${key}')" style="padding: 10px 15px; font-size: 14px; cursor: pointer; border-radius: 6px; border: 1px solid #17a2b8; background-color: #f8f9fa; color: #17a2b8; font-weight: bold; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">📅 ${d.toLocaleDateString("pt-PT",{day:"numeric",month:"long",year:"numeric"})}</button>`;
        });
        html+=`</div>`;
    } else {
        const d = parseDateKey(selectedSnapshotDate);
        const label = d.toLocaleDateString("pt-PT",{day:"numeric",month:"long",year:"numeric"});
        html+=`<div style="margin-bottom: 20px;"><button onclick="window.selectSnapshot(null)" style="padding: 8px 14px; font-size: 14px; cursor: pointer; border-radius: 6px; border: 1px solid #6c757d; background-color: #6c757d; color: white; font-weight: bold;">🔙 Voltar</button></div>`;
        html+=`<h2 style="color: #007bff; border-bottom: 2px solid #eee; padding-bottom: 8px;">Plano do dia: <span style="color: #333;">${label}</span></h2>`;
        const plan=snapshots[selectedSnapshotDate]; const planKeys=Object.keys(plan).sort();
        if (planKeys.length===0) html+=`<p>Sem limpezas planeadas.</p>`;
        planKeys.forEach(key => {
            const day=plan[key]; const dDay=parseDateKey(key);
            let title=dDay.toLocaleDateString("pt-PT",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
            if (day.rooms.some(r=>r.sunday)) title="🔴 "+title;
            let rh=""; day.rooms.sort((a,b)=>a.room.localeCompare(b.room)).forEach(c => { rh+=`${c.urgent?"⚠️":"🧹"} ${c.room}${c.urgent?" <b>(entrada no mesmo dia)</b>":""}<br>`; });
            html+=`<div style="margin-top: 15px; margin-bottom: 15px;"><h3 style="margin: 0 0 8px 0; color: #333; font-size: 18px;">${title}</h3><div style="font-size: 15px;">${rh}</div></div><hr style="border: 0; border-top: 1px solid #eee;">`;
        });
    }
    result.innerHTML=html;
}

function buildBlockedDatesPanelHTML() {
    const hasBlocked = blockedDates.length > 0;
    const today = new Date(); today.setHours(0,0,0,0);
    const futureDates = blockedDates.filter(dk => parseDateKey(dk) >= today);
    const pastDates = blockedDates.filter(dk => parseDateKey(dk) < today);

    let chipsHtml = '';
    if (futureDates.length > 0) {
        chipsHtml += `<div style="margin-bottom: 8px; font-size: 12px; font-weight: 700; opacity: 0.6; text-transform: uppercase; letter-spacing: 1px;">Próximas</div>`;
        chipsHtml += futureDates.map(dk => {
            const d = parseDateKey(dk);
            const label = d.toLocaleDateString("pt-PT", { weekday: "short", day: "numeric", month: "short" });
            return `<div style="display: inline-flex; align-items: center; gap: 6px; background: rgba(220,53,69,0.1); border: 1px solid rgba(220,53,69,0.3); border-radius: 20px; padding: 5px 12px; font-size: 14px; font-weight: 600;">
                <span>📅 ${label}</span>
                <button onclick="window.removeBlockedDate('${dk}')" title="Remover" style="background: none; border: none; cursor: pointer; font-size: 16px; line-height: 1; padding: 0; color: #dc3545; font-weight: bold;">×</button>
            </div>`;
        }).join('');
    }
    if (pastDates.length > 0) {
        chipsHtml += `<div style="margin-top: 12px; margin-bottom: 8px; font-size: 12px; font-weight: 700; opacity: 0.5; text-transform: uppercase; letter-spacing: 1px;">Passadas (Guardadas para sempre no histórico)</div>`;
        chipsHtml += pastDates.map(dk => {
            const d = parseDateKey(dk);
            const label = d.toLocaleDateString("pt-PT", { weekday: "short", day: "numeric", month: "short" });
            return `<div style="display: inline-flex; align-items: center; gap: 6px; background: rgba(108,117,125,0.08); border: 1px solid rgba(108,117,125,0.25); border-radius: 20px; padding: 5px 12px; font-size: 13px; opacity: 0.75;">
                <span>📅 ${label}</span>
                <button onclick="window.removeBlockedDate('${dk}')" title="Remover do histórico" style="background: none; border: none; cursor: pointer; font-size: 16px; line-height: 1; padding: 0; color: #6c757d; font-weight: bold;">×</button>
            </div>`;
        }).join('');
    }
    if (!hasBlocked) {
        chipsHtml = `<div style="font-size: 14px; opacity: 0.5; font-style: italic;">Nenhum dia bloqueado ainda.</div>`;
    }

    return `
        <div style="border: 1px solid #ddd; border-radius: 12px; padding: 18px; margin-bottom: 20px; background-color: #f8f9fa; border-left: 4px solid #dc3545;">
            <div style="font-size: 15px; font-weight: 700; margin-bottom: 14px; color: #dc3545;">
                🚫 Dias sem Limpezas
                <span style="font-size: 12px; font-weight: 400; color: #666; margin-left: 8px;">(exceto turnarounds obrigatórios)</span>
            </div>
            <div style="display: flex; gap: 8px; align-items: center; margin-bottom: 14px; flex-wrap: wrap;">
                <input type="date" id="al-blocked-date-input"
                    style="padding: 8px 12px; border: 1px solid #ccc; border-radius: 8px; font-size: 14px; cursor: pointer;"
                    onkeydown="if(event.key==='Enter') window.addBlockedDate()">
                <button onclick="window.addBlockedDate()"
                    style="padding: 8px 16px; font-size: 14px; cursor: pointer; border-radius: 8px; border: none; background-color: #dc3545; color: white; font-weight: bold;">
                    ➕ Adicionar
                </button>
            </div>
            <div style="display: flex; flex-wrap: wrap; gap: 8px;">${chipsHtml}</div>
        </div>
    `;
}

function buildCustomCleaningsPanelHTML() {
    const today = new Date(); today.setHours(0,0,0,0);
    const todayStr = formatDateKey(today);

    // Lista de limpezas adicionadas
    const futureCleanings = customCleanings.filter(c => parseDateKey(c.dateKey) >= today);
    const pastCleanings = customCleanings.filter(c => parseDateKey(c.dateKey) < today);

    let addedChipsHtml = '';
    if (futureCleanings.length > 0) {
        addedChipsHtml += `<div style="margin-bottom: 8px; font-size: 12px; font-weight: 700; opacity: 0.6; text-transform: uppercase; letter-spacing: 1px;">Próximas Específicas</div>`;
        addedChipsHtml += futureCleanings.map(c => {
            const d = parseDateKey(c.dateKey);
            const label = d.toLocaleDateString("pt-PT", { weekday: "short", day: "numeric", month: "short" });
            return `<div style="display: inline-flex; align-items: center; gap: 8px; background: rgba(139,92,246,0.1); border: 1.5px solid rgba(139,92,246,0.35); border-radius: 20px; padding: 6px 14px; font-size: 13px; font-weight: 600; color: #5b21b6;">
                <span>✨ <b>${c.room}</b> • 📅 ${label}${c.note ? ` <i>(${c.note})</i>` : ''}</span>
                <button onclick="window.removeCustomCleaning('${c.id}')" title="Remover" style="background: none; border: none; cursor: pointer; font-size: 16px; line-height: 1; padding: 0; color: #dc3545; font-weight: bold;">×</button>
            </div>`;
        }).join('');
    }
    if (pastCleanings.length > 0) {
        addedChipsHtml += `<div style="margin-top: 12px; margin-bottom: 8px; font-size: 12px; font-weight: 700; opacity: 0.5; text-transform: uppercase; letter-spacing: 1px;">Passadas (Histórico)</div>`;
        addedChipsHtml += pastCleanings.map(c => {
            const d = parseDateKey(c.dateKey);
            const label = d.toLocaleDateString("pt-PT", { weekday: "short", day: "numeric", month: "short" });
            return `<div style="display: inline-flex; align-items: center; gap: 8px; background: rgba(108,117,125,0.08); border: 1px solid rgba(108,117,125,0.25); border-radius: 20px; padding: 5px 12px; font-size: 13px; opacity: 0.75;">
                <span>✨ ${c.room} • 📅 ${label}${c.note ? ` <i>(${c.note})</i>` : ''}</span>
                <button onclick="window.removeCustomCleaning('${c.id}')" title="Remover do histórico" style="background: none; border: none; cursor: pointer; font-size: 16px; line-height: 1; padding: 0; color: #6c757d; font-weight: bold;">×</button>
            </div>`;
        }).join('');
    }
    if (customCleanings.length === 0) {
        addedChipsHtml = `<div style="font-size: 13px; opacity: 0.6; font-style: italic;">Nenhuma limpeza específica adicionada.</div>`;
    }

    // Lista de limpezas suprimidas/removidas
    const futureSuppressed = suppressedCleanings.filter(s => parseDateKey(s.dateKey) >= today);
    const pastSuppressed = suppressedCleanings.filter(s => parseDateKey(s.dateKey) < today);

    let suppressedChipsHtml = '';
    if (futureSuppressed.length > 0) {
        suppressedChipsHtml += `<div style="margin-bottom: 8px; font-size: 12px; font-weight: 700; opacity: 0.6; text-transform: uppercase; letter-spacing: 1px;">Próximas Removidas</div>`;
        suppressedChipsHtml += futureSuppressed.map(s => {
            const d = parseDateKey(s.dateKey);
            const label = d.toLocaleDateString("pt-PT", { weekday: "short", day: "numeric", month: "short" });
            return `<div style="display: inline-flex; align-items: center; gap: 8px; background: rgba(220,53,69,0.08); border: 1.5px solid rgba(220,53,69,0.3); border-radius: 20px; padding: 6px 14px; font-size: 13px; font-weight: 600; color: #dc3545;">
                <span>🚫 <b>${s.room}</b> • 📅 ${label}${s.reason ? ` <i>(${s.reason})</i>` : ''}</span>
                <button onclick="window.removeSuppressedCleaning('${s.id}')" title="Restaurar / Não ignorar limpeza" style="background: none; border: none; cursor: pointer; font-size: 14px; line-height: 1; padding: 0 4px; color: #10b981; font-weight: bold;">↩️ Restaurar</button>
            </div>`;
        }).join('');
    }
    if (pastSuppressed.length > 0) {
        suppressedChipsHtml += `<div style="margin-top: 12px; margin-bottom: 8px; font-size: 12px; font-weight: 700; opacity: 0.5; text-transform: uppercase; letter-spacing: 1px;">Passadas (Histórico)</div>`;
        suppressedChipsHtml += pastSuppressed.map(s => {
            const d = parseDateKey(s.dateKey);
            const label = d.toLocaleDateString("pt-PT", { weekday: "short", day: "numeric", month: "short" });
            return `<div style="display: inline-flex; align-items: center; gap: 8px; background: rgba(108,117,125,0.08); border: 1px solid rgba(108,117,125,0.25); border-radius: 20px; padding: 5px 12px; font-size: 13px; opacity: 0.75;">
                <span>🚫 ${s.room} • 📅 ${label}${s.reason ? ` <i>(${s.reason})</i>` : ''}</span>
                <button onclick="window.removeSuppressedCleaning('${s.id}')" title="Remover do histórico" style="background: none; border: none; cursor: pointer; font-size: 14px; line-height: 1; padding: 0 4px; color: #6c757d; font-weight: bold;">×</button>
            </div>`;
        }).join('');
    }
    if (suppressedCleanings.length === 0) {
        suppressedChipsHtml = `<div style="font-size: 13px; opacity: 0.6; font-style: italic;">Nenhuma limpeza removida/ignorada.</div>`;
    }

    // Grupos de casas e quartos
    const houseTabs = [
        { key: "vizinho", label: "🏡 Vizinho (3)" },
        { key: "achada",  label: "🏘️ Achada (6)" },
        { key: "impasse", label: "🏠 Impasse (5)" }
    ];

    const currentHouseRooms = getHouseRooms(customSelectedHouse);
    if (!currentHouseRooms.includes(customSelectedRoom) && currentHouseRooms.length > 0) {
        customSelectedRoom = currentHouseRooms[0];
    }

    const houseButtonsHtml = houseTabs.map(h => {
        const isActive = customSelectedHouse === h.key;
        const style = isActive
            ? 'background: #7c3aed; color: white; border: 2px solid #7c3aed; box-shadow: 0 2px 8px rgba(124,58,237,0.35); font-weight: 800;'
            : 'background: white; color: #6b21a8; border: 2px solid rgba(124,58,237,0.25); font-weight: 600;';
        return `<button onclick="window.setCustomSelectedHouse('${h.key}')" style="flex: 1; padding: 8px 12px; font-size: 13px; cursor: pointer; border-radius: 10px; transition: all 0.15s ease; ${style}">
            ${h.label}
        </button>`;
    }).join('');

    const roomChipsHtml = currentHouseRooms.map(r => {
        const isSelected = customSelectedRoom === r;
        const style = isSelected
            ? 'background: #8b5cf6; color: white; border: 2px solid #7c3aed; font-weight: 800; box-shadow: 0 2px 8px rgba(139,92,246,0.3);'
            : 'background: rgba(255,255,255,0.9); color: #374151; border: 1.5px solid #d1d5db; font-weight: 600;';
        return `<button onclick="window.setCustomSelectedRoom('${r}')" style="padding: 7px 14px; font-size: 13px; cursor: pointer; border-radius: 8px; transition: all 0.15s ease; ${style}">
            ${isSelected ? '✓ ' : ''}${r}
        </button>`;
    }).join('');

    const isAddMode = customCleaningsMode === "add";

    return `
        <div style="border: 1px solid #ddd; border-radius: 16px; padding: 20px; margin-bottom: 22px; background-color: #f8f9fa; border-left: 5px solid #8b5cf6; box-shadow: 0 4px 14px rgba(139,92,246,0.08);">
            <!-- Abas de Modo: Adicionar vs Remover -->
            <div style="display: flex; gap: 8px; margin-bottom: 18px; border-bottom: 1px solid #e5e7eb; padding-bottom: 12px; flex-wrap: wrap;">
                <button onclick="window.setCustomCleaningsMode('add')" style="padding: 8px 16px; font-size: 13px; cursor: pointer; border-radius: 10px; font-weight: 800; transition: all 0.2s ease; ${isAddMode ? 'background: linear-gradient(135deg, #8b5cf6, #7c3aed); color: white; border: none; box-shadow: 0 2px 8px rgba(139,92,246,0.3);' : 'background: white; color: #6b7280; border: 1px solid #d1d5db;'}">
                    ➕ Adicionar Limpeza Específica
                </button>
                <button onclick="window.setCustomCleaningsMode('remove')" style="padding: 8px 16px; font-size: 13px; cursor: pointer; border-radius: 10px; font-weight: 800; transition: all 0.2s ease; ${!isAddMode ? 'background: linear-gradient(135deg, #ef4444, #dc2626); color: white; border: none; box-shadow: 0 2px 8px rgba(239,68,68,0.3);' : 'background: white; color: #6b7280; border: 1px solid #d1d5db;'}">
                    🚫 Remover / Ignorar Limpeza do Dia
                </button>
            </div>

            <!-- Título Explicativo -->
            <div style="font-size: 14px; font-weight: 700; margin-bottom: 14px; color: ${isAddMode ? '#7c3aed' : '#dc2626'};">
                ${isAddMode ? '✨ Adicionar limpeza avulsa (não afeta as restantes reservas)' : '🚫 Remover/Ignorar limpeza calculada pelo programa para um dia específico'}
            </div>

            <!-- 1. Seletor de Casa (Agrupado) -->
            <div style="margin-bottom: 10px;">
                <div style="font-size: 11px; font-weight: 800; text-transform: uppercase; color: #6b7280; margin-bottom: 6px; letter-spacing: 0.5px;">1. Escolhe a Casa:</div>
                <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                    ${houseButtonsHtml}
                </div>
            </div>

            <!-- 2. Seletor de Quarto da Casa Selecionada -->
            <div style="margin-bottom: 16px;">
                <div style="font-size: 11px; font-weight: 800; text-transform: uppercase; color: #6b7280; margin-bottom: 6px; letter-spacing: 0.5px;">2. Escolhe o Quarto:</div>
                <div style="display: flex; gap: 6px; flex-wrap: wrap;">
                    ${roomChipsHtml}
                </div>
            </div>

            <!-- 3. Data, Nota e Botão de Ação -->
            <div style="margin-bottom: 16px;">
                <div style="font-size: 11px; font-weight: 800; text-transform: uppercase; color: #6b7280; margin-bottom: 6px; letter-spacing: 0.5px;">3. Data e Detalhes:</div>
                <div style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
                    <input type="date" id="al-custom-date-input" value="${todayStr}"
                        style="padding: 8px 12px; border: 1.5px solid #d1d5db; border-radius: 8px; font-size: 14px; cursor: pointer; background: white; font-weight: 600;"
                        onkeydown="if(event.key==='Enter') ${isAddMode ? 'window.addCustomCleaning()' : 'window.addSuppressedCleaning()'}">
                    
                    <input type="text" id="al-custom-note-input" placeholder="${isAddMode ? 'Nota opcional (ex: a fundo, troca lençóis)...' : 'Motivo opcional (ex: pedido hóspede)...'}"
                        style="padding: 8px 12px; border: 1.5px solid #d1d5db; border-radius: 8px; font-size: 14px; flex: 1; min-width: 190px; background: white;"
                        onkeydown="if(event.key==='Enter') ${isAddMode ? 'window.addCustomCleaning()' : 'window.addSuppressedCleaning()'}">

                    ${isAddMode ? `
                        <button onclick="window.addCustomCleaning()"
                            style="padding: 9px 18px; font-size: 14px; cursor: pointer; border-radius: 8px; border: none; background: linear-gradient(135deg, #8b5cf6, #7c3aed); color: white; font-weight: 800; box-shadow: 0 3px 8px rgba(139,92,246,0.35);">
                            ➕ Adicionar Limpeza
                        </button>
                    ` : `
                        <button onclick="window.addSuppressedCleaning()"
                            style="padding: 9px 18px; font-size: 14px; cursor: pointer; border-radius: 8px; border: none; background: linear-gradient(135deg, #ef4444, #dc2626); color: white; font-weight: 800; box-shadow: 0 3px 8px rgba(239,68,68,0.35);">
                            🚫 Remover Deste Dia
                        </button>
                    `}
                </div>
            </div>

            <!-- Listagens Atuais -->
            <div style="border-top: 1px solid #e5e7eb; padding-top: 16px; display: flex; flex-direction: column; gap: 14px;">
                <div>
                    <div style="font-size: 13px; font-weight: 800; color: #5b21b6; margin-bottom: 8px; display: flex; align-items: center; gap: 6px;">
                        <span>✨ Limpezas Específicas Criadas:</span>
                    </div>
                    <div style="display: flex; flex-wrap: wrap; gap: 8px;">${addedChipsHtml}</div>
                </div>

                <div>
                    <div style="font-size: 13px; font-weight: 800; color: #dc3545; margin-bottom: 8px; display: flex; align-items: center; gap: 6px;">
                        <span>🚫 Limpezas Removidas / Ignoradas:</span>
                    </div>
                    <div style="display: flex; flex-wrap: wrap; gap: 8px;">${suppressedChipsHtml}</div>
                </div>
            </div>
        </div>
    `;
}

function buildDayNotesPanelHTML() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayStr = formatDateKey(today);

    const futureNotes = dayNotes.filter(n => n && n.dateKey && parseDateKey(n.dateKey) >= today);
    const pastNotes = dayNotes.filter(n => n && n.dateKey && parseDateKey(n.dateKey) < today);

    let notesChipsHtml = '';
    if (futureNotes.length > 0) {
        notesChipsHtml += `<div style="margin-bottom: 8px; font-size: 12px; font-weight: 700; opacity: 0.6; text-transform: uppercase; letter-spacing: 1px;">Próximas Notas</div>`;
        notesChipsHtml += `<div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px;">` + futureNotes.map(n => {
            const d = parseDateKey(n.dateKey);
            const label = d.toLocaleDateString("pt-PT", { weekday: "short", day: "numeric", month: "short" });
            return `<div style="display: inline-flex; align-items: center; gap: 8px; background: rgba(245,158,11,0.12); border: 1.5px solid rgba(245,158,11,0.4); border-radius: 20px; padding: 6px 14px; font-size: 13px; font-weight: 600; color: #b45309;">
                <span>📝 <b>${label}</b> • ${hkEscapeHtml(n.text)}</span>
                <button onclick="window.removeDayNote('${n.id}')" title="Apagar nota" style="background: none; border: none; cursor: pointer; font-size: 16px; line-height: 1; padding: 0; color: #b45309; font-weight: bold;">×</button>
            </div>`;
        }).join('') + `</div>`;
    }
    if (pastNotes.length > 0) {
        notesChipsHtml += `<div style="margin-top: 8px; margin-bottom: 8px; font-size: 12px; font-weight: 700; opacity: 0.5; text-transform: uppercase; letter-spacing: 1px;">Passadas (Histórico)</div>`;
        notesChipsHtml += `<div style="display: flex; flex-wrap: wrap; gap: 8px;">` + pastNotes.map(n => {
            const d = parseDateKey(n.dateKey);
            const label = d.toLocaleDateString("pt-PT", { weekday: "short", day: "numeric", month: "short" });
            return `<div style="display: inline-flex; align-items: center; gap: 8px; background: rgba(108,117,125,0.08); border: 1px solid rgba(108,117,125,0.25); border-radius: 20px; padding: 5px 12px; font-size: 13px; opacity: 0.75;">
                <span>📝 ${label} • ${hkEscapeHtml(n.text)}</span>
                <button onclick="window.removeDayNote('${n.id}')" title="Remover do histórico" style="background: none; border: none; cursor: pointer; font-size: 16px; line-height: 1; padding: 0; color: #6c757d; font-weight: bold;">×</button>
            </div>`;
        }).join('') + `</div>`;
    }
    if (dayNotes.length === 0) {
        notesChipsHtml = `<div style="font-size: 13px; opacity: 0.6; font-style: italic;">Nenhuma nota registada.</div>`;
    }

    return `
        <div style="border: 1px solid #ddd; border-radius: 16px; padding: 20px; margin-bottom: 22px; background-color: #f8f9fa; border-left: 5px solid #f59e0b; box-shadow: 0 4px 14px rgba(245,158,11,0.08);">
            <div style="font-size: 14px; font-weight: 700; margin-bottom: 14px; color: #b45309;">
                📝 Escrever nota para um dia específico (visível aqui e na vista da trabalhadora)
            </div>
            <div style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap; margin-bottom: 16px;">
                <input type="date" id="al-day-note-date" value="${todayStr}"
                    style="padding: 8px 12px; border: 1.5px solid #d1d5db; border-radius: 8px; font-size: 14px; cursor: pointer; background: white; font-weight: 600;"
                    onkeydown="if(event.key==='Enter') window.addDayNote()">
                <input type="text" id="al-day-note-text" placeholder="Escreve a nota (ex: Deixar toalhas extra na Achada 2)..."
                    style="padding: 8px 12px; border: 1.5px solid #d1d5db; border-radius: 8px; font-size: 14px; flex: 1; min-width: 210px; background: white;"
                    onkeydown="if(event.key==='Enter') window.addDayNote()">
                <button onclick="window.addDayNote()"
                    style="padding: 9px 18px; font-size: 14px; cursor: pointer; border-radius: 8px; border: none; background: linear-gradient(135deg, #f59e0b, #d97706); color: white; font-weight: 800; box-shadow: 0 3px 8px rgba(245,158,11,0.35);">
                    ➕ Guardar Nota
                </button>
            </div>
            <div style="border-top: 1px solid #e5e7eb; padding-top: 14px;">
                <div style="font-size: 13px; font-weight: 800; color: #92400e; margin-bottom: 8px;">📝 Notas Guardadas:</div>
                ${notesChipsHtml}
            </div>
        </div>
    `;
}

function buildNext10DaysScheduleTextPT(grouped, today) {
    const lines = ["📅 Próximos dias de trabalho:", ""];
    const workDays = [];

    for (let i = 0; i < 10; i++) {
        const d = addDays(today, i);
        const dk = formatDateKey(d);
        const dayData = grouped[dk];
        const hasRooms = dayData && dayData.rooms && dayData.rooms.length > 0;
        const hasReviews = dayData && dayData.reviews && dayData.reviews.length > 0;
        const hasCustom = dayData && dayData.customCleanings && dayData.customCleanings.length > 0;

        if (hasRooms || hasReviews || hasCustom) {
            const weekday = d.toLocaleDateString("pt-PT", { weekday: "long" });
            const capitalized = weekday.charAt(0).toUpperCase() + weekday.slice(1);
            workDays.push(`• ${capitalized}, dia ${d.getDate()}`);
        }
    }

    if (workDays.length === 0) {
        lines.push("Sem dias de trabalho nos próximos 10 dias.");
    } else {
        lines.push(...workDays);
    }

    return lines.join("\n");
}

function buildNext10DaysScheduleTextES(grouped, today) {
    const lines = ["📅 Próximos días de trabajo:", ""];
    const workDays = [];

    for (let i = 0; i < 10; i++) {
        const d = addDays(today, i);
        const dk = formatDateKey(d);
        const dayData = grouped[dk];
        const hasRooms = dayData && dayData.rooms && dayData.rooms.length > 0;
        const hasReviews = dayData && dayData.reviews && dayData.reviews.length > 0;
        const hasCustom = dayData && dayData.customCleanings && dayData.customCleanings.length > 0;

        if (hasRooms || hasReviews || hasCustom) {
            const weekday = d.toLocaleDateString("es-ES", { weekday: "long" });
            const capitalized = weekday.charAt(0).toUpperCase() + weekday.slice(1);
            workDays.push(`• ${capitalized}, día ${d.getDate()}`);
        }
    }

    if (workDays.length === 0) {
        lines.push("Sin días de trabajo en los próximos 10 días.");
    } else {
        lines.push(...workDays);
    }

    return lines.join("\n");
}

function buildNext10DaysPanelHTML(grouped, today) {
    const textPT = buildNext10DaysScheduleTextPT(grouped, today);
    const textES = buildNext10DaysScheduleTextES(grouped, today);

    let workDaysCount = 0;
    const pills = [];

    for (let i = 0; i < 10; i++) {
        const d = addDays(today, i);
        const dk = formatDateKey(d);
        const dayData = grouped[dk];
        const rooms = (dayData && dayData.rooms) ? dayData.rooms : [];
        const reviews = (dayData && dayData.reviews) ? dayData.reviews : [];
        const customList = (dayData && dayData.customCleanings) ? dayData.customCleanings : [];
        const totalItems = rooms.length + reviews.length + customList.length;
        const hasWork = totalItems > 0;
        if (hasWork) workDaysCount++;

        const isToday = i === 0;
        const isSun = d.getDay() === 0;
        const weekdayShort = d.toLocaleDateString("pt-PT", { weekday: "short" }).replace('.', '').toUpperCase();
        const dayNum = d.getDate();

        let pillBg = 'rgba(255,255,255,0.9)';
        let pillBorder = '1px solid rgba(255,255,255,0.5)';
        let pillColor = '#4b5563';
        let badgeEmoji = '😴';
        let badgeText = 'Folga';
        let badgeBg = 'rgba(0,0,0,0.06)';
        let badgeColor = '#666';

        if (hasWork) {
            if (isSun) {
                pillBg = '#ffffff';
                pillBorder = '2px solid #ef4444';
                pillColor = '#dc2626';
                badgeEmoji = '🔴';
                badgeText = `${totalItems} qto${totalItems > 1 ? 's' : ''}`;
                badgeBg = '#ef4444';
                badgeColor = '#ffffff';
            } else {
                pillBg = '#ffffff';
                pillBorder = '2px solid #10b981';
                pillColor = '#059669';
                badgeEmoji = '🧹';
                badgeText = `${totalItems} qto${totalItems > 1 ? 's' : ''}`;
                badgeBg = '#10b981';
                badgeColor = '#ffffff';
            }
        }

        pills.push(`
            <div style="flex: 1; min-width: 58px; max-width: 82px; text-align: center; padding: 10px 4px; border-radius: 12px; background: ${pillBg}; border: ${pillBorder}; font-size: 11px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; ${isToday ? 'box-shadow: 0 0 0 2px #facc15;' : ''}">
                <div style="font-weight: 800; font-size: 10px; opacity: 0.85; text-transform: uppercase; color: ${pillColor};">${isToday ? 'HOJE' : weekdayShort}</div>
                <div style="font-size: 16px; font-weight: 900; color: ${pillColor};">${dayNum}</div>
                <div style="font-size: 10px; font-weight: 800; padding: 2px 6px; border-radius: 6px; background: ${badgeBg}; color: ${badgeColor}; white-space: nowrap; display: flex; align-items: center; gap: 2px;">
                    <span>${badgeEmoji}</span> <span>${badgeText}</span>
                </div>
            </div>
        `);
    }

    const calendarContent = showNext10DaysCalendar ? `
        <div style="margin-top: 14px; padding-top: 14px; border-top: 1px solid rgba(255,255,255,0.25); display: flex; gap: 8px; overflow-x: auto; padding-bottom: 4px; scrollbar-width: thin;">
            ${pills.join("")}
        </div>
    ` : '';

    const containerStyle = showNext10DaysCalendar
        ? `background: linear-gradient(135deg, #6366f1, #4f46e5); color: #ffffff; border: 2px solid #4338ca; box-shadow: 0 6px 20px rgba(99,102,241,0.35);`
        : `background: #ffffff; color: #4338ca; border: 2px solid #6366f1; box-shadow: 0 2px 8px rgba(99,102,241,0.08);`;

    const titleColor = showNext10DaysCalendar ? '#ffffff' : '#4338ca';

    return `
        <div onclick="window.toggleNext10DaysCalendar(event)"
            style="margin: 14px 0 22px 0; padding: 14px 18px; border-radius: 16px; ${containerStyle} cursor: pointer; transition: all 0.2s ease;"
            title="Clica para abrir ou fechar a visualização dos 10 dias">
            <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px;">
                <div style="font-size: 15px; font-weight: 800; color: ${titleColor}; display: inline-flex; align-items: center; gap: 8px; user-select: none;">
                    📅 Próximos 10 dias de trabalho
                </div>
                <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                    <button onclick="event.stopPropagation(); window.copyFromData(this, '${encodeURIComponent(textPT)}')"
                        style="padding: 8px 15px; font-size: 13px; cursor: pointer; border-radius: 8px; border: 1px solid #28a745; background: #28a745; color: white; font-weight: bold; box-shadow: 0 2px 6px rgba(40,167,69,0.25);">
                        🇵🇹 Copiar PT
                    </button>
                    <button onclick="event.stopPropagation(); window.copyFromData(this, '${encodeURIComponent(textES)}')"
                        style="padding: 8px 15px; font-size: 13px; cursor: pointer; border-radius: 8px; border: 1px solid #17a2b8; background: #17a2b8; color: white; font-weight: bold; box-shadow: 0 2px 6px rgba(23,162,184,0.25);">
                        🇪🇸 Copiar ES
                    </button>
                </div>
            </div>
            ${calendarContent}
        </div>
    `;
}

function showCleaningPlan() {
    const today=new Date(); today.setHours(0,0,0,0); let grouped={};
    const todayStr = formatDateKey(today);
    const plan = cloudHistory["_plan"] || {};
    const planKeys = Object.keys(plan);

    if (showHistoryMode) {
        Object.keys(cloudHistory).forEach(dk => {
            if (dk !== "_snapshots" && dk !== "_plan" && dk !== "_reviews" && dk !== "_laundry" && /^\d{4}-\d{2}-\d{2}$/.test(dk)) {
                const val = cloudHistory[dk];
                const d = parseDateKey(dk);
                if (d < today) {
                    if (!grouped[dk]) grouped[dk] = { date: d, rooms: [] };
                    let roomsList = [];
                    if (Array.isArray(val)) { roomsList = val; }
                    else if (val && Array.isArray(val.rooms)) { roomsList = val.rooms; }
                    roomsList.forEach(r => {
                        const roomName = typeof r === 'string' ? r : (r && r.room ? r.room : null);
                        if (roomName && !grouped[dk].rooms.some(existing => existing.room === roomName)) {
                            grouped[dk].rooms.push({ room: roomName, sunday: !!r.sunday, urgent: !!r.urgent, hasCheckout: r.hasCheckout, hasCheckin: r.hasCheckin });
                        }
                    });
                }
            }
        });

        planKeys.forEach(key => {
            const entry = plan[key];
            if (!entry || !entry.cleaningKey) return;
            const d = parseDateKey(entry.cleaningKey);
            if (d < today) {
                const dk = entry.cleaningKey;
                if (!grouped[dk]) grouped[dk] = { date: d, rooms: [] };
                const existingRoomIdx = grouped[dk].rooms.findIndex(r => r.room === entry.room);
                const roomObj = { room: entry.room, sunday: !!entry.sunday, urgent: !!entry.urgent, hasCheckout: entry.hasCheckout, hasCheckin: entry.hasCheckin };
                if (existingRoomIdx >= 0) { grouped[dk].rooms[existingRoomIdx] = roomObj; }
                else { grouped[dk].rooms.push(roomObj); }
            }
        });
    } else {
        if (planKeys.length > 0) {
            planKeys.forEach(key => {
                const entry = plan[key];
                if (!entry || !entry.cleaningKey) return;
                const d = parseDateKey(entry.cleaningKey);
                if (d >= today) {
                    const dk = entry.cleaningKey;
                    if (!grouped[dk]) grouped[dk] = { date: d, rooms: [] };
                    if (!grouped[dk].rooms.some(r => r.room === entry.room)) {
                        grouped[dk].rooms.push({ room: entry.room, sunday: !!entry.sunday, urgent: !!entry.urgent, hasCheckout: entry.hasCheckout, hasCheckin: entry.hasCheckin });
                    }
                }
            });
        } else {
            globalReservations.forEach(res => {
                const info = getCleaningInfo(res, globalReservations);
                if (info.date >= today) {
                    const dk = formatDateKey(info.date);
                    if (!grouped[dk]) grouped[dk] = { date: info.date, rooms: [] };
                    if (!grouped[dk].rooms.some(r => r.room === res.room)) {
                        grouped[dk].rooms.push({ room: res.room, sunday: info.sunday, urgent: info.urgent, hasCheckout: info.hasCheckout, hasCheckin: info.hasCheckin });
                    }
                }
            });
        }

        const reviews = cloudHistory["_reviews"] || {};
        Object.keys(reviews).forEach(k => {
            const rev = reviews[k];
            if (!rev || !rev.targetDateKey || !rev.room) return;
            const targetDate = parseDateKey(rev.targetDateKey);
            const cancelledDate = parseDateKey(rev.cancelledOn || todayStr);
            const checkinDate = rev.checkinKey ? parseDateKey(rev.checkinKey) : null;
            const checkoutDate = rev.originalCheckout ? parseDateKey(rev.originalCheckout) : null;

            if (targetDate >= today) {
                // Filtro estrito: só considera se o hóspede já tinha entrado no dia do cancelamento
                if (checkinDate && checkinDate > cancelledDate) return;
                if (checkoutDate && checkoutDate < cancelledDate) return;

                const dk = rev.targetDateKey;
                if (!grouped[dk]) grouped[dk] = { date: targetDate, rooms: [], reviews: [], customCleanings: [] };
                if (!grouped[dk].reviews) grouped[dk].reviews = [];
                if (!grouped[dk].reviews.some(r => r.room === rev.room)) {
                    grouped[dk].reviews.push(rev);
                }
            }
        });
    }

    // Integração de Limpezas Específicas / Manuais (não afeta as restantes reservas automáticas)
    customCleanings.forEach(c => {
        if (!c || !c.dateKey || !c.room) return;
        const cDate = parseDateKey(c.dateKey);
        const isPast = cDate < today;
        if ((showHistoryMode && isPast) || (!showHistoryMode && !isPast)) {
            const dk = c.dateKey;
            if (!grouped[dk]) grouped[dk] = { date: cDate, rooms: [], reviews: [], customCleanings: [], notes: [] };
            if (!grouped[dk].customCleanings) grouped[dk].customCleanings = [];
            if (!grouped[dk].customCleanings.some(existing => existing.id === c.id)) {
                grouped[dk].customCleanings.push(c);
            }
        }
    });

    // Integração de Notas Diárias (visíveis para host e trabalhadora)
    dayNotes.forEach(n => {
        if (!n || !n.dateKey || !n.text) return;
        const nDate = parseDateKey(n.dateKey);
        const isPast = nDate < today;
        if ((showHistoryMode && isPast) || (!showHistoryMode && !isPast)) {
            const dk = n.dateKey;
            if (!grouped[dk]) grouped[dk] = { date: nDate, rooms: [], reviews: [], customCleanings: [], notes: [] };
            if (!grouped[dk].notes) grouped[dk].notes = [];
            if (!grouped[dk].notes.some(existing => existing.id === n.id)) {
                grouped[dk].notes.push(n);
            }
        }
    });

    // Filtra limpezas automáticas que tenham sido suprimidas/removidas pelo utilizador para esse dia
    if (!showHistoryMode) {
        Object.keys(grouped).forEach(dk => {
            if (grouped[dk] && Array.isArray(grouped[dk].rooms)) {
                grouped[dk].rooms = grouped[dk].rooms.filter(clean => !isSuppressedCleaning(dk, clean.room));
            }
        });
    }

    let sortedKeys=Object.keys(grouped).sort(); if (showHistoryMode) sortedKeys.reverse();
    let html=renderNavigation();
    if (!showHistoryMode) {
        html += buildFirstPageSystemAlertsHTML();
        html += buildFirstPageAlterationsBannerHTML();
    }

    const futureBlocked = blockedDates.filter(dk => parseDateKey(dk) >= today);
    const blockedBtnLabel = showBlockedDatesPanel
        ? '🚫 Fechar Dias Bloqueados'
        : `🚫 Dias Bloqueados${futureBlocked.length > 0 ? ` (${futureBlocked.length} ativos)` : ''}`;
    const blockedBtnStyle = showBlockedDatesPanel || futureBlocked.length > 0
        ? 'border: 2px solid #dc3545; background-color: #dc3545; color: white; box-shadow: 0 3px 8px rgba(220,53,69,0.3);'
        : 'border: 2px solid #dc3545; background-color: rgba(220,53,69,0.06); color: #dc3545;';

    const futureCustom = customCleanings.filter(c => parseDateKey(c.dateKey) >= today);
    const futureSuppressed = suppressedCleanings.filter(s => parseDateKey(s.dateKey) >= today);
    const totalSpecificActions = futureCustom.length + futureSuppressed.length;
    const customBtnLabel = showCustomCleaningsPanel
        ? '✨ Fechar Limpeza Específica'
        : `✨ Limpeza Específica${totalSpecificActions > 0 ? ` (${totalSpecificActions} ativa${totalSpecificActions > 1 ? 's' : ''})` : ''}`;
    const customBtnStyle = showCustomCleaningsPanel
        ? 'border: 2px solid #8b5cf6; background: linear-gradient(135deg, #8b5cf6, #7c3aed); color: white; box-shadow: 0 4px 12px rgba(139,92,246,0.35);'
        : totalSpecificActions > 0
            ? 'border: 2px solid #8b5cf6; background-color: rgba(139,92,246,0.12); color: #7c3aed; box-shadow: 0 2px 6px rgba(139,92,246,0.15);'
            : 'border: 2px solid #8b5cf6; background-color: rgba(139,92,246,0.06); color: #7c3aed;';

    const futureNotes = dayNotes.filter(n => n && n.dateKey && parseDateKey(n.dateKey) >= today);
    const notesBtnLabel = showDayNotesPanel
        ? '📝 Fechar Notas'
        : `📝 Notas${futureNotes.length > 0 ? ` (${futureNotes.length} ativa${futureNotes.length > 1 ? 's' : ''})` : ''}`;
    const notesBtnStyle = showDayNotesPanel
        ? 'border: 2px solid #f59e0b; background: linear-gradient(135deg, #f59e0b, #d97706); color: white; box-shadow: 0 4px 12px rgba(245,158,11,0.35);'
        : futureNotes.length > 0
            ? 'border: 2px solid #f59e0b; background-color: rgba(245,158,11,0.12); color: #b45309; box-shadow: 0 2px 6px rgba(245,158,11,0.15);'
            : 'border: 2px solid #f59e0b; background-color: rgba(245,158,11,0.06); color: #b45309;';

    html += `<div style="margin-bottom: 10px; display: flex; gap: 10px; flex-wrap: wrap; align-items: center; padding-right: 52px; box-sizing: border-box;">
        <button onclick="window.toggleHistoryView()" style="padding: 10px 16px; font-size: 14px; cursor: pointer; border-radius: 6px; border: 1.5px solid #10b981; background: linear-gradient(135deg, #10b981, #059669); color: white; font-weight: bold; box-shadow: 0 3px 8px rgba(16,185,129,0.25);">
            ${showHistoryMode ? "📅 Ver Próximas Limpezas" : "📜 Ver Dias Anteriores"}
        </button>
        <button onclick="window.toggleBlockedDatesPanel()" style="padding: 10px 16px; font-size: 14px; cursor: pointer; border-radius: 6px; font-weight: bold; ${blockedBtnStyle}">
            ${blockedBtnLabel}
        </button>
        <button onclick="window.toggleCustomCleaningsPanel()" style="padding: 10px 16px; font-size: 14px; cursor: pointer; border-radius: 6px; font-weight: bold; transition: all 0.2s ease; ${customBtnStyle}">
            ${customBtnLabel}
        </button>
    </div>
    <div style="margin-bottom: 18px; display: flex; gap: 10px; flex-wrap: wrap; align-items: center;">
        <button onclick="window.toggleDayNotesPanel()" style="padding: 10px 16px; font-size: 14px; cursor: pointer; border-radius: 6px; font-weight: bold; transition: all 0.2s ease; ${notesBtnStyle}">
            ${notesBtnLabel}
        </button>
    </div>`;

    if (showBlockedDatesPanel) {
        html += buildBlockedDatesPanelHTML();
    } else if (showCustomCleaningsPanel) {
        html += buildCustomCleaningsPanelHTML();
    } else if (showDayNotesPanel) {
        html += buildDayNotesPanelHTML();
    } else if (futureBlocked.length > 0 && !showHistoryMode) {
        const labels = futureBlocked.map(dk => parseDateKey(dk).toLocaleDateString("pt-PT", { day: "numeric", month: "short" })).join(", ");
        html += `<div style="padding: 8px 14px; border-radius: 8px; background: rgba(220,53,69,0.08); border: 1px solid rgba(220,53,69,0.2); font-size: 13px; margin-bottom: 16px; color: #dc3545;">
            🚫 <strong>Dias bloqueados ativos:</strong> ${labels}
        </div>`;
    }

    html += `
        <div style="margin: 18px 0 20px 0; display: flex; align-items: center;">
            <div class="al-section-title-badge">
                ${showHistoryMode ? "📜 Histórico de Limpezas (Cloud)" : "🧹 Plano de Limpezas"}
            </div>
        </div>
    `;

    if (!showHistoryMode) {
        // ── Indicador de Limpeza Ativa (Ajudante em turno) ──
        const timeclock = cloudHistory["_timeclock"] || {};
        const todayStrClock = formatDateKey(today);
        const activeShift = timeclock[todayStrClock];
        if (activeShift && activeShift.status === "in_progress" && activeShift.inTime) {
            html += `<div style="padding: 10px 16px; border-radius: 10px; background: linear-gradient(135deg, rgba(16,185,129,0.12), rgba(6,182,212,0.08)); border: 1.5px solid #10b981; font-size: 13px; margin-bottom: 16px; color: #065f46; display: flex; align-items: center; gap: 10px; box-shadow: 0 3px 10px rgba(16,185,129,0.15);">
                <span style="font-size: 18px; animation: pulse 1.5s infinite;">🟢</span>
                <span><strong>Limpeza ativa:</strong> Ajudante em turno desde as <strong>${activeShift.inTime}</strong></span>
            </div>
            <style>@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.45} }</style>`;
        }
    }

    if (sortedKeys.length===0) html+=`<p>Não há limpezas ${showHistoryMode?'anteriores no histórico':'agendadas'}.</p>`;

    sortedKeys.forEach(key => {
        const day=grouped[key];
        const hasRooms = day.rooms && day.rooms.length > 0;
        const hasReviews = day.reviews && day.reviews.length > 0;
        const hasCustom = day.customCleanings && day.customCleanings.length > 0;
        const hasNotes = day.notes && day.notes.length > 0;
        if (!hasRooms && !hasReviews && !hasCustom && !hasNotes) return;

        let title=day.date.toLocaleDateString("pt-PT",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
        if (day.rooms && day.rooms.some(r=>r.sunday)) title="🔴 "+title;

        const dayIsBlocked = isBlockedDate(day.date);
        const isTodayOrFuture = day.date >= today;
        if (dayIsBlocked && isTodayOrFuture && !showHistoryMode) {
            title = "⚠️ " + title;
        }

        let dPt=title.replace("🔴 ","").replace("⚠️ ",""); dPt=dPt.charAt(0).toUpperCase()+dPt.slice(1); let cPt=[`🧹 Limpezas - ${dPt}:`];
        let dEs=day.date.toLocaleDateString("es-ES",{weekday:"long",day:"numeric",month:"long",year:"numeric"}); dEs=dEs.charAt(0).toUpperCase()+dEs.slice(1); let cEs=[`🧹 Limpiezas - ${dEs}:`];
        let rh="";

        if (dayIsBlocked && isTodayOrFuture && hasRooms && !showHistoryMode) {
            rh += `<div style="margin-bottom: 8px; font-size: 13px; color: #dc3545; font-weight: 600;">⚠️ Dia bloqueado — limpezas abaixo são obrigatórias (turnaround)</div>`;
        }

        if (!showHistoryMode && (hasRooms || hasReviews || hasCustom)) {
            const gTasks = getGarbageTasks(day.date);
            gTasks.forEach(gt => {
                cPt.push(gt.pt); cEs.push(gt.es);
                rh += `<div style="margin-bottom: 4px; font-size: 15px;"><b>${gt.pt}</b></div>`;
            });
        }

        if (hasReviews && !showHistoryMode) {
            day.reviews.forEach(rev => {
                cPt.push(`🔍 Rever limpeza: ${rev.room} (estadia cancelada)`);
                cEs.push(`🔍 Revisar limpieza: ${rev.room} (estancia cancelada)`);
                rh += `<div style="margin-top: 5px; margin-bottom: 5px; font-size: 14px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px; background: rgba(245,158,11,0.08); border-left: 4px solid #f59e0b; padding: 6px 10px; border-radius: 6px;">
                    <div>
                        🔍 <b>Rever limpeza: ${rev.room}</b> <span style="font-size: 12px; color: #666;">(estadia cancelada após entrada)</span>
                    </div>
                    <button onclick="window.dismissReview('${rev.id || rev.room}')" title="Marcar como revisto / remover aviso"
                        style="padding: 3px 8px; font-size: 11px; cursor: pointer; border-radius: 6px; border: 1px solid #10b981; background: #fff; color: #059669; font-weight: bold;">
                        ✓ Rever Feito
                    </button>
                </div>`;
            });
        }

        const settings = getAppSettings();
        if (hasRooms) {
            day.rooms.sort((a,b)=>a.room.localeCompare(b.room)).forEach(clean => {
                let hCo = clean.hasCheckout;
                let hCi = clean.hasCheckin;
                let tPt="",tEs="",tH="";
                if (showHistoryMode) {
                    if (clean.urgent) { tPt=" (entrada no mesmo dia)"; tEs=" (entrada en el mesmo dia)"; tH=" <b>(entrada no mesmo dia)</b>"; }
                } else {
                    if (hCo === undefined || hCi === undefined) {
                        hCo = globalReservations.some(r=>r.room===clean.room&&sameDay(r.checkOut,day.date));
                        hCi = clean.urgent||globalReservations.some(r=>r.room===clean.room&&sameDay(r.checkIn,day.date));
                    }
                    if (hCo && hCi) { tPt=" (sai e entra)"; tEs=" (sale y entra)"; tH=" <b>(sai e entra)</b>"; }
                    else if (hCo) { tPt=" (sai hoje)"; tEs=" (sale hoy)"; tH=" <b>(sai hoje)</b>"; }
                    else if (hCi) { tPt=" (entrada hoje)"; tEs=" (entrada hoy)"; tH=" <b>(entrada hoje)</b>"; }
                }
                const em = (clean.urgent || (hCi && !showHistoryMode)) ? "⚠️" : "🧹";
                const bedConfig = ROOM_BEDS_INFO[clean.room];
                const bedPt = bedConfig ? ` (${bedConfig.pt})` : "";
                const bedEs = bedConfig ? ` (${bedConfig.es})` : "";

                // Ao copiar, inclui SEMPRE a configuração de camas em PT e ES
                cPt.push(`${em} ${clean.room}${bedPt}${tPt}`);
                cEs.push(`${em} ${clean.room}${bedEs}${tEs}`);

                // No ecrã, mostra se a opção nas definições estiver ativada
                const bedHtml = (settings.showBedTypesOnScreen && bedConfig)
                    ? ` <span style="font-size: 13px; opacity: 0.8; font-weight: 600; color: #7c3aed;">(${bedConfig.pt})</span>`
                    : "";

                rh += `${em} ${clean.room}${bedHtml}${tH}<br>`;
            });
        }

        if (hasCustom) {
            day.customCleanings.forEach(c => {
                const bedConfig = ROOM_BEDS_INFO[c.room];
                const bedPt = bedConfig ? ` (${bedConfig.pt})` : "";
                const bedEs = bedConfig ? ` (${bedConfig.es})` : "";
                const notePt = c.note ? ` - ${c.note}` : "";
                const noteEs = c.note ? ` - ${c.note}` : "";

                const hCo = globalReservations.some(r => r.room === c.room && sameDay(r.checkOut, day.date));
                const hCi = globalReservations.some(r => r.room === c.room && sameDay(r.checkIn, day.date));
                let tPt = "", tEs = "", tH = "";
                if (showHistoryMode) {
                    if (hCi) { tPt = " (entrada no mesmo dia)"; tEs = " (entrada en el mesmo dia)"; tH = " <b>(entrada no mesmo dia)</b>"; }
                } else {
                    if (hCo && hCi) { tPt = " (sai e entra)"; tEs = " (sale y entra)"; tH = " <b>(sai e entra)</b>"; }
                    else if (hCo) { tPt = " (sai hoje)"; tEs = " (sale hoy)"; tH = " <b>(sai hoje)</b>"; }
                    else if (hCi) { tPt = " (entrada hoje)"; tEs = " (entrada hoy)"; tH = " <b>(entrada hoje)</b>"; }
                }
                const em = (hCi && !showHistoryMode) ? "⚠️" : "🧹";

                cPt.push(`${em} ${c.room}${bedPt} (Específica${notePt})${tPt}`);
                cEs.push(`${em} ${c.room}${bedEs} (Específica${noteEs})${tEs}`);

                const bedHtml = (settings.showBedTypesOnScreen && bedConfig)
                    ? ` <span style="font-size: 13px; opacity: 0.8; font-weight: 600; color: #7c3aed;">(${bedConfig.pt})</span>`
                    : "";

                rh += `<div style="display: inline-flex; align-items: center; gap: 8px; margin: 3px 0;">
                    <span>${em} <b>${c.room}</b> <span style="background: rgba(139,92,246,0.12); color: #7c3aed; font-size: 11px; font-weight: bold; padding: 2px 7px; border-radius: 6px;">Específica</span>${bedHtml}${tH}${c.note ? ` <i style="color: #666; font-size: 13px;">(${c.note})</i>` : ''}</span>
                    <button onclick="window.removeCustomCleaning('${c.id}')" title="Remover limpeza específica" style="background: none; border: none; cursor: pointer; color: #dc3545; font-weight: bold; font-size: 14px; padding: 0 4px;">×</button>
                </div><br>`;
            });
        }

        if (hasNotes) {
            day.notes.forEach(n => {
                cPt.push(`📝 Nota: ${n.text}`);
                cEs.push(`📝 Nota: ${n.text}`);
                rh += `<div style="margin: 6px 0; padding: 6px 10px; border-radius: 8px; background: rgba(245,158,11,0.12); border-left: 4px solid #f59e0b; display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 14px; color: #92400e;">
                    <span>📝 <b>Nota:</b> ${hkEscapeHtml(n.text)}</span>
                    <button onclick="window.removeDayNote('${n.id}')" title="Apagar nota" style="background: none; border: none; cursor: pointer; color: #dc3545; font-weight: bold; font-size: 14px; padding: 0 4px; flex-shrink: 0;">×</button>
                </div>`;
            });
        }

        if (settings.includeAddresses) {
            cPt.push("");
            cPt.push("Endereço da minha casa: Impasse Romeiras 6 (Impasse 1 e 5: nº 8)");
            cPt.push("Endereço da casa Funchal: Beco da Achada 3");

            cEs.push("");
            cEs.push("Dirección de mi casa: Impasse Romeiras 6 (Impasse 1 y 5: nº 8)");
            cEs.push("Dirección de la casa Funchal: Beco da Achada 3");
        }

        const ePt=encodeURIComponent(cPt.join("\n")), eEs=encodeURIComponent(cEs.join("\n"));
        html+=`<div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; margin-top: 15px;">
            <h2 style="margin: 0;">${title}</h2>
            <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                <button onclick="window.copyFromData(this,'${ePt}')" style="padding: 6px 12px; font-size: 13px; cursor: pointer; border-radius: 6px; border: 1px solid #28a745; background-color: #28a745; color: white; font-weight: bold;">🇵🇹 Copiar PT</button>
                <button onclick="window.copyFromData(this,'${eEs}')" style="padding: 6px 12px; font-size: 13px; cursor: pointer; border-radius: 6px; border: 1px solid #17a2b8; background-color: #17a2b8; color: white; font-weight: bold;">🇪🇸 Copiar ES</button>
            </div></div><div style="margin-top: 8px;">${rh}</div><hr>`;
    });
    result.innerHTML=html;
}

function getHouseRooms(h) {
    if(h==="achada") return ["Achada 1","Achada 2","Achada 3","Achada 4","Achada 5","Achada 6"];
    if(h==="impasse") return ["Impasse 1","Impasse 2","Impasse 3","Impasse 4","Impasse 5"];
    if(h==="vizinho") return ["Vizinho 1","Vizinho 2","Vizinho 3"]; return [];
}

function calculateHouseStats(houseKey) {
    const rooms=getHouseRooms(houseKey); if(!rooms.length) return {};
    const hr=globalReservations.filter(r=>rooms.includes(r.room)); if(!hr.length) return {};
    let minD=new Date(),maxD=new Date();
    hr.forEach(r=>{if(r.checkIn<minD)minD=new Date(r.checkIn);if(r.checkOut>maxD)maxD=new Date(r.checkOut);});
    let cur=new Date(minD.getFullYear(),minD.getMonth(),1), end=new Date(maxD.getFullYear(),maxD.getMonth()+1,0);
    const stats={};
    while(cur<=end){
        const mk=cur.getFullYear()+"-"+String(cur.getMonth()+1).padStart(2,'0');
        const ml=cur.toLocaleDateString("pt-PT",{month:"long",year:"numeric"});
        if(!stats[mk]) stats[mk]={label:ml.charAt(0).toUpperCase()+ml.slice(1),dormidas:0,checkins:0,checkouts:0,diasEsgotados:0,totalCapacity:rooms.length*new Date(cur.getFullYear(),cur.getMonth()+1,0).getDate()};
        let occ=0;
        rooms.forEach(room=>{
            const isO=hr.some(r=>{if(r.room!==room)return false;const cI=new Date(r.checkIn);cI.setHours(0,0,0,0);const cO=new Date(r.checkOut);cO.setHours(0,0,0,0);return cur>=cI&&cur<cO;});
            if(isO){stats[mk].dormidas++;occ++;}
            if(hr.some(r=>r.room===room&&sameDay(r.checkIn,cur)))stats[mk].checkins++;
        });
        if(occ===rooms.length)stats[mk].diasEsgotados++;
        cur=addDays(cur,1);
    }
    return stats;
}

function showOccupancyPlan() {
    const houseRooms = getHouseRooms(selectedHouse), totalRooms = houseRooms.length;
    const houseLabels = { achada: "Achada (6 Quartos)", impasse: "Impasse (5 Quartos)", vizinho: "Vizinho (3 Quartos)" };
    let html = renderNavigation();
    
    html += `<div style="margin-bottom: 25px; display: flex; gap: 6px; flex-wrap: nowrap; justify-content: space-between;">
        <button onclick="window.selectHouse('achada')" style="flex: 1; padding: 10px 2px; font-size: 13px; cursor: pointer; border-radius: 6px; border: 2px solid #17a2b8; background-color: ${selectedHouse==='achada'?'#17a2b8':'#ffffff'}; color: ${selectedHouse==='achada'?'#ffffff':'#17a2b8'}; font-weight: bold; text-align: center; white-space: nowrap;">🏡 Achada</button>
        <button onclick="window.selectHouse('impasse')" style="flex: 1; padding: 10px 2px; font-size: 13px; cursor: pointer; border-radius: 6px; border: 2px solid #17a2b8; background-color: ${selectedHouse==='impasse'?'#17a2b8':'#ffffff'}; color: ${selectedHouse==='impasse'?'#ffffff':'#17a2b8'}; font-weight: bold; text-align: center; white-space: nowrap;">🏡 Impasse</button>
        <button onclick="window.selectHouse('vizinho')" style="flex: 1; padding: 10px 2px; font-size: 13px; cursor: pointer; border-radius: 6px; border: 2px solid #17a2b8; background-color: ${selectedHouse==='vizinho'?'#17a2b8':'#ffffff'}; color: ${selectedHouse==='vizinho'?'#ffffff':'#17a2b8'}; font-weight: bold; text-align: center; white-space: nowrap;">🏡 Vizinho</button>
    </div>
    <h1>📊 Ocupação - ${houseLabels[selectedHouse]}</h1>
    <div style="margin-bottom: 20px; display: flex; gap: 10px; flex-wrap: wrap;">
        <button onclick="window.toggleOccupancyStats()" style="padding: 10px 16px; font-size: 14px; cursor: pointer; border-radius: 6px; border: 1px solid #ffc107; background-color: ${showOccupancyStats?'#e0a800':'#ffc107'}; color: #333; font-weight: bold;">${showOccupancyStats?'🔙 Ocultar Estatísticas':'📈 Ver Estatísticas Mensais'}</button>
        ${showOccupancyStats?`<button onclick="window.togglePastStats()" style="padding: 10px 16px; font-size: 14px; cursor: pointer; border-radius: 6px; border: 1px solid #6c757d; background-color: ${showPastStatsMode?'#5a6268':'#6c757d'}; color: white; font-weight: bold;">${showPastStatsMode?'📅 Ver Meses Atuais e Futuros':'📜 Ver Meses Passados'}</button>`:''}
    </div>`;

    if (showOccupancyStats) {
        const stats=calculateHouseStats(selectedHouse); let statKeys=Object.keys(stats);
        const cmk=new Date().getFullYear()+"-"+String(new Date().getMonth()+1).padStart(2,'0');
        statKeys=showPastStatsMode?statKeys.filter(k=>k<cmk).sort().reverse():statKeys.filter(k=>k>=cmk).sort();
        if(!statKeys.length) html+=`<p>Sem dados de estatísticas.</p><hr>`;
        else {
            html+=`<div style="display: flex; flex-wrap: wrap; gap: 15px; margin-bottom: 25px;">`;
            statKeys.forEach(key => {
                const s=stats[key], taxa=s.totalCapacity>0?Math.round((s.dormidas/s.totalCapacity)*100):0;
                if(currentTheme==="outono") {
                    html+=`<div class="stat-box" style="flex: 1; min-width: 220px;"><div style="color: #fbbf24; font-weight: 700; font-size: 15px; border-bottom: 1px solid rgba(255,255,255,0.06); padding-bottom: 6px;">${s.label}</div><div class="stat-val">${taxa}% <span style="font-size: 13px; font-weight: 500; color: #a3998e;">ocupação</span></div><div class="bar-bg"><div class="bar-fill" style="width: ${taxa}%;"></div></div><div style="margin-top: 12px; font-size: 13px; color: #a3998e; display: flex; flex-direction: column; gap: 4px;"><span>🌙 Dormidas: <strong style="color: #fff;">${s.dormidas}</strong> / ${s.totalCapacity}</span><span>🧳 Check-ins: <strong style="color: #fff;">${s.checkins}</strong></span><span>🔥 Dias 100% cheios: <strong style="color: #34d399;">${s.diasEsgotados}</strong></span></div></div>`;
                } else {
                    html+=`<div style="border: 1px solid #ddd; border-radius: 8px; padding: 15px; flex: 1; min-width: 220px; background-color: #f8f9fa; box-shadow: 0 2px 4px rgba(0,0,0,0.05);"><h3 style="margin-top: 0; color: #007bff; text-transform: capitalize; border-bottom: 1px solid #ccc; padding-bottom: 8px;">${s.label}</h3><p style="margin: 8px 0; font-size: 15px;"><strong>🛏️ Ocupação:</strong> ${taxa}%</p><p style="margin: 8px 0; font-size: 15px;"><strong>🌙 Dormidas:</strong> ${s.dormidas} <span style="font-size: 12px; color: #666;">(de ${s.totalCapacity})</span></p><p style="margin: 8px 0; font-size: 15px;"><strong>🧳 Check-ins:</strong> ${s.checkins}</p><p style="margin: 8px 0; font-size: 15px;"><strong>🔥 Dias 100% cheios:</strong> ${s.diasEsgotados}</p></div>`;
                }
            });
            html+=`</div>`;
        }
    }
    html+=`<hr>`;
    const today=new Date(); today.setHours(0,0,0,0);
    let maxDate=addDays(today,60);
    globalReservations.forEach(r=>{if(houseRooms.includes(r.room)){const o=new Date(r.checkOut);o.setHours(0,0,0,0);if(o>maxDate)maxDate=o;}});
    const totalDays=getDaysBetween(today,maxDate)+1;
    for(let i=0;i<totalDays;i++){
        const cd=addDays(today,i); let rd=[];
        houseRooms.forEach(rn=>{
            const hCo=globalReservations.some(r=>r.room===rn&&sameDay(r.checkOut,cd));
            const hCi=globalReservations.some(r=>r.room===rn&&sameDay(r.checkIn,cd));
            const isO=globalReservations.some(r=>{if(r.room!==rn)return false;const cI=new Date(r.checkIn);cI.setHours(0,0,0,0);const cO=new Date(r.checkOut);cO.setHours(0,0,0,0);return cd>=cI&&cd<cO;});
            if(isO||hCo||hCi){let t="";if(hCo&&hCi)t=" <b>(sai e entra)</b>";else if(hCo)t=" <b>(sai)</b>";else if(hCi)t=" <b>(entra)</b>";rd.push(`${rn}${t}`);}
        });
        const cnt=rd.length;
        html+=`<h2>${cd.toLocaleDateString("pt-PT",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}</h2>`;
        if(cnt===0) html+=`<div style="font-size: 18px; font-weight: bold; color: #28a745; margin-bottom: 5px;">0 🟢</div>`;
        else { html+=`<div style="font-size: 18px; font-weight: bold; color: #dc3545; margin-bottom: 5px;">${cnt} / ${totalRooms} 🔴</div>`; html+=`<div style="font-size: 14px; color: #333;">Ocupados: ${rd.join(", ")}</div>`; }
        html+="<hr>";
    }
    result.innerHTML=html;
}

// ══════════════════════════════════════════════════
// MÓDULO DE GESTÃO DE STOCK DE ROUPA NA LAVANDARIA
// ══════════════════════════════════════════════════

function getLaundryData() {
    if (!cloudHistory["_laundry"] || typeof cloudHistory["_laundry"] !== 'object') {
        try {
            const local = JSON.parse(localStorage.getItem("al_laundry_data") || "null");
            if (local && typeof local === 'object') {
                cloudHistory["_laundry"] = local;
            } else {
                cloudHistory["_laundry"] = { dropOffs: [], pickUps: [] };
            }
        } catch(e) {
            cloudHistory["_laundry"] = { dropOffs: [], pickUps: [] };
        }
    }
    if (!Array.isArray(cloudHistory["_laundry"].dropOffs)) cloudHistory["_laundry"].dropOffs = [];
    if (!Array.isArray(cloudHistory["_laundry"].pickUps)) cloudHistory["_laundry"].pickUps = [];
    return cloudHistory["_laundry"];
}

function saveLaundryData() {
    try {
        localStorage.setItem("al_laundry_data", JSON.stringify(cloudHistory["_laundry"]));
    } catch(e) {}
    if (historyLoadedOk) {
        saveToCloudHistory(cloudHistory);
    }
}

// Reúne todas as limpezas de forma cronológica única (ignora Impasse Villa)
function getAllCleaningsList() {
    const list = [];
    const seen = new Set();

    // 1. A partir do plano persistido na cloud
    const plan = cloudHistory["_plan"] || {};
    Object.keys(plan).forEach(k => {
        const entry = plan[k];
        if (entry && entry.cleaningKey && entry.room && entry.room !== "Impasse Villa") {
            const uid = `${entry.cleaningKey}|${entry.room}`;
            if (!seen.has(uid)) {
                seen.add(uid);
                list.push({ dateKey: entry.cleaningKey, room: entry.room });
            }
        }
    });

    // 2. A partir do histórico legado por datas (YYYY-MM-DD)
    Object.keys(cloudHistory).forEach(dk => {
        if (dk !== "_snapshots" && dk !== "_plan" && dk !== "_reviews" && dk !== "_laundry" && dk !== "_blockedDates" && dk !== "_settings" && dk !== "_devices" && dk !== "_access_logs" && /^\d{4}-\d{2}-\d{2}$/.test(dk)) {
            const val = cloudHistory[dk];
            let roomsList = [];
            if (Array.isArray(val)) roomsList = val;
            else if (val && Array.isArray(val.rooms)) roomsList = val.rooms;
            roomsList.forEach(r => {
                const roomName = typeof r === 'string' ? r : (r && r.room ? r.room : null);
                if (roomName && roomName !== "Impasse Villa") {
                    const uid = `${dk}|${roomName}`;
                    if (!seen.has(uid)) {
                        seen.add(uid);
                        list.push({ dateKey: dk, room: roomName });
                    }
                }
            });
        }
    });

    // 3. Fallback a partir das reservas se o plano ainda não tiver limpezas
    if (list.length === 0) {
        globalReservations.forEach(res => {
            if (res.room === "Impasse Villa") return;
            const info = getCleaningInfo(res, globalReservations);
            const dk = formatDateKey(info.date);
            const uid = `${dk}|${res.room}`;
            if (!seen.has(uid)) {
                seen.add(uid);
                list.push({ dateKey: dk, room: res.room });
            }
        });
    }

    list.sort((a, b) => a.dateKey.localeCompare(b.dateKey));
    return list;
}

// Calcula as peças de roupa para uma lista de limpezas
function calculateLinenItems(cleanings) {
    const counts = {
        edredonCasal: 0,
        edredonSolteiro: 0,
        lencolCasal: 0,
        lencolSolteiro: 0,
        capaAlmofada: 0,
        toalhaGrande: 0,
        toalhaPequena: 0
    };
    cleanings.forEach(c => {
        if (c.room === "Impasse Villa") return;
        const r = ROOM_LINEN[c.room] || { edredonCasal: 1, edredonSolteiro: 0, lencolCasal: 1, lencolSolteiro: 0, capaAlmofada: 2, toalhaGrande: 2, toalhaPequena: 2 };
        counts.edredonCasal += r.edredonCasal || 0;
        counts.edredonSolteiro += r.edredonSolteiro || 0;
        counts.lencolCasal += r.lencolCasal || 0;
        counts.lencolSolteiro += r.lencolSolteiro || 0;
        counts.capaAlmofada += r.capaAlmofada || 0;
        counts.toalhaGrande += r.toalhaGrande || 0;
        counts.toalhaPequena += r.toalhaPequena || 0;
    });
    const totalPieces = Object.values(counts).reduce((a, b) => a + b, 0);
    return { counts, totalPieces };
}

// Determina os lotes levados à lavandaria e a roupa acumulada pendente
function getLaundryBatchesAndPending(previewDateKey = null) {
    const lData = getLaundryData();
    const dropOffs = [...lData.dropOffs].sort((a, b) => a.dateKey.localeCompare(b.dateKey));
    const allCleanings = getAllCleaningsList();

    const batches = [];
    let lastDateKey = null;

    dropOffs.forEach((drop, idx) => {
        const batchCleanings = allCleanings.filter(c => {
            if (lastDateKey) {
                return c.dateKey > lastDateKey && c.dateKey <= drop.dateKey;
            } else {
                return c.dateKey <= drop.dateKey;
            }
        });
        lastDateKey = drop.dateKey;
        const linen = calculateLinenItems(batchCleanings);
        batches.push({
            dropOff: drop,
            startDateKey: idx === 0 ? (batchCleanings[0] ? batchCleanings[0].dateKey : null) : dropOffs[idx - 1].dateKey,
            endDateKey: drop.dateKey,
            cleanings: batchCleanings,
            linen: linen
        });
    });

    const todayStr = formatDateKey(new Date());
    const limitDateKey = previewDateKey || todayStr;

    const pendingCleanings = allCleanings.filter(c => {
        if (lastDateKey) {
            return c.dateKey > lastDateKey && c.dateKey <= limitDateKey;
        } else {
            return c.dateKey <= limitDateKey;
        }
    });
    const pendingLinen = calculateLinenItems(pendingCleanings);

    // Stock total atualmente na lavandaria (lotes entregues que ainda não foram retirados)
    const stockInLaundry = {
        edredonCasal: 0,
        edredonSolteiro: 0,
        lencolCasal: 0,
        lencolSolteiro: 0,
        capaAlmofada: 0,
        toalhaGrande: 0,
        toalhaPequena: 0
    };
    let uncollectedBatchCount = 0;
    batches.forEach(b => {
        if (!b.dropOff.collected) {
            uncollectedBatchCount++;
            Object.keys(stockInLaundry).forEach(k => {
                stockInLaundry[k] += b.linen.counts[k] || 0;
            });
        }
    });
    const totalStockPieces = Object.values(stockInLaundry).reduce((a, b) => a + b, 0);

    return {
        batches,
        pendingCleanings,
        pendingLinen,
        stockInLaundry,
        totalStockPieces,
        uncollectedBatchCount,
        lastDropOffDateKey: lastDateKey
    };
}

window.toggleLaundryHistory = function() {
    showLaundryHistory = !showLaundryHistory;
    showAddDropOffForm = false;
    showAddPickUpForm = false;
    showLaundryStockView();
};

window.toggleAddDropOffForm = function() {
    showAddDropOffForm = !showAddDropOffForm;
    showAddPickUpForm = false;
    showLaundryStockView();
};

window.toggleAddPickUpForm = function() {
    showAddPickUpForm = !showAddPickUpForm;
    showAddDropOffForm = false;
    showLaundryStockView();
};

window.toggleRoomConfigModal = function() {
    showRoomConfigModal = !showRoomConfigModal;
    showLaundryStockView();
};

window.onDropOffDateChange = function() {
    const input = document.getElementById('al-dropoff-date-input');
    const previewDiv = document.getElementById('al-dropoff-preview');
    if (!input || !previewDiv) return;
    const dk = input.value;
    if (!dk) return;

    const data = getLaundryBatchesAndPending(dk);
    const cleanings = data.pendingCleanings;
    const linen = data.pendingLinen;

    let previewHtml = `<div style="margin-top: 10px; padding: 12px; border-radius: 8px; background: rgba(2,132,199,0.08); border: 1px solid rgba(2,132,199,0.2);">`;
    previewHtml += `<div style="font-size: 13px; font-weight: 700; color: #0284c7; margin-bottom: 6px;">📋 Pré-visualização para esta data (${dk}):</div>`;
    previewHtml += `<div style="font-size: 13px; margin-bottom: 4px;">• <strong>${cleanings.length}</strong> limpezas incluídas desde a última ida.</div>`;

    if (cleanings.length > 0) {
        const roomCounts = {};
        cleanings.forEach(c => { roomCounts[c.room] = (roomCounts[c.room] || 0) + 1; });
        const roomsStr = Object.keys(roomCounts).map(r => `${r}${roomCounts[r]>1?` (${roomCounts[r]}x)`:''}`).join(', ');
        previewHtml += `<div style="font-size: 12px; color: #666; margin-bottom: 8px;">Quartos: ${roomsStr}</div>`;
        previewHtml += `<div style="font-size: 13px; font-weight: 600;">Total de peças a levar: <span style="color: #0284c7; font-size: 15px; font-weight: bold;">${linen.totalPieces}</span> peças</div>`;
        previewHtml += `<div style="display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px;">`;
        LINEN_ITEMS_DEF.forEach(it => {
            const count = linen.counts[it.key];
            if (count > 0) {
                previewHtml += `<span style="font-size: 12px; background: white; padding: 3px 8px; border-radius: 12px; border: 1px solid #ddd;">${it.emoji} ${it.short}: <b>${count}</b></span>`;
            }
        });
        previewHtml += `</div>`;
    } else {
        previewHtml += `<div style="font-size: 12px; color: #dc3545;">⚠️ Nenhuma limpeza registada no período até esta data.</div>`;
    }
    previewHtml += `</div>`;
    previewDiv.innerHTML = previewHtml;
};

// 🔄 FUI LEVANTAR E DEIXAR TUDO (Ação Completa num só clique)
window.submitLaundrySwapAll = function(customDateKey = null) {
    const todayStr = customDateKey || formatDateKey(new Date());
    const lData = getLaundryData();

    // 1. Marca todos os lotes atualmente não recolhidos como retirados hoje
    let uncollectedCount = 0;
    lData.dropOffs.forEach(drop => {
        if (!drop.collected) {
            drop.collected = true;
            drop.collectedDateKey = todayStr;
            uncollectedCount++;
        }
    });

    if (uncollectedCount > 0) {
        lData.pickUps.push({
            id: "pick_" + Date.now(),
            type: "pick_up",
            dateKey: todayStr,
            collectedCount: uncollectedCount,
            note: "Levantamento total (Troca)",
            createdAt: new Date().toISOString()
        });
    }

    // 2. Regista a entrega de toda a roupa suja acumulada até hoje
    const newDropOff = {
        id: "drop_" + (Date.now() + 1),
        type: "drop_off",
        dateKey: todayStr,
        collected: false,
        collectedDateKey: null,
        note: "Entrega total (Troca)",
        createdAt: new Date().toISOString()
    };
    lData.dropOffs.push(newDropOff);

    saveLaundryData();
    showAddDropOffForm = false;
    showAddPickUpForm = false;
    showLaundryStockView();
};

window.submitLaundryDropOff = function() {
    const input = document.getElementById('al-dropoff-date-input');
    const dk = input ? input.value : formatDateKey(new Date());
    if (!dk) { alert("Por favor seleciona uma data válida."); return; }

    const lData = getLaundryData();
    const newDropOff = {
        id: "drop_" + Date.now(),
        type: "drop_off",
        dateKey: dk,
        collected: false,
        collectedDateKey: null,
        createdAt: new Date().toISOString()
    };

    lData.dropOffs.push(newDropOff);
    saveLaundryData();
    showAddDropOffForm = false;
    showLaundryStockView();
};

window.submitLaundryPickUp = function(targetDropOffId = null) {
    const lData = getLaundryData();
    const todayStr = formatDateKey(new Date());
    const dateInput = document.getElementById('al-pickup-date-input');
    const pickDateKey = dateInput ? dateInput.value : todayStr;

    if (targetDropOffId) {
        const drop = lData.dropOffs.find(d => d.id === targetDropOffId);
        if (drop) {
            drop.collected = true;
            drop.collectedDateKey = todayStr;
            lData.pickUps.push({
                id: "pick_" + Date.now(),
                type: "pick_up",
                dateKey: todayStr,
                targetDropOffId: targetDropOffId,
                createdAt: new Date().toISOString()
            });
            saveLaundryData();
            showLaundryStockView();
            return;
        }
    }

    const checkboxes = document.querySelectorAll('.al-pickup-batch-cb:checked');
    let collectedCount = 0;

    if (checkboxes.length > 0) {
        checkboxes.forEach(cb => {
            const drop = lData.dropOffs.find(d => d.id === cb.value);
            if (drop) {
                drop.collected = true;
                drop.collectedDateKey = pickDateKey;
                collectedCount++;
            }
        });
    } else {
        lData.dropOffs.forEach(drop => {
            if (!drop.collected && drop.dateKey <= pickDateKey) {
                drop.collected = true;
                drop.collectedDateKey = pickDateKey;
                collectedCount++;
            }
        });
    }

    if (collectedCount === 0) {
        alert("Não foram encontrados lotes para levantar nesta data.");
        return;
    }

    lData.pickUps.push({
        id: "pick_" + Date.now(),
        type: "pick_up",
        dateKey: pickDateKey,
        collectedCount: collectedCount,
        createdAt: new Date().toISOString()
    });

    saveLaundryData();
    showAddPickUpForm = false;
    showLaundryStockView();
};

// Apaga imediatamente sem confirmação (conforme pedido)
window.removeLaundryEvent = function(eventId, eventType) {
    const lData = getLaundryData();
    if (eventType === "drop_off") {
        lData.dropOffs = lData.dropOffs.filter(d => d.id !== eventId);
    } else if (eventType === "pick_up") {
        const pick = lData.pickUps.find(p => p.id === eventId);
        if (pick && pick.targetDropOffId) {
            const drop = lData.dropOffs.find(d => d.id === pick.targetDropOffId);
            if (drop) {
                drop.collected = false;
                drop.collectedDateKey = null;
            }
        }
        lData.pickUps = lData.pickUps.filter(p => p.id !== eventId);
    }

    saveLaundryData();
    showLaundryStockView();
};

function buildRoomConfigGuideHTML() {
    let rowsHtml = '';
    Object.keys(ROOM_LINEN).forEach(roomName => {
        const cfg = ROOM_LINEN[roomName];
        let desc = [];
        if (cfg.edredonCasal) desc.push(`<b>${cfg.edredonCasal}</b> Edredão Casal`);
        if (cfg.edredonSolteiro) desc.push(`<b>${cfg.edredonSolteiro}</b> Edredão Solteiro`);
        if (cfg.lencolCasal) desc.push(`<b>${cfg.lencolCasal}</b> Lençol Casal`);
        if (cfg.lencolSolteiro) desc.push(`<b>${cfg.lencolSolteiro}</b> Lençol Solteiro`);
        if (cfg.capaAlmofada) desc.push(`<b>${cfg.capaAlmofada}</b> Capas Almofada`);
        if (cfg.toalhaGrande) desc.push(`<b>${cfg.toalhaGrande}</b> Toalhas Grandes`);
        if (cfg.toalhaPequena) desc.push(`<b>${cfg.toalhaPequena}</b> Toalhas Pequenas`);

        rowsHtml += `
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px 12px; border-bottom: 1px solid rgba(0,0,0,0.06); font-size: 13px;">
                <span style="font-weight: bold; min-width: 110px;">🏠 ${roomName}</span>
                <span style="opacity: 0.9; text-align: right;">${desc.join(', ')}</span>
            </div>
        `;
    });

    return `
        <div style="border: 1px solid #ddd; border-radius: 12px; padding: 16px; margin-bottom: 20px; background-color: #f8f9fa; border-left: 4px solid #0284c7;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                <strong style="color: #0284c7; font-size: 15px;">📋 Composição de Roupa por Quarto</strong>
                <button onclick="window.toggleRoomConfigModal()" style="background: none; border: none; font-size: 13px; color: #666; cursor: pointer;">✕ Fechar</button>
            </div>
            <div>${rowsHtml}</div>
        </div>
    `;
}

function showLaundryStockView() {
    let html = renderNavigation();
    const todayStr = formatDateKey(new Date());
    const data = getLaundryBatchesAndPending();
    const lData = getLaundryData();

    // ── Botões de Ação Principais ──
    html += `
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 18px;">
            <h1 style="margin: 0; font-size: 26px;">🧺 Stock na Lavandaria</h1>
            <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                <button onclick="window.submitLaundrySwapAll()" title="Levanta toda a roupa que estava na lavandaria e deixa toda a roupa suja acumulada até hoje"
                    style="padding: 10px 18px; font-size: 14px; cursor: pointer; border-radius: 8px; border: none; background: linear-gradient(135deg, #7c3aed, #4f46e5); color: white; font-weight: bold; box-shadow: 0 4px 12px rgba(124,58,237,0.35);">
                    🔄 Fui Levantar e Deixar Tudo
                </button>
                <button onclick="window.toggleAddDropOffForm()" style="padding: 10px 14px; font-size: 14px; cursor: pointer; border-radius: 8px; border: none; background: linear-gradient(135deg, #0284c7, #0369a1); color: white; font-weight: bold; box-shadow: 0 3px 8px rgba(2,132,199,0.25);">
                    ➕ Só Levar Roupa
                </button>
                <button onclick="window.toggleAddPickUpForm()" style="padding: 10px 14px; font-size: 14px; cursor: pointer; border-radius: 8px; border: none; background: linear-gradient(135deg, #059669, #047857); color: white; font-weight: bold; box-shadow: 0 3px 8px rgba(5,150,105,0.25);">
                    📦 Só Retirar Roupa
                </button>
                <button onclick="window.toggleLaundryHistory()" style="padding: 10px 14px; font-size: 14px; cursor: pointer; border-radius: 8px; border: 1px solid #6c757d; background-color: ${showLaundryHistory?'#6c757d':'#ffffff'}; color: ${showLaundryHistory?'#ffffff':'#6c757d'}; font-weight: bold;">
                    ${showLaundryHistory ? "🧺 Ver Stock Atual" : "📜 Ver Histórico"}
                </button>
            </div>
        </div>
    `;

    // ── Formulário: Adicionar Ida à Lavandaria (Drop-off) ──
    if (showAddDropOffForm) {
        html += `
            <div style="border: 2px solid #0284c7; border-radius: 14px; padding: 18px; margin-bottom: 22px; background: rgba(2,132,199,0.04);">
                <div style="font-size: 16px; font-weight: bold; color: #0284c7; margin-bottom: 8px;">
                    ➕ Registar Ida à Lavandaria (Levar Roupa)
                </div>
                <div style="font-size: 13px; color: #555; margin-bottom: 12px;">
                    Ao adicionar este dia, assume-se que foi levada toda a roupa suja acumulada desde a última ida até esta data.
                </div>
                <div style="display: flex; gap: 10px; align-items: center; flex-wrap: wrap;">
                    <label style="font-size: 14px; font-weight: 600;">Data da Ida:</label>
                    <input type="date" id="al-dropoff-date-input" value="${todayStr}" onchange="window.onDropOffDateChange()"
                        style="padding: 8px 12px; border: 1px solid #ccc; border-radius: 8px; font-size: 14px; cursor: pointer;">
                    <button onclick="window.submitLaundryDropOff()" style="padding: 8px 18px; font-size: 14px; cursor: pointer; border-radius: 8px; border: none; background-color: #0284c7; color: white; font-weight: bold;">
                        ✓ Confirmar Entrega
                    </button>
                    <button onclick="window.toggleAddDropOffForm()" style="padding: 8px 14px; font-size: 14px; cursor: pointer; border-radius: 8px; border: 1px solid #ccc; background-color: #f8f9fa; color: #666;">
                        Cancelar
                    </button>
                </div>
                <div id="al-dropoff-preview"></div>
            </div>
        `;
    }

    // ── Formulário: Retirar da Lavandaria (Pick-up) ──
    if (showAddPickUpForm) {
        const uncollected = data.batches.filter(b => !b.dropOff.collected);
        let batchesCheckboxes = '';
        if (uncollected.length > 0) {
            batchesCheckboxes = uncollected.map(b => {
                const d = parseDateKey(b.dropOff.dateKey);
                const label = d.toLocaleDateString("pt-PT", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
                return `
                    <label style="display: flex; align-items: center; gap: 8px; padding: 6px 10px; background: white; border-radius: 8px; border: 1px solid #ddd; font-size: 13px; cursor: pointer;">
                        <input type="checkbox" class="al-pickup-batch-cb" value="${b.dropOff.id}" checked>
                        <span>📦 Lote de <strong>${label}</strong> (${b.linen.totalPieces} peças)</span>
                    </label>
                `;
            }).join('');
        }

        html += `
            <div style="border: 2px solid #059669; border-radius: 14px; padding: 18px; margin-bottom: 22px; background: rgba(5,150,105,0.04);">
                <div style="font-size: 16px; font-weight: bold; color: #059669; margin-bottom: 8px;">
                    📦 Registar Retirada da Lavandaria (Levantar Roupa)
                </div>
                ${uncollected.length === 0 ? `
                    <p style="color: #666; font-size: 14px;">Não há lotes pendentes na lavandaria de momento. Toda a roupa entregue já foi retirada! ✨</p>
                    <button onclick="window.toggleAddPickUpForm()" style="padding: 6px 12px; font-size: 13px; cursor: pointer; border-radius: 6px; border: 1px solid #ccc; background: white;">Fechar</button>
                ` : `
                    <div style="font-size: 13px; color: #555; margin-bottom: 12px;">
                        Escolhe os lotes que estás a levantar e a data da retirada:
                    </div>
                    <div style="display: flex; flex-direction: column; gap: 6px; margin-bottom: 14px;">
                        ${batchesCheckboxes}
                    </div>
                    <div style="display: flex; gap: 10px; align-items: center; flex-wrap: wrap;">
                        <label style="font-size: 14px; font-weight: 600;">Data do Levantamento:</label>
                        <input type="date" id="al-pickup-date-input" value="${todayStr}"
                            style="padding: 8px 12px; border: 1px solid #ccc; border-radius: 8px; font-size: 14px; cursor: pointer;">
                        <button onclick="window.submitLaundryPickUp()" style="padding: 8px 18px; font-size: 14px; cursor: pointer; border-radius: 8px; border: none; background-color: #059669; color: white; font-weight: bold;">
                            ✓ Confirmar Levantamento
                        </button>
                        <button onclick="window.toggleAddPickUpForm()" style="padding: 8px 14px; font-size: 14px; cursor: pointer; border-radius: 8px; border: 1px solid #ccc; background-color: #f8f9fa; color: #666;">
                            Cancelar
                        </button>
                    </div>
                `}
            </div>
        `;
    }

    // ── Guia de Composição por Quarto (colapsável) ──
    if (showRoomConfigModal) {
        html += buildRoomConfigGuideHTML();
    } else {
        html += `
            <div style="margin-bottom: 14px; display: flex; justify-content: flex-end;">
                <button onclick="window.toggleRoomConfigModal()" style="background: none; border: none; color: #0284c7; font-size: 13px; font-weight: 600; cursor: pointer; text-decoration: underline;">
                    📋 Ver composição de roupa de cada quarto
                </button>
            </div>
        `;
    }

    // ══════════════════════════════════════════════════
    // MODO HISTÓRICO
    // ══════════════════════════════════════════════════
    if (showLaundryHistory) {
        html += `<h2>📜 Histórico de Movimentos de Lavandaria</h2>`;
        const dropOffs = [...lData.dropOffs].sort((a, b) => b.dateKey.localeCompare(a.dateKey));

        if (dropOffs.length === 0) {
            html += `<p style="color: #666;">Ainda não há registos de idas à lavandaria no histórico.</p>`;
        } else {
            html += `<div style="display: flex; flex-direction: column; gap: 14px; margin-top: 15px;">`;
            dropOffs.forEach(drop => {
                const batch = data.batches.find(b => b.dropOff.id === drop.id);
                const d = parseDateKey(drop.dateKey);
                const label = d.toLocaleDateString("pt-PT", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
                const linen = batch ? batch.linen : { totalPieces: 0, counts: {} };
                const cleaningsCount = batch ? batch.cleanings.length : 0;

                let statusBadge = drop.collected
                    ? `<span style="background: rgba(5,150,105,0.12); color: #059669; border: 1px solid rgba(5,150,105,0.3); padding: 4px 10px; border-radius: 12px; font-size: 12px; font-weight: bold;">✅ Retirado ${drop.collectedDateKey ? `a ${drop.collectedDateKey}` : ''}</span>`
                    : `<span style="background: rgba(2,132,199,0.12); color: #0284c7; border: 1px solid rgba(2,132,199,0.3); padding: 4px 10px; border-radius: 12px; font-size: 12px; font-weight: bold;">⏳ Na Lavandaria</span>`;

                let chipsHtml = '';
                LINEN_ITEMS_DEF.forEach(it => {
                    const count = linen.counts[it.key];
                    if (count > 0) {
                        chipsHtml += `<span style="display: inline-flex; align-items: center; gap: 4px; background: rgba(0,0,0,0.04); border: 1px solid rgba(0,0,0,0.1); border-radius: 8px; padding: 2px 8px; font-size: 12px;">${it.emoji} ${it.short}: <b>${count}</b></span>`;
                    }
                });

                html += `
                    <div style="border: 1px solid #ddd; border-radius: 12px; padding: 14px 16px; background-color: #f8f9fa; box-shadow: 0 2px 4px rgba(0,0,0,0.03);">
                        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 8px;">
                            <div>
                                <strong style="font-size: 16px;">🚚 Ida de ${label}</strong>
                                <span style="font-size: 13px; color: #666; margin-left: 8px;">(${cleaningsCount} limpezas)</span>
                            </div>
                            <div style="display: flex; align-items: center; gap: 8px;">
                                ${statusBadge}
                                <button onclick="window.removeLaundryEvent('${drop.id}', 'drop_off')" title="Remover este dia histórico"
                                    style="padding: 4px 10px; font-size: 12px; cursor: pointer; border-radius: 6px; border: 1px solid #dc3545; background-color: transparent; color: #dc3545; font-weight: bold;">
                                    🗑️ Remover
                                </button>
                            </div>
                        </div>
                        <div style="font-size: 13px; margin-bottom: 8px;">
                            Total levado: <strong>${linen.totalPieces}</strong> peças
                        </div>
                        <div style="display: flex; flex-wrap: wrap; gap: 6px;">${chipsHtml}</div>
                    </div>
                `;
            });
            html += `</div>`;
        }
        result.innerHTML = html;
        return;
    }

    // ══════════════════════════════════════════════════
    // MODO ESTADO ATUAL (STOCK NA LAVANDARIA)
    // ══════════════════════════════════════════════════

    // 1. Bloco de Stock Atual na Lavandaria
    html += `
        <div style="border: 1px solid #ddd; border-radius: 16px; padding: 20px; margin-bottom: 25px; background-color: #f8f9fa; box-shadow: 0 4px 12px rgba(0,0,0,0.05); border-left: 6px solid #0284c7;">
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
                <div>
                    <h2 style="margin: 0; color: #0284c7; font-size: 20px;">🧺 Roupa Atualmente na Lavandaria</h2>
                    <div style="font-size: 13px; opacity: 0.7; margin-top: 2px;">Peças entregues que aguardam levantamento (${data.uncollectedBatchCount} lote${data.uncollectedBatchCount!==1?'s':''})</div>
                </div>
                <div style="text-align: right;">
                    <div style="font-size: 28px; font-weight: 900; color: #0284c7;">${data.totalStockPieces} <span style="font-size: 15px; font-weight: 600; opacity: 0.8;">peças</span></div>
                </div>
            </div>

            <div class="laundry-grid">
                ${LINEN_ITEMS_DEF.map(it => {
                    const count = data.stockInLaundry[it.key] || 0;
                    return `
                        <div class="laundry-item-card">
                            <span style="font-size: 20px;">${it.emoji}</span>
                            <div class="laundry-item-val">${count}</div>
                            <div class="laundry-item-lbl">${it.short}</div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;

    // 2. Lotes a Aguardar Levantamento
    const uncollectedBatches = data.batches.filter(b => !b.dropOff.collected);
    if (uncollectedBatches.length > 0) {
        html += `<h3 style="margin-top: 20px; margin-bottom: 12px;">📦 Lotes Entregues a Aguardar Levantamento</h3>`;
        html += `<div style="display: flex; flex-direction: column; gap: 12px; margin-bottom: 25px;">`;

        uncollectedBatches.forEach(b => {
            const d = parseDateKey(b.dropOff.dateKey);
            const label = d.toLocaleDateString("pt-PT", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
            const roomsStr = b.cleanings.map(c => c.room).join(', ') || 'Nenhum quarto';

            let itemsBadges = '';
            LINEN_ITEMS_DEF.forEach(it => {
                const count = b.linen.counts[it.key];
                if (count > 0) {
                    itemsBadges += `<span style="display: inline-flex; align-items: center; gap: 4px; background: white; border: 1px solid rgba(0,0,0,0.12); border-radius: 8px; padding: 3px 8px; font-size: 12px;">${it.emoji} ${it.short}: <b>${count}</b></span>`;
                }
            });

            html += `
                <div style="border: 1px solid #ddd; border-radius: 12px; padding: 14px 16px; background-color: #f8f9fa;">
                    <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 8px;">
                        <div>
                            <strong style="font-size: 15px;">🚚 Entregue a ${label}</strong>
                            <div style="font-size: 12px; color: #666; margin-top: 2px;">Limpezas incluídas (${b.cleanings.length}): ${roomsStr}</div>
                        </div>
                        <button onclick="window.submitLaundryPickUp('${b.dropOff.id}')" style="padding: 6px 14px; font-size: 13px; cursor: pointer; border-radius: 6px; border: 1px solid #059669; background-color: #059669; color: white; font-weight: bold;">
                            ✓ Marcar como Retirado
                        </button>
                    </div>
                    <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px;">${itemsBadges}</div>
                </div>
            `;
        });
        html += `</div>`;
    }

    // 3. Roupa Suja Acumulada (Pendente por levar à lavandaria)
    html += `
        <div style="border: 1px solid #ddd; border-radius: 16px; padding: 20px; margin-top: 20px; background-color: #f8f9fa; border-left: 6px solid #f59e0b;">
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 12px;">
                <div>
                    <h2 style="margin: 0; color: #f59e0b; font-size: 20px;">👕 Roupa Suja Acumulada (Por Levar)</h2>
                    <div style="font-size: 13px; opacity: 0.7; margin-top: 2px;">
                        Gerada pelas limpezas desde ${data.lastDropOffDateKey ? `a última ida (${data.lastDropOffDateKey})` : 'o início'} até hoje
                    </div>
                </div>
                <div style="text-align: right;">
                    <div style="font-size: 28px; font-weight: 900; color: #f59e0b;">${data.pendingLinen.totalPieces} <span style="font-size: 15px; font-weight: 600; opacity: 0.8;">peças</span></div>
                </div>
            </div>

            ${data.pendingCleanings.length === 0 ? `
                <p style="color: #666; font-size: 14px; margin: 8px 0;">Não há roupa suja pendente de momento. Toda a roupa anterior já foi levada à lavandaria! ✨</p>
            ` : `
                <div style="font-size: 13px; margin-bottom: 10px;">
                    <strong>${data.pendingCleanings.length}</strong> limpezas efetuadas: <span style="color: #555;">${data.pendingCleanings.map(c => c.room).join(', ')}</span>
                </div>
                <div class="laundry-grid">
                    ${LINEN_ITEMS_DEF.map(it => {
                        const count = data.pendingLinen.counts[it.key] || 0;
                        return `
                            <div class="laundry-item-card">
                                <span style="font-size: 20px;">${it.emoji}</span>
                                <div class="laundry-item-val" style="color: #f59e0b;">${count}</div>
                                <div class="laundry-item-lbl">${it.short}</div>
                            </div>
                        `;
                    }).join('')}
                </div>
                <div style="margin-top: 16px; display: flex; gap: 10px; flex-wrap: wrap;">
                    <button onclick="window.submitLaundrySwapAll()" style="padding: 10px 18px; font-size: 14px; cursor: pointer; border-radius: 8px; border: none; background: linear-gradient(135deg, #7c3aed, #4f46e5); color: white; font-weight: bold; box-shadow: 0 4px 12px rgba(124,58,237,0.3);">
                        🔄 Fui Levantar e Deixar Tudo Hoje
                    </button>
                    <button onclick="window.submitLaundryDropOff()" style="padding: 10px 16px; font-size: 14px; cursor: pointer; border-radius: 8px; border: none; background: linear-gradient(135deg, #f59e0b, #d97706); color: white; font-weight: bold; box-shadow: 0 3px 8px rgba(245,158,11,0.25);">
                        🧺 Só Deixar Roupa Hoje
                    </button>
                </div>
            `}
        </div>
    `;

    result.innerHTML = html;
    if (showAddDropOffForm) {
        window.onDropOffDateChange();
    }
}

// ══════════════════════════════════════════════════
// VISTA DE DEFINIÇÕES & HISTÓRICO DE DISPOSITIVOS ⚙️
// ══════════════════════════════════════════════════
function showSettingsView() {
    let html = renderNavigation();
    const settings = getAppSettings();
    const isIncludeOn = !!settings.includeAddresses;
    const isShowBedsOn = settings.showBedTypesOnScreen !== false;
    const myDevId = getDeviceFingerprint();
    const devices = cloudHistory["_devices"] || {};
    const devKeys = Object.keys(devices);
    const nowMs = Date.now();
    const activeDevKeys = devKeys.filter(devId => {
        const dev = devices[devId];
        if (!dev || !dev.lastSeen) return false;
        return (nowMs - new Date(dev.lastSeen).getTime()) <= 10 * 60 * 1000;
    });
    const logs = Array.isArray(cloudHistory["_access_logs"]) ? [...cloudHistory["_access_logs"]] : [];

    html += `
        <div style="margin-bottom: 25px;">
            <h1 style="margin: 0 0 6px 0; font-size: 26px;">⚙️ Definições & Dispositivos</h1>
            <div style="font-size: 13px; color: #666;">Personalização de cópias e monitorização de acessos ao site.</div>
        </div>

        <!-- Secção 1: Moradas nas Cópias -->
        <div class="toggle-switch-container">
            <div>
                <div style="font-size: 16px; font-weight: bold; margin-bottom: 4px;">
                    📍 Incluir Moradas nas Cópias (PT e ES)
                </div>
                <div style="font-size: 13px; opacity: 0.8; max-width: 550px; line-height: 1.4;">
                    Quando <strong>Ligado</strong>, anexa automaticamente os endereços das casas no final do texto ao clicar em 🇵🇹 <b>Copiar PT</b> e 🇪🇸 <b>Copiar ES</b>. As moradas <em>não aparecem no ecrã</em>.
                </div>
            </div>
            <div>
                <button onclick="window.toggleIncludeAddresses()" class="toggle-pill ${isIncludeOn ? 'active' : 'inactive'}">
                    ${isIncludeOn ? '🟢 LIGADO' : '⚪ DESLIGADO'}
                </button>
            </div>
        </div>

        <!-- Secção 2: Mostrar Tipo de Camas no Ecrã -->
        <div class="toggle-switch-container" style="margin-top: 14px;">
            <div>
                <div style="font-size: 16px; font-weight: bold; margin-bottom: 4px;">
                    🛏️ Mostrar Tipo de Camas no Ecrã
                </div>
                <div style="font-size: 13px; opacity: 0.8; max-width: 550px; line-height: 1.4;">
                    Quando <strong>Ligado</strong>, mostra à frente de cada quarto no plano de limpezas a informação das camas (ex: <em>1 cama de casal</em>, <em>2 camas de solteiro coladas</em>, etc.). <em>Ao copiar (PT/ES), esta informação é sempre incluída.</em>
                </div>
            </div>
            <div>
                <button onclick="window.toggleShowBedTypesOnScreen()" class="toggle-pill ${isShowBedsOn ? 'active' : 'inactive'}">
                    ${isShowBedsOn ? '🟢 LIGADO' : '⚪ DESLIGADO'}
                </button>
            </div>
        </div>

        <!-- Secção: Links de Acesso (Ajudante e Admin) -->
        <div style="background: rgba(139,92,246,0.06); border: 2px dashed #8b5cf6; border-radius: 14px; padding: 18px 20px; margin-top: 16px;">
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; margin-bottom: 14px;">
                <div>
                    <div style="font-size: 16px; font-weight: bold; color: #7c3aed; margin-bottom: 4px;">
                        🧹 Link da Ajudante (Link Principal)
                    </div>
                    <div style="font-size: 13px; opacity: 0.85; max-width: 550px; line-height: 1.4;">
                        Link direto e seguro para partilhar com a ajudante (apenas limpezas de hoje, 10 dias e pagamentos).
                    </div>
                </div>
                <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                    <button onclick="window.copyFromData(this, '${encodeURIComponent(window.location.origin + window.location.pathname.replace(/[^/]*$/, ''))}')"
                        style="padding: 9px 16px; font-size: 13px; cursor: pointer; border-radius: 8px; border: none; background: linear-gradient(135deg, #8b5cf6, #7c3aed); color: white; font-weight: bold; box-shadow: 0 2px 8px rgba(139,92,246,0.3);">
                        📋 Copiar Link Ajudante
                    </button>
                    <button onclick="window.switchMainView('worker')"
                        style="padding: 9px 16px; font-size: 13px; cursor: pointer; border-radius: 8px; border: 1.5px solid #8b5cf6; background: white; color: #7c3aed; font-weight: bold;">
                        👁️ Pré-visualizar
                    </button>
                </div>
            </div>

            <div style="border-top: 1px dashed rgba(139,92,246,0.3); padding-top: 14px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
                <div>
                    <div style="font-size: 16px; font-weight: bold; color: #059669; margin-bottom: 4px;">
                        👑 O Seu Link Secreto de Administrador (louco.html)
                    </div>
                    <div style="font-size: 13px; opacity: 0.85; max-width: 550px; line-height: 1.4;">
                        O seu link privado com todas as funções de administração (ocupação, lavandaria, histórico de acessos e definições).
                    </div>
                </div>
                <div>
                    <button onclick="window.copyFromData(this, '${encodeURIComponent(window.location.origin + window.location.pathname.replace(/[^/]*$/, '') + 'louco.html')}')"
                        style="padding: 9px 16px; font-size: 13px; cursor: pointer; border-radius: 8px; border: none; background: linear-gradient(135deg, #10b981, #059669); color: white; font-weight: bold; box-shadow: 0 2px 8px rgba(16,185,129,0.3);">
                        📋 Copiar O Meu Link (louco.html)
                    </button>
                </div>
            </div>
        </div>

        <!-- Secção 3: Dispositivos Conectados (Últimos 10 min) -->
        <div style="margin-top: 30px; margin-bottom: 25px;">
            <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px; margin-bottom: 6px;">
                <h2 style="margin: 0; font-size: 20px;">🟢 Dispositivos Conectados Agora (${activeDevKeys.length})</h2>
                <span style="font-size: 12px; font-weight: 600; color: #059669; background: rgba(16,185,129,0.1); border: 1px solid rgba(16,185,129,0.25); padding: 3px 10px; border-radius: 12px;">Últimos 10 minutos</span>
            </div>
            <div style="font-size: 13px; color: #666; margin-bottom: 15px;">
                Aparelhos ativos na aplicação nos últimos 10 minutos:
            </div>

            <div style="display: flex; flex-direction: column; gap: 8px;">
    `;

    if (activeDevKeys.length === 0) {
        html += `<p style="color: #888; font-size: 14px;">Nenhum dispositivo esteve ativo nos últimos 10 minutos.</p>`;
    } else {
        activeDevKeys.forEach(devId => {
            const dev = devices[devId];
            const isCurrent = devId === myDevId;
            const lastDate = dev.lastSeen ? new Date(dev.lastSeen).toLocaleDateString("pt-PT", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "Agora";

            html += `
                <div class="device-card" style="display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; border: 1px solid #ddd; border-radius: 12px; background: #fff; margin-bottom: 8px; box-shadow: 0 2px 5px rgba(0,0,0,0.03); ${isCurrent ? 'border-left: 5px solid #10b981;' : ''}">
                    <div style="display: flex; align-items: center; gap: 12px;">
                        <span style="font-size: 26px;">${dev.icon || '📱'}</span>
                        <div>
                            <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                                <strong style="font-size: 15px; color: #111;">${dev.name || 'Dispositivo'}</strong>
                                ${isCurrent ? `<span style="background: rgba(16,185,129,0.15); color: #059669; border: 1px solid rgba(16,185,129,0.3); padding: 2px 8px; border-radius: 10px; font-size: 11px; font-weight: bold;">👉 Este Telemóvel (Atual)</span>` : ''}
                            </div>
                            <div style="font-size: 12px; opacity: 0.7; margin-top: 2px;">
                                Ativo às ${new Date(dev.lastSeen).toLocaleTimeString("pt-PT", { hour: '2-digit', minute: '2-digit' })} • Visitas: <strong>${dev.visitsCount || 1}</strong> ${dev.screen ? `• Ecrã: ${dev.screen}` : ''}
                            </div>
                        </div>
                    </div>
                    <div style="display: flex; align-items: center; gap: 6px; flex-shrink: 0;">
                        <span style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: #10b981; box-shadow: 0 0 6px #10b981;"></span>
                        <span style="font-size: 12px; font-weight: 700; color: #059669;">Online</span>
                    </div>
                </div>
            `;
        });
    }

    html += `
            </div>
        </div>

        <!-- Secção 3: Histórico de Acessos Recentes por Dia -->
        <div style="margin-top: 30px;">
            <h2 style="margin: 0 0 8px 0; font-size: 20px;">📜 Histórico de Acessos Recentes</h2>
            <div style="font-size: 13px; color: #666; margin-bottom: 15px;">
                Registo cronológico organizado por dia dos acessos efetuados ao programa:
            </div>
    `;

    if (logs.length === 0) {
        html += `<p style="color: #888; font-size: 14px;">Sem histórico de acessos recente.</p>`;
    } else {
        // Agrupa os logs por dia
        const logsByDay = {};
        logs.slice().reverse().forEach(log => {
            const dk = log.dateKey || formatDateKey(new Date(log.timestamp));
            if (!logsByDay[dk]) logsByDay[dk] = [];
            logsByDay[dk].push(log);
        });

        const today = new Date();
        today.setHours(0,0,0,0);
        const todayStr = formatDateKey(today);
        const sortedDayKeys = Object.keys(logsByDay).sort().reverse();

        sortedDayKeys.forEach(dk => {
            const dayLogs = logsByDay[dk];
            const d = parseDateKey(dk);
            const isToday = (dk === todayStr);
            const dayTitle = d.toLocaleDateString("pt-PT", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
            const capitalizedTitle = dayTitle.charAt(0).toUpperCase() + dayTitle.slice(1);

            let logsListHtml = '';
            dayLogs.forEach(entry => {
                const dev = devices[entry.deviceId] || {};
                const isCurrent = entry.deviceId === myDevId;
                const devName = dev.name || entry.deviceName || "Dispositivo";
                const devIcon = dev.icon || entry.icon || "📱";

                logsListHtml += `
                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 7px 10px; border-bottom: 1px solid rgba(0,0,0,0.05); font-size: 13px; border-radius: 8px; margin-bottom: 3px; ${isCurrent ? 'background: rgba(16,185,129,0.08); border-left: 4px solid #10b981;' : ''}">
                        <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                            <span>${devIcon}</span>
                            <strong style="color: #111;">${devName}</strong>
                            ${isCurrent ? `<span style="background: rgba(16,185,129,0.18); color: #059669; border: 1px solid rgba(16,185,129,0.35); padding: 2px 8px; border-radius: 10px; font-size: 11px; font-weight: 800;">👉 Este Telemóvel (Atual)</span>` : ''}
                        </div>
                        <div style="font-weight: 600; opacity: 0.85; font-family: monospace;">
                            🕒 ${entry.timeStr || new Date(entry.timestamp).toLocaleTimeString("pt-PT", { hour: '2-digit', minute: '2-digit' })}
                        </div>
                    </div>
                `;
            });

            html += `
                <details class="log-day-accordion" ${isToday ? 'open' : ''}>
                    <summary style="display: flex; align-items: center; justify-content: space-between; padding: 12px 16px; cursor: pointer; user-select: none;">
                        <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                            <span style="font-size: 14px; font-weight: bold;">📅 ${capitalizedTitle}</span>
                            ${isToday ? `<span style="background: #007bff; color: white; padding: 2px 8px; border-radius: 10px; font-size: 11px; font-weight: 800;">HOJE</span>` : ''}
                            <span style="font-size: 12px; font-weight: normal; opacity: 0.75; color: #555;">(${dayLogs.length} acesso${dayLogs.length!==1?'s':''})</span>
                        </div>
                        <div style="font-size: 12px; opacity: 0.7; display: flex; align-items: center; gap: 4px;">
                            <span class="log-day-arrow">▼</span>
                        </div>
                    </summary>
                    <div style="padding: 10px 14px 12px 14px; border-top: 1px solid rgba(0,0,0,0.06);">
                        ${logsListHtml}
                    </div>
                </details>
            `;
        });
    }

    html += `</div>`;
    result.innerHTML = html;
}

// ══════════════════════════════════════════════════
// GESTÃO DE PAGAMENTOS & HORAS DE TRABALHO 💶
// ══════════════════════════════════════════════════
function getPayrollData() {
    if (!cloudHistory["_payroll"] || typeof cloudHistory["_payroll"] !== 'object' || Array.isArray(cloudHistory["_payroll"])) {
        try {
            cloudHistory["_payroll"] = JSON.parse(localStorage.getItem("al_payroll_backup") || '{"ratePerHour":11,"pendingWork":[],"settlements":[]}');
        } catch(e) {
            cloudHistory["_payroll"] = { ratePerHour: 11, pendingWork: [], settlements: [] };
        }
    }
    if (typeof cloudHistory["_payroll"].ratePerHour !== 'number') cloudHistory["_payroll"].ratePerHour = 11;
    if (!Array.isArray(cloudHistory["_payroll"].pendingWork)) cloudHistory["_payroll"].pendingWork = [];
    if (!Array.isArray(cloudHistory["_payroll"].settlements)) cloudHistory["_payroll"].settlements = [];
    return cloudHistory["_payroll"];
}

function getBoltData() {
    if (!cloudHistory["_bolt"] || typeof cloudHistory["_bolt"] !== 'object' || Array.isArray(cloudHistory["_bolt"])) {
        try {
            cloudHistory["_bolt"] = JSON.parse(localStorage.getItem("al_bolt_backup") || '{"pending":[],"settlements":[]}');
        } catch(e) {
            cloudHistory["_bolt"] = { pending: [], settlements: [] };
        }
    }
    if (!Array.isArray(cloudHistory["_bolt"].pending)) cloudHistory["_bolt"].pending = [];
    if (!Array.isArray(cloudHistory["_bolt"].settlements)) cloudHistory["_bolt"].settlements = [];
    return cloudHistory["_bolt"];
}

function getBoltColorInfo(amount) {
    const val = parseFloat(amount) || 0;
    if (val <= 7) {
        return {
            textColor: '#047857',
            bgColor: '#f0fdf4',
            borderColor: '#10b981',
            badgeBg: '#10b981',
            badgeColor: '#ffffff',
            tier: '≤ 7 €'
        };
    } else if (val <= 10) {
        return {
            textColor: '#a16207',
            bgColor: '#fefce8',
            borderColor: '#eab308',
            badgeBg: '#fef08a',
            badgeColor: '#854d0e',
            tier: '7 € – 10 €'
        };
    } else if (val <= 15) {
        return {
            textColor: '#c2410c',
            bgColor: '#fff7ed',
            borderColor: '#f97316',
            badgeBg: '#ffedd5',
            badgeColor: '#9a3412',
            tier: '10 € – 15 €'
        };
    } else {
        return {
            textColor: '#b91c1c',
            bgColor: '#fef2f2',
            borderColor: '#ef4444',
            badgeBg: '#fee2e2',
            badgeColor: '#991b1b',
            tier: '> 15 €'
        };
    }
}

let paymentsActiveTab = "hours"; // "hours" | "bolt" | "hours_history" | "bolt_history"
let editingBoltId = null;
let showWorkEntryForm = false;

window.toggleWorkEntryForm = function() {
    showWorkEntryForm = !showWorkEntryForm;
    showPaymentsView();
};

window.togglePaymentsTab = function(tabOrHistory) {
    if (typeof tabOrHistory === 'string') {
        paymentsActiveTab = tabOrHistory;
    } else {
        paymentsActiveTab = tabOrHistory ? "hours_history" : "hours";
    }
    showPaymentsHistory = (paymentsActiveTab === "hours_history");
    showPaymentsView();
};

window.calcNewWorkTimes = function(changedField) {
    const inInput = document.getElementById('al-work-in-input');
    const outInput = document.getElementById('al-work-out-input');
    const hoursInput = document.getElementById('al-work-hours-input');
    if (!inInput || !outInput || !hoursInput) return;

    const inVal = inInput.value;
    const outVal = outInput.value;
    const rawHours = hoursInput.value.replace(',', '.').trim();
    const h = parseFloat(rawHours);

    if (inVal && outVal) {
        const [inH, inM] = inVal.split(':').map(Number);
        const [outH, outM] = outVal.split(':').map(Number);
        const inMinutes = (inH * 60) + inM;
        const outMinutes = (outH * 60) + outM;
        if (outMinutes > inMinutes) {
            const diffMinutes = outMinutes - inMinutes;
            const hours = Math.round((diffMinutes / 60) * 100) / 100;
            hoursInput.value = hours.toString().replace('.', ',');
        }
    } else if (inVal && !outVal && !isNaN(h) && h > 0 && changedField !== 'out') {
        const [inH, inM] = inVal.split(':').map(Number);
        const totalMins = Math.round((inH * 60) + inM + (h * 60));
        const outH = Math.floor(totalMins / 60) % 24;
        const outM = totalMins % 60;
        outInput.value = `${String(outH).padStart(2, '0')}:${String(outM).padStart(2, '0')}`;
    } else if (!inVal && outVal && !isNaN(h) && h > 0 && changedField !== 'in') {
        const [outH, outM] = outVal.split(':').map(Number);
        let totalMins = Math.round((outH * 60) + outM - (h * 60));
        if (totalMins < 0) totalMins += 24 * 60;
        const inH = Math.floor(totalMins / 60) % 24;
        const inM = totalMins % 60;
        inInput.value = `${String(inH).padStart(2, '0')}:${String(inM).padStart(2, '0')}`;
    }

    window.onWorkCalcInput();
};

window.addWorkEntry = async function() {
    const dateInput = document.getElementById('al-work-date-input');
    const hoursInput = document.getElementById('al-work-hours-input');
    const moneyInput = document.getElementById('al-work-money-input');
    const noteInput = document.getElementById('al-work-note-input');
    const inInput = document.getElementById('al-work-in-input');
    const outInput = document.getElementById('al-work-out-input');

    if (!dateInput) return;
    const dk = dateInput.value;
    if (!dk) {
        alert("Por favor, seleciona a data do trabalho/registo.");
        return;
    }

    const inVal = inInput ? inInput.value.trim() : '';
    const outVal = outInput ? outInput.value.trim() : '';

    let rawHours = hoursInput ? hoursInput.value.replace(',', '.').trim() : '';
    const rawMoney = moneyInput ? moneyInput.value.replace(',', '.').trim() : '';

    if (rawHours === '' && inVal && outVal) {
        const [inH, inM] = inVal.split(':').map(Number);
        const [outH, outM] = outVal.split(':').map(Number);
        const inMinutes = (inH * 60) + inM;
        const outMinutes = (outH * 60) + outM;
        if (outMinutes > inMinutes) {
            const diffMinutes = outMinutes - inMinutes;
            const calcH = Math.round((diffMinutes / 60) * 100) / 100;
            rawHours = calcH.toString();
        }
    }

    const hours = rawHours !== '' ? parseFloat(rawHours) : 0;
    const money = rawMoney !== '' ? parseFloat(rawMoney) : 0;

    const hasHours = rawHours !== '' && !isNaN(hours) && hours !== 0;
    const hasMoney = rawMoney !== '' && !isNaN(money) && money !== 0;

    if (rawHours !== '' && isNaN(hours)) {
        alert("Por favor, introduz um número de horas válido (pode ser positivo ou negativo, ex: 2,5 ou -2).");
        return;
    }
    if (rawMoney !== '' && isNaN(money)) {
        alert("Por favor, introduz um valor em dinheiro válido (pode ser positivo ou negativo, ex: 20 ou -15).");
        return;
    }

    if (!hasHours && !hasMoney) {
        alert("Por favor, introduz o número de horas ou um valor em dinheiro (positivo ou negativo).");
        return;
    }

    let note = noteInput ? noteInput.value.trim() : "";
    const pData = getPayrollData();
    const rate = pData.ratePerHour || 11;
    const totalAmount = Math.round(((hours * rate) + money) * 100) / 100;

    const newEntry = {
        id: "work_" + Date.now() + "_" + Math.random().toString(36).substring(2, 7),
        dateKey: dk,
        hours: hasHours ? hours : 0,
        extraMoney: hasMoney ? money : 0,
        rate: rate,
        amount: totalAmount,
        note: note,
        createdAt: new Date().toISOString()
    };

    if (inVal) newEntry.checkInTime = inVal;
    if (outVal) newEntry.checkOutTime = outVal;

    if (inVal || outVal) {
        if (!cloudHistory["_timeclock"]) cloudHistory["_timeclock"] = {};
        cloudHistory["_timeclock"][dk] = {
            status: "completed",
            inTime: inVal || (cloudHistory["_timeclock"][dk] && cloudHistory["_timeclock"][dk].inTime) || "",
            outTime: outVal || (cloudHistory["_timeclock"][dk] && cloudHistory["_timeclock"][dk].outTime) || "",
            hours: newEntry.hours,
            amount: newEntry.amount,
            workId: newEntry.id,
            dateKey: dk
        };
    }

    pData.pendingWork.push(newEntry);
    pData.pendingWork.sort((a, b) => b.dateKey.localeCompare(a.dateKey));

    cloudHistory["_payroll"] = pData;
    try { localStorage.setItem("al_payroll_backup", JSON.stringify(pData)); } catch(e) {}
    try { localStorage.setItem("al_cloud_history_backup", JSON.stringify(cloudHistory)); } catch(e) {}
    showPaymentsView();
    await saveToCloudHistory(cloudHistory);
};

window.startEditWork = function(workId) {
    editingWorkId = workId;
    showPaymentsView();
};

window.cancelEditWork = function() {
    editingWorkId = null;
    showPaymentsView();
};

window.calcEditTimes = function(workId, changedField) {
    const inInput = document.getElementById(`al-edit-in-${workId}`);
    const outInput = document.getElementById(`al-edit-out-${workId}`);
    const hoursInput = document.getElementById(`al-edit-hours-${workId}`);
    const noteInput = document.getElementById(`al-edit-note-${workId}`);
    if (!inInput || !outInput || !hoursInput) return;

    const inVal = inInput.value;
    const outVal = outInput.value;
    const rawHours = hoursInput.value.replace(',', '.').trim();
    const h = parseFloat(rawHours);

    if (inVal && outVal) {
        const [inH, inM] = inVal.split(':').map(Number);
        const [outH, outM] = outVal.split(':').map(Number);
        
        const inMinutes = (inH * 60) + inM;
        const outMinutes = (outH * 60) + outM;

        if (outMinutes > inMinutes) {
            const diffMinutes = outMinutes - inMinutes;
            const hours = Math.round((diffMinutes / 60) * 100) / 100;
            hoursInput.value = hours.toString().replace('.', ',');
        }
    } else if (inVal && !outVal && !isNaN(h) && h > 0 && changedField !== 'out') {
        const [inH, inM] = inVal.split(':').map(Number);
        const totalMins = Math.round((inH * 60) + inM + (h * 60));
        const outH = Math.floor(totalMins / 60) % 24;
        const outM = totalMins % 60;
        outInput.value = `${String(outH).padStart(2, '0')}:${String(outM).padStart(2, '0')}`;
    } else if (!inVal && outVal && !isNaN(h) && h > 0 && changedField !== 'in') {
        const [outH, outM] = outVal.split(':').map(Number);
        let totalMins = Math.round((outH * 60) + outM - (h * 60));
        if (totalMins < 0) totalMins += 24 * 60;
        const inH = Math.floor(totalMins / 60) % 24;
        const inM = totalMins % 60;
        inInput.value = `${String(inH).padStart(2, '0')}:${String(inM).padStart(2, '0')}`;
    }
};

window.onEditHoursInput = function(workId) {
    const inInput = document.getElementById(`al-edit-in-${workId}`);
    const outInput = document.getElementById(`al-edit-out-${workId}`);
    const hoursInput = document.getElementById(`al-edit-hours-${workId}`);
    if (!hoursInput) return;

    const rawHours = hoursInput.value.replace(',', '.').trim();
    const h = parseFloat(rawHours);
    if (!isNaN(h) && h > 0) {
        if (inInput && inInput.value) {
            const [inH, inM] = inInput.value.split(':').map(Number);
            const totalMins = Math.round((inH * 60) + inM + (h * 60));
            const outH = Math.floor(totalMins / 60) % 24;
            const outM = totalMins % 60;
            const outStr = `${String(outH).padStart(2, '0')}:${String(outM).padStart(2, '0')}`;
            if (outInput) outInput.value = outStr;
        } else if (outInput && outInput.value) {
            const [outH, outM] = outInput.value.split(':').map(Number);
            let totalMins = Math.round((outH * 60) + outM - (h * 60));
            if (totalMins < 0) totalMins += 24 * 60;
            const inH = Math.floor(totalMins / 60) % 24;
            const inM = totalMins % 60;
            const inStr = `${String(inH).padStart(2, '0')}:${String(inM).padStart(2, '0')}`;
            if (inInput) inInput.value = inStr;
        }
    }
};

window.saveWorkEntry = async function(workId) {
    const dateInput = document.getElementById(`al-edit-date-${workId}`);
    const hoursInput = document.getElementById(`al-edit-hours-${workId}`);
    const moneyInput = document.getElementById(`al-edit-money-${workId}`);
    const noteInput = document.getElementById(`al-edit-note-${workId}`);
    const inInput = document.getElementById(`al-edit-in-${workId}`);
    const outInput = document.getElementById(`al-edit-out-${workId}`);
    if (!dateInput) return;

    const dk = dateInput.value;
    const rawHours = hoursInput ? hoursInput.value.replace(',', '.').trim() : '';
    const rawMoney = moneyInput ? moneyInput.value.replace(',', '.').trim() : '';

    const hours = rawHours !== '' ? parseFloat(rawHours) : 0;
    const money = rawMoney !== '' ? parseFloat(rawMoney) : 0;

    const hasHours = rawHours !== '' && !isNaN(hours) && hours !== 0;
    const hasMoney = rawMoney !== '' && !isNaN(money) && money !== 0;

    if (!dk || (!hasHours && !hasMoney)) {
        alert("Por favor, introduz valores válidos (número de horas ou valor em €).");
        return;
    }

    const note = noteInput ? noteInput.value.trim() : "";
    const inVal = inInput ? inInput.value.trim() : "";
    const outVal = outInput ? outInput.value.trim() : "";

    const pData = getPayrollData();
    const item = pData.pendingWork.find(w => w.id === workId);
    if (item) {
        const oldDk = item.dateKey;
        const prevIn = item.checkInTime || "";
        const prevOut = item.checkOutTime || "";
        const prevHours = parseFloat(item.hours) || 0;
        const prevExtra = parseFloat(item.extraMoney) || 0;
        const wasWorkerEntry = isWorkerWorkEntry(item);
        const noteRange = extractWorkerNoteTimes(item.note);

        if (wasWorkerEntry) {
            if (item.origCheckInTime === undefined && ((noteRange && noteRange.inTime) || prevIn)) {
                item.origCheckInTime = (noteRange && noteRange.inTime) || prevIn;
            }
            if (item.origCheckOutTime === undefined && ((noteRange && noteRange.outTime) || prevOut)) {
                item.origCheckOutTime = (noteRange && noteRange.outTime) || prevOut;
            }
            if (item.origHours === undefined) item.origHours = prevHours;
        }

        item.dateKey = dk;
        item.hours = hasHours ? hours : 0;
        item.extraMoney = hasMoney ? money : 0;
        const rate = item.rate || pData.ratePerHour || 11;
        item.amount = Math.round(((item.hours * rate) + item.extraMoney) * 100) / 100;
        item.note = note;
        if (inVal) item.checkInTime = inVal; else delete item.checkInTime;
        if (outVal) item.checkOutTime = outVal; else delete item.checkOutTime;

        if (wasWorkerEntry) {
            const changedFields = (dk !== oldDk)
                || (normalizeWorkTimeHHMM(inVal) !== normalizeWorkTimeHHMM(prevIn))
                || (normalizeWorkTimeHHMM(outVal) !== normalizeWorkTimeHHMM(prevOut))
                || (item.hours !== prevHours)
                || (item.extraMoney !== prevExtra);
            if (changedFields || isWorkEditedByHost(item)) {
                item.editedByHost = true;
                item.editedAt = new Date().toISOString();
            }
        }

        pData.pendingWork.sort((a, b) => b.dateKey.localeCompare(a.dateKey));

        if (!cloudHistory["_timeclock"]) cloudHistory["_timeclock"] = {};
        if (oldDk && oldDk !== dk && cloudHistory["_timeclock"][oldDk]) {
            delete cloudHistory["_timeclock"][oldDk];
        }
        cloudHistory["_timeclock"][dk] = {
            status: "completed",
            inTime: item.checkInTime || (cloudHistory["_timeclock"][dk] && cloudHistory["_timeclock"][dk].inTime) || "",
            outTime: item.checkOutTime || (cloudHistory["_timeclock"][dk] && cloudHistory["_timeclock"][dk].outTime) || "",
            hours: item.hours,
            amount: item.amount,
            workId: workId,
            dateKey: dk,
            editedByHost: !!item.editedByHost
        };
    }

    editingWorkId = null;
    cloudHistory["_payroll"] = pData;
    try { localStorage.setItem("al_payroll_backup", JSON.stringify(pData)); } catch(e) {}
    try { localStorage.setItem("al_cloud_history_backup", JSON.stringify(cloudHistory)); } catch(e) {}
    showPaymentsView();
    await saveToCloudHistory(cloudHistory);
};

window.deleteWorkEntry = function(workId) {
    if (!confirm("Tens a certeza de que queres apagar este registo de horas?")) return;
    const pData = getPayrollData();
    const item = pData.pendingWork.find(w => w.id === workId);
    const dateKey = item ? item.dateKey : null;

    pData.pendingWork = pData.pendingWork.filter(w => w.id !== workId);

    if (cloudHistory["_timeclock"]) {
        Object.keys(cloudHistory["_timeclock"]).forEach(k => {
            if (cloudHistory["_timeclock"][k].workId === workId || (dateKey && k === dateKey)) {
                delete cloudHistory["_timeclock"][k];
            }
        });
    }

    try { localStorage.setItem("al_payroll_backup", JSON.stringify(pData)); } catch(e) {}
    try { localStorage.setItem("al_cloud_history_backup", JSON.stringify(cloudHistory)); } catch(e) {}
    if (historyLoadedOk) saveToCloudHistory(cloudHistory);
    showPaymentsView();
};

window.settleAllPayments = function() {
    const pData = getPayrollData();
    if (pData.pendingWork.length === 0) {
        alert("Não existem horas pendentes para liquidar.");
        return;
    }

    const totalHours = pData.pendingWork.reduce((sum, w) => sum + (parseFloat(w.hours) || 0), 0);
    const totalAmount = pData.pendingWork.reduce((sum, w) => sum + (parseFloat(w.amount) || 0), 0);
    const formattedAmount = totalAmount.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' });
    const formattedHours = (Math.round(totalHours * 100) / 100).toString().replace('.', ',');

    if (!confirm(`Confirmas a liquidação total de ${formattedAmount} correspondente a ${formattedHours} horas acumuladas?\n\nEste lote será arquivado no Histórico de Pagamentos com todos os dias detalhados.`)) {
        return;
    }

    const now = new Date();
    const newSettlement = {
        id: "settle_" + Date.now(),
        settledDate: formatDateKey(now),
        settledTimestamp: now.toISOString(),
        rate: pData.ratePerHour || 11,
        totalHours: Math.round(totalHours * 100) / 100,
        totalAmount: Math.round(totalAmount * 100) / 100,
        items: [...pData.pendingWork]
    };

    pData.settlements.unshift(newSettlement);
    pData.pendingWork = [];

    try { localStorage.setItem("al_payroll_backup", JSON.stringify(pData)); } catch(e) {}
    if (historyLoadedOk) saveToCloudHistory(cloudHistory);

    paymentsActiveTab = "hours_history";
    showPaymentsHistory = true;
    showPaymentsView();
};

window.reopenSettlement = function(settleId) {
    if (!confirm("Queres reabrir este pagamento? Todos os dias deste pagamento voltarão para as horas pendentes a pagar.")) return;
    const pData = getPayrollData();
    const settle = pData.settlements.find(s => s.id === settleId);
    if (!settle) return;

    if (Array.isArray(settle.items)) {
        pData.pendingWork.push(...settle.items);
        pData.pendingWork.sort((a, b) => b.dateKey.localeCompare(a.dateKey));
    }
    pData.settlements = pData.settlements.filter(s => s.id !== settleId);

    try { localStorage.setItem("al_payroll_backup", JSON.stringify(pData)); } catch(e) {}
    if (historyLoadedOk) saveToCloudHistory(cloudHistory);

    paymentsActiveTab = "hours";
    showPaymentsHistory = false;
    showPaymentsView();
};

window.deleteSettlement = function(settleId) {
    if (!confirm("Tens a certeza de que queres apagar permanentemente este registo histórico de pagamento?")) return;
    const pData = getPayrollData();
    pData.settlements = pData.settlements.filter(s => s.id !== settleId);

    try { localStorage.setItem("al_payroll_backup", JSON.stringify(pData)); } catch(e) {}
    if (historyLoadedOk) saveToCloudHistory(cloudHistory);
    showPaymentsView();
};

// ── Gestão de Bolt (Admin) ──
window.addBoltEntry = function() {
    const dateInput = document.getElementById('al-bolt-date-input');
    const amountInput = document.getElementById('al-bolt-amount-input');
    const noteInput = document.getElementById('al-bolt-note-input');
    if (!dateInput) return;

    const dk = dateInput.value;
    if (!dk) {
        alert("Por favor, seleciona a data da viagem de Bolt.");
        return;
    }

    const rawAmt = amountInput ? amountInput.value.replace(',', '.').trim() : '';
    const amt = parseFloat(rawAmt);
    if (rawAmt === '' || isNaN(amt) || amt <= 0) {
        alert("Por favor, introduz um valor válido em euros (ex: 8,50).");
        return;
    }

    const note = noteInput ? noteInput.value.trim() : "";
    const bData = getBoltData();
    const roundedAmt = Math.round(amt * 100) / 100;

    const newEntry = {
        id: "bolt_" + Date.now() + "_" + Math.random().toString(36).substring(2, 7),
        dateKey: dk,
        amount: roundedAmt,
        note: note,
        byWorker: false,
        createdAt: new Date().toISOString()
    };

    bData.pending.push(newEntry);
    bData.pending.sort((a, b) => b.dateKey.localeCompare(a.dateKey));

    try { localStorage.setItem("al_bolt_backup", JSON.stringify(bData)); } catch(e) {}
    try { localStorage.setItem("al_cloud_history_backup", JSON.stringify(cloudHistory)); } catch(e) {}
    if (historyLoadedOk) saveToCloudHistory(cloudHistory);

    showPaymentsView();
};

window.startEditBolt = function(boltId) {
    editingBoltId = boltId;
    showPaymentsView();
};

window.cancelEditBolt = function() {
    editingBoltId = null;
    showPaymentsView();
};

window.saveBoltEntry = function(boltId) {
    const dateInput = document.getElementById(`al-edit-bolt-date-${boltId}`);
    const amountInput = document.getElementById(`al-edit-bolt-amount-${boltId}`);
    const noteInput = document.getElementById(`al-edit-bolt-note-${boltId}`);
    if (!dateInput || !amountInput) return;

    const dk = dateInput.value;
    const rawAmt = amountInput.value.replace(',', '.').trim();
    const amt = parseFloat(rawAmt);
    if (!dk || isNaN(amt) || amt <= 0) {
        alert("Por favor, introduz uma data e um valor de Bolt válido.");
        return;
    }

    const note = noteInput ? noteInput.value.trim() : "";
    const bData = getBoltData();
    const item = bData.pending.find(b => b.id === boltId);
    if (item) {
        item.dateKey = dk;
        item.amount = Math.round(amt * 100) / 100;
        item.note = note;
        bData.pending.sort((a, b) => b.dateKey.localeCompare(a.dateKey));
    }

    editingBoltId = null;
    try { localStorage.setItem("al_bolt_backup", JSON.stringify(bData)); } catch(e) {}
    try { localStorage.setItem("al_cloud_history_backup", JSON.stringify(cloudHistory)); } catch(e) {}
    if (historyLoadedOk) saveToCloudHistory(cloudHistory);

    showPaymentsView();
};

window.deleteBoltEntry = function(boltId) {
    if (!confirm("Tens a certeza de que queres apagar este registo de Bolt?")) return;
    const bData = getBoltData();
    bData.pending = bData.pending.filter(b => b.id !== boltId);

    try { localStorage.setItem("al_bolt_backup", JSON.stringify(bData)); } catch(e) {}
    try { localStorage.setItem("al_cloud_history_backup", JSON.stringify(cloudHistory)); } catch(e) {}
    if (historyLoadedOk) saveToCloudHistory(cloudHistory);

    showPaymentsView();
};

window.settleAllBolt = function() {
    const bData = getBoltData();
    if (!bData.pending || bData.pending.length === 0) {
        alert("Não existem viagens de Bolt pendentes para liquidar.");
        return;
    }

    const now = new Date();
    // Último dia do último mês (ex: dia 31 de Outubro se hoje for Novembro)
    const lastDayOfPrevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    const cutoffDateKey = formatDateKey(lastDayOfPrevMonth);

    // Filtra apenas as viagens até ao dia 31 inclusive do último mês
    const toPay = bData.pending.filter(b => b.dateKey && b.dateKey <= cutoffDateKey);
    const toKeep = bData.pending.filter(b => !b.dateKey || b.dateKey > cutoffDateKey);

    if (toPay.length === 0) {
        const lastDayFmt = lastDayOfPrevMonth.toLocaleDateString('pt-PT', { day: 'numeric', month: 'long', year: 'numeric' });
        alert(`Não existem viagens de Bolt pendentes até ao dia 31 inclusive do último mês (${lastDayFmt}).\n\nAs viagens existentes foram registadas no mês atual.`);
        return;
    }

    const totalAmount = toPay.reduce((sum, b) => sum + (parseFloat(b.amount) || 0), 0);
    const formattedAmount = totalAmount.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' });
    const lastDayLabel = lastDayOfPrevMonth.toLocaleDateString('pt-PT', { day: 'numeric', month: 'long', year: 'numeric' });

    let confirmMsg = `Confirmas o pagamento de ${formattedAmount} correspondente a ${toPay.length} viagem(ns) de Bolt realizadas até ao dia 31 inclusive (${lastDayLabel})?`;
    if (toKeep.length > 0) {
        confirmMsg += `\n\nNota: As ${toKeep.length} viagem(ns) deste mês continuarão pendentes.`;
    }
    confirmMsg += `\n\nEste lote será arquivado no Histórico de Bolt com todas as viagens detalhadas.`;

    if (!confirm(confirmMsg)) {
        return;
    }

    const newSettlement = {
        id: "bolt_settle_" + Date.now(),
        settledDate: formatDateKey(now),
        settledTimestamp: now.toISOString(),
        cutoffDate: cutoffDateKey,
        totalAmount: Math.round(totalAmount * 100) / 100,
        items: [...toPay]
    };

    bData.settlements.unshift(newSettlement);
    bData.pending = toKeep;

    try { localStorage.setItem("al_bolt_backup", JSON.stringify(bData)); } catch(e) {}
    try { localStorage.setItem("al_cloud_history_backup", JSON.stringify(cloudHistory)); } catch(e) {}
    if (historyLoadedOk) saveToCloudHistory(cloudHistory);

    paymentsActiveTab = "bolt_history";
    showPaymentsView();
};

window.reopenBoltSettlement = function(settleId) {
    if (!confirm("Queres reabrir este pagamento de Bolt? Todas as viagens deste pagamento voltarão para o Bolt pendente.")) return;
    const bData = getBoltData();
    const settle = bData.settlements.find(s => s.id === settleId);
    if (!settle) return;

    if (Array.isArray(settle.items)) {
        bData.pending.push(...settle.items);
        bData.pending.sort((a, b) => b.dateKey.localeCompare(a.dateKey));
    }
    bData.settlements = bData.settlements.filter(s => s.id !== settleId);

    try { localStorage.setItem("al_bolt_backup", JSON.stringify(bData)); } catch(e) {}
    try { localStorage.setItem("al_cloud_history_backup", JSON.stringify(cloudHistory)); } catch(e) {}
    if (historyLoadedOk) saveToCloudHistory(cloudHistory);

    paymentsActiveTab = "bolt";
    showPaymentsView();
};

window.deleteBoltSettlement = function(settleId) {
    if (!confirm("Tens a certeza de que queres apagar permanentemente este registo histórico de Bolt?")) return;
    const bData = getBoltData();
    bData.settlements = bData.settlements.filter(s => s.id !== settleId);

    try { localStorage.setItem("al_bolt_backup", JSON.stringify(bData)); } catch(e) {}
    try { localStorage.setItem("al_cloud_history_backup", JSON.stringify(cloudHistory)); } catch(e) {}
    if (historyLoadedOk) saveToCloudHistory(cloudHistory);

    showPaymentsView();
};

function buildPendingBoltTextPT(pendingBoltList, totalAmount) {
    if (pendingBoltList.length === 0) return "Sem viagens de Bolt acumuladas.";

    const lines = [];
    lines.push("🚗 *Gasto de Transporte (Bolt) — Casas do Martim*");
    lines.push("");

    const sorted = [...pendingBoltList].sort((a, b) => a.dateKey.localeCompare(b.dateKey));
    sorted.forEach(item => {
        const d = parseDateKey(item.dateKey);
        const dayLabel = d.toLocaleDateString("pt-PT", { weekday: "long", day: "numeric", month: "long" });
        const capitalizedDay = dayLabel.charAt(0).toUpperCase() + dayLabel.slice(1);
        const amtStr = (parseFloat(item.amount) || 0).toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' });
        const noteStr = item.note ? ` (${item.note})` : '';

        lines.push(`📅 ${capitalizedDay}: ${amtStr}${noteStr}`);
    });

    const valTotalStr = totalAmount.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' });
    lines.push("");
    lines.push(`💰 *TOTAL BOLT A PAGAR:* ${valTotalStr}`);

    return lines.join("\n");
}

function buildPendingBoltTextES(pendingBoltList, totalAmount) {
    if (pendingBoltList.length === 0) return "Sin viajes de Bolt acumulados.";

    const lines = [];
    lines.push("🚗 *Gasto de Transporte (Bolt) — Casas do Martim*");
    lines.push("");

    const sorted = [...pendingBoltList].sort((a, b) => a.dateKey.localeCompare(b.dateKey));
    sorted.forEach(item => {
        const d = parseDateKey(item.dateKey);
        const dayLabel = d.toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" });
        const capitalizedDay = dayLabel.charAt(0).toUpperCase() + dayLabel.slice(1);
        const amtStr = (parseFloat(item.amount) || 0).toLocaleString('es-ES', { style: 'currency', currency: 'EUR' });
        const noteStr = item.note ? ` (${item.note})` : '';

        lines.push(`📅 ${capitalizedDay}: ${amtStr}${noteStr}`);
    });

    const valTotalStr = totalAmount.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' });
    lines.push("");
    lines.push(`💰 *TOTAL BOLT A PAGAR:* ${valTotalStr}`);

    return lines.join("\n");
}

window.onWorkCalcInput = function() {
    const preview = document.getElementById('al-work-calc-preview');
    const hoursInput = document.getElementById('al-work-hours-input');
    const moneyInput = document.getElementById('al-work-money-input');
    if (!preview) return;

    const rawHours = hoursInput ? hoursInput.value.replace(',', '.').trim() : '';
    const rawMoney = moneyInput ? moneyInput.value.replace(',', '.').trim() : '';

    const h = rawHours !== '' ? parseFloat(rawHours) : 0;
    const m = rawMoney !== '' ? parseFloat(rawMoney) : 0;

    const hasH = rawHours !== '' && !isNaN(h) && h !== 0;
    const hasM = rawMoney !== '' && !isNaN(m) && m !== 0;

    if (!hasH && !hasM) {
        preview.innerText = '';
        return;
    }

    const rate = 11;
    const hoursPart = hasH ? (h * rate) : 0;
    const total = hoursPart + (hasM ? m : 0);
    const totalFmt = total.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' });

    let text = '💡 Previsão: ';
    if (hasH && hasM) {
        const hPartFmt = hoursPart.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' });
        const mFmt = (m >= 0 ? '+ ' : '- ') + Math.abs(m).toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' });
        text += `${rawHours} h (${hPartFmt}) ${mFmt} = ${totalFmt}`;
    } else if (hasH) {
        text += `${rawHours} h × 11,00 €/h = ${totalFmt}`;
    } else if (hasM) {
        text += `Valor em dinheiro = ${totalFmt}`;
    }

    preview.innerText = text;
};
window.onWorkHoursInput = window.onWorkCalcInput;

function normalizeWorkTimeHHMM(t) {
    if (!t || typeof t !== 'string' || !t.includes(':')) return '';
    const [h, m] = t.trim().split(':');
    if (isNaN(parseInt(h, 10)) || isNaN(parseInt(m, 10))) return '';
    return `${String(parseInt(h, 10)).padStart(2, '0')}:${String(parseInt(m, 10)).padStart(2, '0')}`;
}

function isWorkerWorkEntry(item) {
    if (!item || typeof item !== 'object') return false;
    return !!(item.byWorker || (item.note && /\b(?:ajudante|ayudante)\b/i.test(item.note)));
}

function extractWorkerNoteTimes(note) {
    if (!note || typeof note !== 'string') return null;
    const m = note.match(/\(\s*(\d{1,2}:\d{2})\s*-\s*(\d{1,2}:\d{2})\s*\)/);
    if (!m) return null;
    return {
        inTime: normalizeWorkTimeHHMM(m[1]),
        outTime: normalizeWorkTimeHHMM(m[2])
    };
}

function isWorkEditedByHost(item) {
    if (!item || typeof item !== 'object') return false;
    if (item.editedByHost) return true;
    if (!isWorkerWorkEntry(item)) return false;
    const noteRange = extractWorkerNoteTimes(item.note);
    if (!noteRange) return false;
    const curIn = normalizeWorkTimeHHMM(item.checkInTime);
    const curOut = normalizeWorkTimeHHMM(item.checkOutTime);
    if (curIn && noteRange.inTime && curIn !== noteRange.inTime) return true;
    if (curOut && noteRange.outTime && curOut !== noteRange.outTime) return true;
    return false;
}

function formatWorkTimeRangeStr(item, isEs) {
    if (!item) return '';
    if (item.checkInTime && item.checkOutTime) return `(${item.checkInTime} - ${item.checkOutTime})`;
    if (item.checkInTime) return `(${isEs ? 'Inicio' : 'Início'}: ${item.checkInTime})`;
    if (item.checkOutTime) return `(${isEs ? 'Fin' : 'Fim'}: ${item.checkOutTime})`;
    return '';
}

function formatWorkItemLabelPT(item) {
    const h = parseFloat(item.hours) || 0;
    const m = parseFloat(item.extraMoney) || 0;
    const amt = parseFloat(item.amount) !== undefined && !isNaN(parseFloat(item.amount))
        ? parseFloat(item.amount)
        : ((h * 11) + m);
    const valStr = amt.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' });

    let detailStr = '';
    if (h !== 0 && m !== 0) {
        const hStr = h.toString().replace('.', ',');
        const mStr = (m > 0 ? `+${m.toString().replace('.', ',')}` : m.toString().replace('.', ',')) + ' €';
        detailStr = `${hStr}h (${mStr}) = ${valStr}`;
    } else if (h !== 0) {
        const hStr = h.toString().replace('.', ',');
        detailStr = `${hStr}h = ${valStr}`;
    } else {
        detailStr = `Ajuste = ${valStr}`;
    }

    return detailStr;
}

function formatWorkItemLabelES(item) {
    const h = parseFloat(item.hours) || 0;
    const m = parseFloat(item.extraMoney) || 0;
    const amt = parseFloat(item.amount) !== undefined && !isNaN(parseFloat(item.amount))
        ? parseFloat(item.amount)
        : ((h * 11) + m);
    const valStr = amt.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' });

    let detailStr = '';
    if (h !== 0 && m !== 0) {
        const hStr = h.toString().replace('.', ',');
        const mStr = (m > 0 ? `+${m.toString().replace('.', ',')}` : m.toString().replace('.', ',')) + ' €';
        detailStr = `${hStr}h (${mStr}) = ${valStr}`;
    } else if (h !== 0) {
        const hStr = h.toString().replace('.', ',');
        detailStr = `${hStr}h = ${valStr}`;
    } else {
        detailStr = `Ajuste = ${valStr}`;
    }

    return detailStr;
}

function buildPendingWorkTextPT(pendingList, totalHours, totalAmount) {
    if (pendingList.length === 0) return "Sem horas de trabalho acumuladas.";

    const lines = [];
    lines.push("💶 *Horas de Trabalho Acumuladas — Casas do Martim*");
    lines.push("");

    const sorted = [...pendingList].sort((a, b) => a.dateKey.localeCompare(b.dateKey));

    sorted.forEach(item => {
        const d = parseDateKey(item.dateKey);
        const dayLabel = d.toLocaleDateString("pt-PT", { weekday: "long", day: "numeric", month: "long" });
        const capitalizedDay = dayLabel.charAt(0).toUpperCase() + dayLabel.slice(1);
        const detailStr = formatWorkItemLabelPT(item);
        const noteStr = item.note ? ` (${item.note})` : '';

        lines.push(`📅 ${capitalizedDay}: ${detailStr}${noteStr}`);
    });

    const hTotalStr = (Math.round(totalHours * 100) / 100).toString().replace('.', ',');
    const valTotalStr = totalAmount.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' });

    lines.push("");
    lines.push(`⏱️ *Total de Horas:* ${hTotalStr} h (11,00 € / hora)`);
    lines.push(`💰 *TOTAL A PAGAR:* ${valTotalStr}`);

    return lines.join("\n");
}

function buildPendingWorkTextES(pendingList, totalHours, totalAmount) {
    if (pendingList.length === 0) return "Sin horas de trabajo acumuladas.";

    const lines = [];
    lines.push("💶 *Horas de Trabajo Acumuladas — Casas do Martim*");
    lines.push("");

    const sorted = [...pendingList].sort((a, b) => a.dateKey.localeCompare(b.dateKey));

    sorted.forEach(item => {
        const d = parseDateKey(item.dateKey);
        const dayLabel = d.toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" });
        const capitalizedDay = dayLabel.charAt(0).toUpperCase() + dayLabel.slice(1);
        const detailStr = formatWorkItemLabelES(item);
        const noteStr = item.note ? ` (${item.note})` : '';

        lines.push(`📅 ${capitalizedDay}: ${detailStr}${noteStr}`);
    });

    const hTotalStr = (Math.round(totalHours * 100) / 100).toString().replace('.', ',');
    const valTotalStr = totalAmount.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' });

    lines.push("");
    lines.push(`⏱️ *Total de Horas:* ${hTotalStr} h (11,00 € / hora)`);
    lines.push(`💰 *TOTAL A PAGAR:* ${valTotalStr}`);

    return lines.join("\n");
}

function computeMonthlyCleaningSalaries() {
    const pData = getPayrollData();
    const rate = pData.ratePerHour || 11;
    const pendingList = pData.pendingWork || [];
    const settlementsList = pData.settlements || [];
    const monthlyTotals = {};

    function addMonthAmount(monthKey, amount) {
        if (!monthKey || !/^\d{4}-\d{2}$/.test(monthKey)) return;
        const val = parseFloat(amount) || 0;
        if (isNaN(val)) return;
        monthlyTotals[monthKey] = (monthlyTotals[monthKey] || 0) + val;
    }

    // 1. Lotes Liquidados de Horas (Settlements) - agrupa pelo mês do trabalho realizado
    settlementsList.forEach(s => {
        if (Array.isArray(s.items) && s.items.length > 0) {
            s.items.forEach(it => {
                const m = (it.dateKey || s.settledDate || "").substring(0, 7);
                const itHoursVal = parseFloat(it.hours) || 0;
                const itMoneyVal = parseFloat(it.extraMoney) || 0;
                const itAmt = (it.amount !== undefined && !isNaN(parseFloat(it.amount)))
                    ? parseFloat(it.amount)
                    : ((itHoursVal * (s.rate || rate)) + itMoneyVal);
                addMonthAmount(m, Math.abs(itAmt));
            });
        } else {
            const m = (s.settledDate || "").substring(0, 7);
            addMonthAmount(m, Math.abs(parseFloat(s.totalAmount) || 0));
        }
    });

    // 2. Horas Pendentes - agrupa pelo mês da atividade
    pendingList.forEach(w => {
        const m = (w.dateKey || "").substring(0, 7);
        const wHoursVal = parseFloat(w.hours) || 0;
        const wMoneyVal = parseFloat(w.extraMoney) || 0;
        const itemAmt = (w.amount !== undefined && !isNaN(parseFloat(w.amount)))
            ? parseFloat(w.amount)
            : ((wHoursVal * (w.rate || rate)) + wMoneyVal);
        addMonthAmount(m, Math.abs(itemAmt));
    });

    return { monthlyTotals };
}

function showPaymentsView() {
    let html = renderNavigation();
    const pData = getPayrollData();
    const rate = pData.ratePerHour || 11;
    const pendingList = pData.pendingWork || [];
    const settlementsList = pData.settlements || [];

    const totalPendingHours = pendingList.reduce((sum, w) => sum + (parseFloat(w.hours) || 0), 0);
    const totalPendingAmount = pendingList.reduce((sum, w) => {
        const itemAmt = (w.amount !== undefined && !isNaN(parseFloat(w.amount)))
            ? parseFloat(w.amount)
            : (((parseFloat(w.hours) || 0) * (w.rate || rate)) + (parseFloat(w.extraMoney) || 0));
        return sum + itemAmt;
    }, 0);

    const bData = getBoltData();
    const pendingBoltList = bData.pending || [];
    const settledBoltList = bData.settlements || [];
    const totalPendingBolt = pendingBoltList.reduce((sum, b) => sum + (parseFloat(b.amount) || 0), 0);

    const grandTotalPending = totalPendingAmount + totalPendingBolt;

    const formattedPendingAmount = totalPendingAmount.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' });
    const formattedPendingHours = (Math.round(totalPendingHours * 100) / 100).toString().replace('.', ',');
    const formattedPendingBolt = totalPendingBolt.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' });
    const formattedGrandTotal = grandTotalPending.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' });

    // Cálculo das viagens de Bolt a pagar até ao fim do último mês (dia 31 inclusive)
    const now = new Date();
    const lastDayOfPrevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    const cutoffDateKey = formatDateKey(lastDayOfPrevMonth);

    const pendingBoltPayable = pendingBoltList.filter(b => b.dateKey && b.dateKey <= cutoffDateKey);
    const pendingBoltCurrentMonth = pendingBoltList.filter(b => !b.dateKey || b.dateKey > cutoffDateKey);
    const totalPendingBoltPayable = pendingBoltPayable.reduce((sum, b) => sum + (parseFloat(b.amount) || 0), 0);
    const formattedPendingBoltPayable = totalPendingBoltPayable.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' });
    const currentMonthKey = formatDateKey(now).substring(0, 7); // "YYYY-MM"
    const currentDay = now.getDate();
    const daysInCurrentMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();

    const { monthlyTotals } = computeMonthlyCleaningSalaries();

    // Nota: O Bolt é gerido estritamente em separado (Card "Bolt a Pagar"), não sendo misturado no total de horas de trabalho

    const currentMonthSpent = monthlyTotals[currentMonthKey] || 0;

    // Estimador realista baseado em dias de trabalho (Segunda a Sábado, não trabalha aos Domingos)
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();
    const todayKey = formatDateKey(now);

    let totalWorkDaysInMonth = 0;
    for (let d = 1; d <= daysInCurrentMonth; d++) {
        const dayOfWeek = new Date(currentYear, currentMonth, d).getDay();
        if (dayOfWeek !== 0) { // Exclui Domingos (0)
            totalWorkDaysInMonth++;
        }
    }

    // Verifica se hoje já tem trabalho registado
    const hasWorkToday = pendingList.some(w => w.dateKey === todayKey && ((parseFloat(w.hours) || 0) > 0 || (parseFloat(w.amount) || 0) > 0));

    let elapsedWorkDays = 0;
    for (let d = 1; d <= currentDay; d++) {
        const dayOfWeek = new Date(currentYear, currentMonth, d).getDay();
        if (dayOfWeek !== 0) {
            // Se for o próprio dia de hoje e ainda não tiver trabalho registado, não o conta como concluído
            if (d === currentDay && !hasWorkToday) {
                continue;
            }
            elapsedWorkDays++;
        }
    }

    const effectiveWorkDays = Math.max(1, elapsedWorkDays);
    const dailyRate = currentMonthSpent > 0 ? (currentMonthSpent / effectiveWorkDays) : 0;
    const projectedCurrentMonth = currentMonthSpent > 0 ? (dailyRate * totalWorkDaysInMonth) : 0;

    const currentSpentFmt = currentMonthSpent.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' });
    const projectedFmt = projectedCurrentMonth.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' });
    const dailyRateFmt = dailyRate.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' });
    const projectedDetailText = currentMonthSpent > 0
        ? `Acumulado: <strong>${currentSpentFmt}</strong> (${effectiveWorkDays}/${totalWorkDaysInMonth} dias úteis • ~${dailyRateFmt}/dia)`
        : `Mês a iniciar sem registos (${totalWorkDaysInMonth} dias úteis)`;

    const pastMonthKeys = Object.keys(monthlyTotals).filter(k => k !== currentMonthKey && k < currentMonthKey && monthlyTotals[k] > 0);
    const pastMonthTotals = pastMonthKeys.map(k => monthlyTotals[k]);

    let monthlyAverage = 0;
    let monthlyAverageDetailText = '';

    if (projectedCurrentMonth > 0) {
        const allMonthsToAverage = [...pastMonthTotals, projectedCurrentMonth];
        monthlyAverage = allMonthsToAverage.reduce((sum, v) => sum + v, 0) / allMonthsToAverage.length;
        monthlyAverageDetailText = pastMonthTotals.length > 0
            ? `Baseada em <strong>${pastMonthTotals.length}</strong> meses anteriores + previsão deste mês`
            : `Baseada na previsão deste mês (${totalWorkDaysInMonth} dias úteis)`;
    } else if (pastMonthTotals.length > 0) {
        monthlyAverage = pastMonthTotals.reduce((sum, v) => sum + v, 0) / pastMonthTotals.length;
        monthlyAverageDetailText = `Baseada em <strong>${pastMonthTotals.length}</strong> mês(es) anteriores`;
    } else {
        monthlyAverage = 0;
        monthlyAverageDetailText = `Sem histórico de meses`;
    }

    const formattedMonthlyAverage = monthlyAverage.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' });

    const textPT = buildPendingWorkTextPT(pendingList, totalPendingHours, totalPendingAmount);
    const textES = buildPendingWorkTextES(pendingList, totalPendingHours, totalPendingAmount);
    const textBoltPT = buildPendingBoltTextPT(pendingBoltList, totalPendingBolt);
    const textBoltES = buildPendingBoltTextES(pendingBoltList, totalPendingBolt);

    const todayStr = formatDateKey(new Date());

    html += `
        <div style="margin-bottom: 24px;">
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; margin-bottom: 6px;">
                <h1 style="margin: 0; font-size: 26px;">💶 Gestão de Pagamentos & Horas</h1>
                <div style="background: rgba(139,92,246,0.1); border: 1.5px solid rgba(139,92,246,0.3); padding: 6px 14px; border-radius: 20px; font-size: 13px; font-weight: 700; color: #7c3aed;">
                    Tarifa: <strong>11,00 € / hora</strong> • Bolt em separado
                </div>
            </div>
            <div style="font-size: 13px; color: #666;">
                Registo de horas de trabalho, viagens de Bolt, cálculo automático de valores e histórico de liquidações.
            </div>
        </div>

        <!-- Cartões de Resumo no Topo (Horas, Bolt, Previsão Este Mês, Média Mensal Paga) -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 12px; margin-bottom: 24px;">
            <div style="background: linear-gradient(135deg, rgba(139,92,246,0.08), rgba(124,58,237,0.04)); border: 2px solid ${totalPendingAmount > 0 ? '#8b5cf6' : '#10b981'}; border-radius: 16px; padding: 16px; box-shadow: 0 4px 12px rgba(0,0,0,0.03);">
                <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; color: ${totalPendingAmount > 0 ? '#7c3aed' : '#059669'};">
                    ${totalPendingAmount > 0 ? '⏳ Horas a Pagar' : '✅ Horas em Dia'}
                </div>
                <div style="font-size: 26px; font-weight: 900; color: #7c3aed; margin: 4px 0 2px 0;">
                    ${formattedPendingAmount}
                </div>
                <div style="font-size: 12px; opacity: 0.8;">
                    <strong>${formattedPendingHours}</strong> h acumuladas
                </div>
            </div>

            <div style="background: linear-gradient(135deg, rgba(2,132,199,0.08), rgba(6,182,212,0.04)); border: 2px solid ${totalPendingBolt > 0 ? '#0284c7' : '#10b981'}; border-radius: 16px; padding: 16px; box-shadow: 0 4px 12px rgba(0,0,0,0.03);">
                <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; color: ${totalPendingBolt > 0 ? '#0284c7' : '#059669'};">
                    ${totalPendingBolt > 0 ? '🚗 Bolt a Pagar' : '✅ Bolt em Dia'}
                </div>
                <div style="font-size: 26px; font-weight: 900; color: #0284c7; margin: 4px 0 2px 0;">
                    ${formattedPendingBolt}
                </div>
                <div style="font-size: 12px; opacity: 0.8;">
                    <strong>${pendingBoltList.length}</strong> viagem(ns) pendente(s)
                </div>
            </div>

            <div style="background: linear-gradient(135deg, rgba(14,165,233,0.08), rgba(99,102,241,0.04)); border: 2px solid #0284c7; border-radius: 16px; padding: 16px; box-shadow: 0 4px 12px rgba(0,0,0,0.03);">
                <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; color: #0284c7;">
                    🔮 Previsão Este Mês
                </div>
                <div style="font-size: 26px; font-weight: 900; color: #0369a1; margin: 4px 0 2px 0;">
                    ${projectedFmt}
                </div>
                <div style="font-size: 12px; opacity: 0.85; color: #475569;">
                    ${projectedDetailText}
                </div>
            </div>

            <div style="background: linear-gradient(135deg, rgba(16,185,129,0.08), rgba(5,150,105,0.04)); border: 2px solid #10b981; border-radius: 16px; padding: 16px; box-shadow: 0 4px 12px rgba(0,0,0,0.03);">
                <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; color: #059669;">
                    📊 Média Mensal Paga
                </div>
                <div style="font-size: 26px; font-weight: 900; color: #047857; margin: 4px 0 2px 0;">
                    ${formattedMonthlyAverage}
                </div>
                <div style="font-size: 12px; opacity: 0.85; color: #475569;">
                    ${monthlyAverageDetailText}
                </div>
            </div>
        </div>

        <!-- Separadores / Tabs Redesenhados -->
        <div style="background: rgba(0,0,0,0.03); border: 1px solid rgba(0,0,0,0.07); border-radius: 16px; padding: 6px; display: inline-flex; gap: 6px; margin-bottom: 24px; flex-wrap: wrap; box-shadow: inset 0 1px 3px rgba(0,0,0,0.03);">
            <button onclick="window.togglePaymentsTab('hours')"
                style="padding: 10px 18px; font-size: 13px; font-weight: 700; cursor: pointer; border-radius: 12px; border: none; transition: all 0.2s ease; display: inline-flex; align-items: center; gap: 8px; ${paymentsActiveTab === 'hours' ? 'background: linear-gradient(135deg, #8b5cf6, #7c3aed); color: white; box-shadow: 0 4px 12px rgba(124,58,237,0.35);' : 'background: transparent; color: #4b5563;'}">
                <span>⏱️ Horas a Pagar</span>
                <span style="font-size: 11px; padding: 2px 7px; border-radius: 10px; font-weight: 800; ${paymentsActiveTab === 'hours' ? 'background: rgba(255,255,255,0.25); color: white;' : 'background: rgba(0,0,0,0.08); color: #555;'}">
                    ${pendingList.length}
                </span>
            </button>
            <button onclick="window.togglePaymentsTab('bolt')"
                style="padding: 10px 18px; font-size: 13px; font-weight: 700; cursor: pointer; border-radius: 12px; border: none; transition: all 0.2s ease; display: inline-flex; align-items: center; gap: 8px; ${paymentsActiveTab === 'bolt' ? 'background: linear-gradient(135deg, #0284c7, #0369a1); color: white; box-shadow: 0 4px 12px rgba(2,132,199,0.35);' : 'background: transparent; color: #4b5563;'}">
                <span>🚗 Bolt a Pagar</span>
                <span style="font-size: 11px; padding: 2px 7px; border-radius: 10px; font-weight: 800; ${paymentsActiveTab === 'bolt' ? 'background: rgba(255,255,255,0.25); color: white;' : 'background: rgba(0,0,0,0.08); color: #555;'}">
                    ${pendingBoltList.length}
                </span>
            </button>
            <button onclick="window.togglePaymentsTab('hours_history')"
                style="padding: 10px 18px; font-size: 13px; font-weight: 700; cursor: pointer; border-radius: 12px; border: none; transition: all 0.2s ease; display: inline-flex; align-items: center; gap: 8px; ${paymentsActiveTab === 'hours_history' ? 'background: linear-gradient(135deg, #6366f1, #4f46e5); color: white; box-shadow: 0 4px 12px rgba(79,70,229,0.35);' : 'background: transparent; color: #4b5563;'}">
                <span>📜 Histórico Horas</span>
                <span style="font-size: 11px; padding: 2px 7px; border-radius: 10px; font-weight: 800; ${paymentsActiveTab === 'hours_history' ? 'background: rgba(255,255,255,0.25); color: white;' : 'background: rgba(0,0,0,0.08); color: #555;'}">
                    ${settlementsList.length}
                </span>
            </button>
            <button onclick="window.togglePaymentsTab('bolt_history')"
                style="padding: 10px 18px; font-size: 13px; font-weight: 700; cursor: pointer; border-radius: 12px; border: none; transition: all 0.2s ease; display: inline-flex; align-items: center; gap: 8px; ${paymentsActiveTab === 'bolt_history' ? 'background: linear-gradient(135deg, #0d9488, #0f766e); color: white; box-shadow: 0 4px 12px rgba(13,148,136,0.35);' : 'background: transparent; color: #4b5563;'}">
                <span>🚕 Histórico Bolt</span>
                <span style="font-size: 11px; padding: 2px 7px; border-radius: 10px; font-weight: 800; ${paymentsActiveTab === 'bolt_history' ? 'background: rgba(255,255,255,0.25); color: white;' : 'background: rgba(0,0,0,0.08); color: #555;'}">
                    ${settledBoltList.length}
                </span>
            </button>
        </div>
    `;

    if (paymentsActiveTab === 'hours') {
        // ═══════════════════════════════════════════════
        // TAB 1: REGISTO DE HORAS & PENDENTES
        // ═══════════════════════════════════════════════
        html += `
            <!-- Botão Retrátil / Formulário de Adicionar Dia de Trabalho -->
            <div style="margin-bottom: 22px;">
                <div style="display: flex; justify-content: flex-start; align-items: center; margin-bottom: ${showWorkEntryForm ? '12px' : '0'};">
                    <button onclick="window.toggleWorkEntryForm()"
                        style="padding: 10px 18px; font-size: 13px; font-weight: 700; cursor: pointer; border-radius: 12px; border: 1.5px solid #8b5cf6; background: ${showWorkEntryForm ? 'rgba(139,92,246,0.1)' : 'linear-gradient(135deg, #8b5cf6, #7c3aed)'}; color: ${showWorkEntryForm ? '#7c3aed' : 'white'}; display: inline-flex; align-items: center; gap: 8px; box-shadow: ${showWorkEntryForm ? 'none' : '0 3px 10px rgba(139,92,246,0.25)'}; transition: all 0.2s ease;">
                        <span>${showWorkEntryForm ? '✖ Fechar Formulário' : '➕ Registar Dia de Trabalho / Ajuste'}</span>
                    </button>
                </div>

                ${showWorkEntryForm ? `
                    <div style="border: 2px solid #8b5cf6; border-radius: 16px; padding: 20px; background: rgba(139,92,246,0.03); box-shadow: 0 4px 15px rgba(139,92,246,0.06);">
                        <div style="font-size: 15px; font-weight: bold; color: #7c3aed; margin-bottom: 12px; display: flex; align-items: center; gap: 8px;">
                            <span>➕ Novo Registo de Trabalho</span>
                            <span style="font-size: 12px; font-weight: normal; color: #666;">(11 € / hora ou valor direto)</span>
                        </div>
                        <div style="display: flex; gap: 12px; align-items: flex-end; flex-wrap: wrap;">
                            <div>
                                <label style="display: block; font-size: 12px; font-weight: 700; margin-bottom: 5px; color: #444;">📅 Data:</label>
                                <input type="date" id="al-work-date-input" value="${todayStr}"
                                    style="padding: 10px 14px; border: 1.5px solid #ccc; border-radius: 10px; font-size: 14px; cursor: pointer;">
                            </div>
                            <div>
                                <label style="display: block; font-size: 12px; font-weight: 700; margin-bottom: 5px; color: #059669;">🟢 Entrada (opcional):</label>
                                <input type="time" id="al-work-in-input"
                                    onchange="window.calcNewWorkTimes('in')" oninput="window.calcNewWorkTimes('in')"
                                    style="padding: 10px 14px; border: 1.5px solid #10b981; border-radius: 10px; font-size: 14px; width: 125px; font-weight: bold; color: #047857;">
                            </div>
                            <div>
                                <label style="display: block; font-size: 12px; font-weight: 700; margin-bottom: 5px; color: #dc2626;">🔴 Saída (opcional):</label>
                                <input type="time" id="al-work-out-input"
                                    onchange="window.calcNewWorkTimes('out')" oninput="window.calcNewWorkTimes('out')"
                                    style="padding: 10px 14px; border: 1.5px solid #ef4444; border-radius: 10px; font-size: 14px; width: 125px; font-weight: bold; color: #b91c1c;">
                            </div>
                            <div>
                                <label style="display: block; font-size: 12px; font-weight: 700; margin-bottom: 5px; color: #444;">⏱️ Horas (ex: 2,5 ou -2):</label>
                                <input type="text" id="al-work-hours-input" placeholder="Ex: 2,5 ou -2"
                                    oninput="window.calcNewWorkTimes('hours')"
                                    onkeydown="if(event.key==='Enter') window.addWorkEntry()"
                                    style="padding: 10px 14px; border: 1.5px solid #ccc; border-radius: 10px; font-size: 14px; width: 130px; font-weight: bold;">
                            </div>
                            <div>
                                <label style="display: block; font-size: 12px; font-weight: 700; margin-bottom: 5px; color: #444;">💶 Valor em € (ex: 20 ou -15):</label>
                                <input type="text" id="al-work-money-input" placeholder="Ex: 20 ou -15"
                                    oninput="window.onWorkCalcInput()"
                                    onkeydown="if(event.key==='Enter') window.addWorkEntry()"
                                    style="padding: 10px 14px; border: 1.5px solid #ccc; border-radius: 10px; font-size: 14px; width: 150px; font-weight: bold;">
                            </div>
                            <div style="flex-grow: 1; min-width: 180px;">
                                <label style="display: block; font-size: 12px; font-weight: 700; margin-bottom: 5px; color: #444;">📝 Notas / Descrição (opcional):</label>
                                <input type="text" id="al-work-note-input" placeholder="Ex: Limpeza Achada 1, Adiantamento, etc."
                                    onkeydown="if(event.key==='Enter') window.addWorkEntry()"
                                    style="padding: 10px 14px; border: 1.5px solid #ccc; border-radius: 10px; font-size: 14px; width: 100%; box-sizing: border-box;">
                            </div>
                            <div>
                                <button onclick="window.addWorkEntry()"
                                    style="padding: 10px 22px; font-size: 14px; cursor: pointer; border-radius: 10px; border: none; background: linear-gradient(135deg, #8b5cf6, #6d28d9); color: white; font-weight: bold; box-shadow: 0 4px 14px rgba(139,92,246,0.35);">
                                    ➕ Adicionar
                                </button>
                            </div>
                        </div>
                        <div id="al-work-calc-preview" style="font-size: 13px; font-weight: 600; color: #7c3aed; margin-top: 10px; min-height: 18px;"></div>
                    </div>
                ` : ''}
            </div>

            <!-- Barra de Ações Rápidas: Já Paguei Horas & Já Paguei Bolt -->
            ${(pendingList.length > 0 || pendingBoltList.length > 0) ? `
                <div style="margin-bottom: 22px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; background: rgba(16,185,129,0.06); border: 1.5px dashed #10b981; border-radius: 14px; padding: 16px 18px;">
                    <div>
                        <strong style="font-size: 15px; color: #059669;">💰 Liquidação de Valores</strong>
                        <div style="font-size: 12px; color: #555;">Marca os valores pendentes como liquidados para arquivar no respetivo histórico.</div>
                    </div>
                    <div style="display: flex; gap: 10px; flex-wrap: wrap; align-items: center;">
                        ${pendingList.length > 0 ? `
                            <button onclick="window.settleAllPayments()"
                                style="padding: 10px 18px; font-size: 13px; cursor: pointer; border-radius: 10px; border: none; background: linear-gradient(135deg, #10b981, #059669); color: white; font-weight: bold; box-shadow: 0 3px 10px rgba(16,185,129,0.3); display: inline-flex; align-items: center; gap: 6px;">
                                <span>✓ Já Paguei Horas</span>
                                <span style="background: rgba(255,255,255,0.25); padding: 2px 7px; border-radius: 8px; font-size: 12px;">${formattedPendingAmount}</span>
                            </button>
                        ` : ''}
                        ${pendingBoltList.length > 0 ? `
                            <button onclick="window.settleAllBolt()"
                                title="Liquidar viagens até ao dia 31 inclusive do último mês"
                                style="padding: 10px 18px; font-size: 13px; cursor: pointer; border-radius: 10px; border: none; background: ${pendingBoltPayable.length > 0 ? 'linear-gradient(135deg, #0284c7, #0369a1)' : '#94a3b8'}; color: white; font-weight: bold; box-shadow: 0 3px 10px rgba(2,132,199,0.3); display: inline-flex; align-items: center; gap: 6px;">
                                <span>✓ Já Paguei Bolt</span>
                                <span style="background: rgba(255,255,255,0.25); padding: 2px 7px; border-radius: 8px; font-size: 12px;">${pendingBoltPayable.length > 0 ? formattedPendingBoltPayable : formattedPendingBolt}</span>
                            </button>
                        ` : ''}
                    </div>
                </div>
            ` : ''}

            <!-- Lista de Dias de Trabalho Pendentes -->
            <h2 style="font-size: 19px; margin: 0 0 14px 0; color: #333;">📋 Dias de Trabalho Acumulados (Por Pagar)</h2>
        `;

        if (pendingList.length === 0) {
            html += `
                <div style="text-align: center; padding: 40px 20px; border: 2px dashed rgba(0,0,0,0.1); border-radius: 16px; background: rgba(255,255,255,0.4); margin-bottom: 25px;">
                    <span style="font-size: 42px;">✨</span>
                    <div style="font-size: 16px; font-weight: bold; margin-top: 8px; color: #333;">Sem horas pendentes de pagamento!</div>
                    <div style="font-size: 13px; color: #666; margin-top: 4px;">Podes registar novos dias de trabalho no formulário acima.</div>
                </div>
            `;
        } else {
            html += `<div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 25px;">`;
            pendingList.forEach(item => {
                const isEditing = editingWorkId === item.id;
                const d = parseDateKey(item.dateKey);
                const dayLabel = d.toLocaleDateString("pt-PT", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
                const capitalizedDay = dayLabel.charAt(0).toUpperCase() + dayLabel.slice(1);
                const itemAmount = (item.amount !== undefined && !isNaN(item.amount))
                    ? item.amount
                    : (((item.hours || 0) * 11) + (item.extraMoney || 0));
                const formattedItemAmount = itemAmount.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' });

                const isWorkerEntry = isWorkerWorkEntry(item);
                const isHostEdited = isWorkerEntry && isWorkEditedByHost(item);

                if (isEditing) {
                    html += `
                        <div style="border: 2px solid #8b5cf6; border-radius: 14px; padding: 16px 18px; background: #fff; box-shadow: 0 4px 15px rgba(139,92,246,0.15);">
                            <div style="font-size: 14px; font-weight: bold; color: #7c3aed; margin-bottom: 12px; display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap;">
                                <span>✏️ Editar / Corrigir Horário e Valores</span>
                                ${isHostEdited
                                    ? `<span style="background: rgba(194,65,12,0.14); color: #9a3412; font-size: 11px; padding: 2px 8px; border-radius: 6px; font-weight: 800;">✏️ Mudada pelo host</span>`
                                    : (isWorkerEntry ? `<span style="background: rgba(16,185,129,0.15); color: #059669; font-size: 11px; padding: 2px 8px; border-radius: 6px;">👤 Marcado pela Ajudante</span>` : '')}
                            </div>
                            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; margin-bottom: 12px;">
                                <div>
                                    <label style="display: block; font-size: 11px; font-weight: 700; color: #555; margin-bottom: 3px;">📅 Data:</label>
                                    <input type="date" id="al-edit-date-${item.id}" value="${item.dateKey}"
                                        style="padding: 8px 10px; border: 1.5px solid #ccc; border-radius: 8px; font-size: 13px; width: 100%; box-sizing: border-box;">
                                </div>
                                <div>
                                    <label style="display: block; font-size: 11px; font-weight: 700; color: #059669; margin-bottom: 3px;">🟢 Entrada (HH:MM):</label>
                                    <input type="time" id="al-edit-in-${item.id}" value="${item.checkInTime || ''}"
                                        oninput="window.calcEditTimes('${item.id}', 'in')" onchange="window.calcEditTimes('${item.id}', 'in')"
                                        style="padding: 8px 10px; border: 1.5px solid #10b981; border-radius: 8px; font-size: 13px; width: 100%; box-sizing: border-box; font-weight: bold;">
                                </div>
                                <div>
                                    <label style="display: block; font-size: 11px; font-weight: 700; color: #dc2626; margin-bottom: 3px;">🔴 Saída (HH:MM):</label>
                                    <input type="time" id="al-edit-out-${item.id}" value="${item.checkOutTime || ''}"
                                        oninput="window.calcEditTimes('${item.id}', 'out')" onchange="window.calcEditTimes('${item.id}', 'out')"
                                        style="padding: 8px 10px; border: 1.5px solid #ef4444; border-radius: 8px; font-size: 13px; width: 100%; box-sizing: border-box; font-weight: bold;">
                                </div>
                                <div>
                                    <label style="display: block; font-size: 11px; font-weight: 700; color: #7c3aed; margin-bottom: 3px;">⏱️ Horas Totais:</label>
                                    <input type="text" id="al-edit-hours-${item.id}" value="${item.hours ? item.hours.toString().replace('.', ',') : ''}" placeholder="Ex: 4,5"
                                        oninput="window.onEditHoursInput('${item.id}')"
                                        style="padding: 8px 10px; border: 1.5px solid #8b5cf6; border-radius: 8px; font-size: 13px; width: 100%; box-sizing: border-box; font-weight: bold;">
                                </div>
                                <div>
                                    <label style="display: block; font-size: 11px; font-weight: 700; color: #0284c7; margin-bottom: 3px;">💶 Ajuste €:</label>
                                    <input type="text" id="al-edit-money-${item.id}" value="${item.extraMoney ? item.extraMoney.toString().replace('.', ',') : ''}" placeholder="Ex: 10 ou -5"
                                        style="padding: 8px 10px; border: 1.5px solid #ccc; border-radius: 8px; font-size: 13px; width: 100%; box-sizing: border-box;">
                                </div>
                            </div>
                            <div style="margin-bottom: 12px;">
                                <label style="display: block; font-size: 11px; font-weight: 700; color: #555; margin-bottom: 3px;">📝 Notas / Descrição:</label>
                                <input type="text" id="al-edit-note-${item.id}" value="${item.note || ''}" placeholder="Notas sobre este dia"
                                    style="padding: 8px 12px; border: 1.5px solid #ccc; border-radius: 8px; font-size: 13px; width: 100%; box-sizing: border-box;">
                            </div>
                            <div style="display: flex; gap: 8px;">
                                <button onclick="window.saveWorkEntry('${item.id}')"
                                    style="padding: 8px 18px; font-size: 13px; cursor: pointer; border-radius: 8px; border: none; background: linear-gradient(135deg, #10b981, #059669); color: white; font-weight: bold; box-shadow: 0 2px 6px rgba(16,185,129,0.3);">
                                    💾 Guardar Alterações
                                </button>
                                <button onclick="window.cancelEditWork()"
                                    style="padding: 8px 14px; font-size: 13px; cursor: pointer; border-radius: 8px; border: 1px solid #ccc; background: #f8f9fa; color: #555;">
                                    Cancelar
                                </button>
                            </div>
                        </div>
                    `;
                } else {
                    const timeRangeStr = formatWorkTimeRangeStr(item, false);
                    const cardStyle = isHostEdited
                        ? 'border: 2px solid #f59e0b; border-left: 6px solid #d97706; background: linear-gradient(135deg, rgba(245,158,11,0.12), rgba(234,88,12,0.05)); box-shadow: 0 4px 12px rgba(217,119,6,0.14);'
                        : (isWorkerEntry
                            ? 'border: 2px solid #10b981; border-left: 6px solid #10b981; background: linear-gradient(135deg, rgba(16,185,129,0.08), rgba(6,182,212,0.04)); box-shadow: 0 4px 12px rgba(16,185,129,0.12);'
                            : 'border: 1px solid rgba(0,0,0,0.1); border-radius: 14px; background: rgba(255,255,255,0.85); box-shadow: 0 2px 6px rgba(0,0,0,0.02);');

                    html += `
                        <div style="${cardStyle} border-radius: 14px; padding: 14px 18px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
                            <div>
                                <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
                                    <strong style="font-size: 15px; color: #111;">📅 ${capitalizedDay}</strong>
                                    ${isHostEdited ? `
                                        <span style="background: linear-gradient(135deg, #c2410c, #b45309); color: #ffffff; padding: 2px 10px; border-radius: 8px; font-size: 11px; font-weight: 800; display: inline-flex; align-items: center; gap: 4px; box-shadow: 0 2px 6px rgba(180,83,9,0.3);">
                                            ✏️ Mudada pelo host ${timeRangeStr}
                                        </span>
                                    ` : (isWorkerEntry ? `
                                        <span style="background: linear-gradient(135deg, #10b981, #059669); color: white; padding: 2px 10px; border-radius: 8px; font-size: 11px; font-weight: 800; display: inline-flex; align-items: center; gap: 4px; box-shadow: 0 2px 6px rgba(16,185,129,0.3);">
                                            👤 Marcado pela Ajudante ${timeRangeStr}
                                        </span>
                                    ` : (timeRangeStr ? `
                                        <span style="background: rgba(16,185,129,0.12); color: #047857; padding: 2px 8px; border-radius: 8px; font-size: 11px; font-weight: 800; display: inline-flex; align-items: center; gap: 4px;">
                                            ⏱️ ${timeRangeStr}
                                        </span>
                                    ` : ''))}
                                    ${item.hours ? `
                                        <span style="background: rgba(139,92,246,0.12); color: #7c3aed; font-weight: 800; padding: 2px 10px; border-radius: 12px; font-size: 13px;">
                                            ⏱️ ${item.hours.toString().replace('.', ',')} h
                                        </span>
                                    ` : ''}
                                    ${item.extraMoney ? `
                                        <span style="background: rgba(2,132,199,0.12); color: #0284c7; font-weight: 800; padding: 2px 10px; border-radius: 12px; font-size: 13px;">
                                            💶 ${item.extraMoney > 0 ? '+' : ''}${item.extraMoney.toString().replace('.', ',')} €
                                        </span>
                                    ` : ''}
                                    <span style="font-size: 14px; font-weight: 800; color: ${itemAmount >= 0 ? '#059669' : '#dc2626'};">
                                        = ${formattedItemAmount}
                                    </span>
                                </div>
                                ${item.note ? `<div style="font-size: 12px; color: #666; margin-top: 4px; font-style: italic;">📝 ${item.note}</div>` : ''}
                            </div>
                            <div style="display: flex; gap: 6px;">
                                <button onclick="window.startEditWork('${item.id}')" title="Corrigir valores deste registo"
                                    style="padding: 6px 12px; font-size: 12px; cursor: pointer; border-radius: 8px; border: 1px solid #6c757d; background: transparent; color: #495057; font-weight: bold;">
                                    ✏️ Corrigir
                                </button>
                                <button onclick="window.deleteWorkEntry('${item.id}')" title="Apagar este registo"
                                    style="padding: 6px 12px; font-size: 12px; cursor: pointer; border-radius: 8px; border: 1px solid #dc3545; background: transparent; color: #dc3545; font-weight: bold;">
                                    🗑️ Apagar
                                </button>
                            </div>
                        </div>
                    `;
                }
            });
            html += `</div>`;
        }
    } else if (paymentsActiveTab === 'bolt') {
        // ═══════════════════════════════════════════════
        // TAB 2: BOLT A PAGAR
        // ═══════════════════════════════════════════════
        html += `
            <!-- Formulário de Registar Bolt (Admin) -->
            <div style="border: 2px solid #0284c7; border-radius: 16px; padding: 20px; margin-bottom: 26px; background: rgba(2,132,199,0.03); box-shadow: 0 4px 15px rgba(2,132,199,0.06);">
                <div style="font-size: 16px; font-weight: bold; color: #0369a1; margin-bottom: 12px; display: flex; align-items: center; gap: 8px;">
                    <span>🚗 Registar Gasto de Bolt / Transporte</span>
                </div>
                <div style="display: flex; gap: 12px; align-items: flex-end; flex-wrap: wrap;">
                    <div>
                        <label style="display: block; font-size: 12px; font-weight: 700; margin-bottom: 5px; color: #444;">📅 Data:</label>
                        <input type="date" id="al-bolt-date-input" value="${todayStr}"
                            style="padding: 10px 14px; border: 1.5px solid #ccc; border-radius: 10px; font-size: 14px; cursor: pointer;">
                    </div>
                    <div>
                        <label style="display: block; font-size: 12px; font-weight: 700; margin-bottom: 5px; color: #444;">💶 Valor em € (ex: 8,50):</label>
                        <input type="text" id="al-bolt-amount-input" placeholder="Ex: 8,50"
                            onkeydown="if(event.key==='Enter') window.addBoltEntry()"
                            style="padding: 10px 14px; border: 2px solid #0284c7; border-radius: 10px; font-size: 14px; width: 140px; font-weight: bold; color: #0369a1;">
                    </div>
                    <div style="flex-grow: 1; min-width: 180px;">
                        <label style="display: block; font-size: 12px; font-weight: 700; margin-bottom: 5px; color: #444;">📝 Trajeto / Notas (opcional):</label>
                        <input type="text" id="al-bolt-note-input" placeholder="Ex: Impasse -> Achada"
                            onkeydown="if(event.key==='Enter') window.addBoltEntry()"
                            style="padding: 10px 14px; border: 1.5px solid #ccc; border-radius: 10px; font-size: 14px; width: 100%; box-sizing: border-box;">
                    </div>
                    <div>
                        <button onclick="window.addBoltEntry()"
                            style="padding: 10px 22px; font-size: 14px; cursor: pointer; border-radius: 10px; border: none; background: linear-gradient(135deg, #0284c7, #0369a1); color: white; font-weight: bold; box-shadow: 0 4px 14px rgba(2,132,199,0.35);">
                            ➕ Adicionar Bolt
                        </button>
                    </div>
                </div>
            </div>

            <!-- Barra de Ações: Já Paguei Bolt -->
            ${pendingBoltList.length > 0 ? `
                <div style="margin-bottom: 22px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; background: rgba(2,132,199,0.06); border: 1.5px dashed #0284c7; border-radius: 14px; padding: 16px 18px;">
                    <div>
                        <strong style="font-size: 15px; color: #0369a1;">🚗 Liquidação de Bolt (Até ao dia 31 do último mês)</strong>
                        <div style="font-size: 12px; color: #555;">
                            ${pendingBoltPayable.length > 0
                                ? `Liquidará <strong>${pendingBoltPayable.length}</strong> viagem(ns) até ao dia 31 inclusive (<strong>${formattedPendingBoltPayable}</strong>).${pendingBoltCurrentMonth.length > 0 ? ` <em>(${pendingBoltCurrentMonth.length} viagem(ns) deste mês continuarão pendentes)</em>` : ''}`
                                : `As ${pendingBoltList.length} viagem(ns) pendentes pertencem ao mês atual (não são liquidadas agora).`
                            }
                        </div>
                    </div>
                    <div style="display: flex; gap: 8px; flex-wrap: wrap; align-items: center;">
                        <button onclick="window.settleAllBolt()"
                            style="padding: 10px 18px; font-size: 13px; cursor: pointer; border-radius: 10px; border: none; background: ${pendingBoltPayable.length > 0 ? 'linear-gradient(135deg, #0284c7, #0369a1)' : '#94a3b8'}; color: white; font-weight: bold; box-shadow: 0 3px 10px rgba(2,132,199,0.3); display: inline-flex; align-items: center; gap: 6px;">
                            <span>✓ Já Paguei Bolt</span>
                            <span style="background: rgba(255,255,255,0.25); padding: 2px 7px; border-radius: 8px; font-size: 12px;">${pendingBoltPayable.length > 0 ? formattedPendingBoltPayable : formattedPendingBolt}</span>
                        </button>
                    </div>
                </div>
            ` : ''}

            <h2 style="font-size: 19px; margin: 0 0 14px 0; color: #333;">🚗 Viagens de Bolt Acumuladas (Por Pagar)</h2>
        `;

        if (pendingBoltList.length === 0) {
            html += `
                <div style="text-align: center; padding: 40px 20px; border: 2px dashed rgba(0,0,0,0.1); border-radius: 16px; background: rgba(255,255,255,0.4); margin-bottom: 25px;">
                    <span style="font-size: 42px;">🚗</span>
                    <div style="font-size: 16px; font-weight: bold; margin-top: 8px; color: #333;">Sem viagens de Bolt pendentes de pagamento!</div>
                    <div style="font-size: 13px; color: #666; margin-top: 4px;">Podes registar novos valores de Bolt no formulário acima.</div>
                </div>
            `;
        } else {
            html += `<div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 25px;">`;
            pendingBoltList.forEach(item => {
                const isEditing = editingBoltId === item.id;
                const d = parseDateKey(item.dateKey);
                const dayLabel = d.toLocaleDateString("pt-PT", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
                const capitalizedDay = dayLabel.charAt(0).toUpperCase() + dayLabel.slice(1);
                const itemAmount = parseFloat(item.amount) || 0;
                const formattedItemAmount = itemAmount.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' });
                const cInfo = getBoltColorInfo(itemAmount);

                if (isEditing) {
                    html += `
                        <div style="border: 2px solid #0284c7; border-radius: 14px; padding: 16px 18px; background: #fff; box-shadow: 0 4px 15px rgba(2,132,199,0.15);">
                            <div style="font-size: 14px; font-weight: bold; color: #0369a1; margin-bottom: 12px;">
                                ✏️ Editar Viagem de Bolt
                            </div>
                            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 10px; margin-bottom: 12px;">
                                <div>
                                    <label style="display: block; font-size: 11px; font-weight: 700; color: #555; margin-bottom: 3px;">📅 Data:</label>
                                    <input type="date" id="al-edit-bolt-date-${item.id}" value="${item.dateKey}"
                                        style="padding: 8px 10px; border: 1.5px solid #ccc; border-radius: 8px; font-size: 13px; width: 100%; box-sizing: border-box;">
                                </div>
                                <div>
                                    <label style="display: block; font-size: 11px; font-weight: 700; color: #0284c7; margin-bottom: 3px;">💶 Valor em €:</label>
                                    <input type="text" id="al-edit-bolt-amount-${item.id}" value="${item.amount ? item.amount.toString().replace('.', ',') : ''}"
                                        style="padding: 8px 10px; border: 2px solid #0284c7; border-radius: 8px; font-size: 13px; width: 100%; box-sizing: border-box; font-weight: bold; color: #0369a1;">
                                </div>
                                <div style="grid-column: 1 / -1;">
                                    <label style="display: block; font-size: 11px; font-weight: 700; color: #555; margin-bottom: 3px;">📝 Trajeto / Notas:</label>
                                    <input type="text" id="al-edit-bolt-note-${item.id}" value="${item.note || ''}" placeholder="Ex: Impasse -> Achada"
                                        style="padding: 8px 12px; border: 1.5px solid #ccc; border-radius: 8px; font-size: 13px; width: 100%; box-sizing: border-box;">
                                </div>
                            </div>
                            <div style="display: flex; gap: 8px;">
                                <button onclick="window.saveBoltEntry('${item.id}')"
                                    style="padding: 8px 18px; font-size: 13px; cursor: pointer; border-radius: 8px; border: none; background: linear-gradient(135deg, #10b981, #059669); color: white; font-weight: bold; box-shadow: 0 2px 6px rgba(16,185,129,0.3);">
                                    💾 Guardar Alterações
                                </button>
                                <button onclick="window.cancelEditBolt()"
                                    style="padding: 8px 14px; font-size: 13px; cursor: pointer; border-radius: 8px; border: 1px solid #ccc; background: #f8f9fa; color: #555;">
                                    Cancelar
                                </button>
                            </div>
                        </div>
                    `;
                } else {
                    html += `
                        <div style="background: ${cInfo.bgColor}; border: 2px solid ${cInfo.borderColor}; border-radius: 14px; padding: 14px 18px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; box-shadow: 0 2px 6px rgba(0,0,0,0.02);">
                            <div>
                                <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                                    <strong style="font-size: 15px; color: ${cInfo.textColor};">📅 ${capitalizedDay}</strong>
                                    <span style="background: ${cInfo.badgeBg}; color: ${cInfo.badgeColor}; padding: 2px 10px; border-radius: 8px; font-size: 11px; font-weight: 800; display: inline-flex; align-items: center; gap: 4px;">
                                        🚗 Bolt
                                    </span>
                                    ${item.byWorker ? `
                                        <span style="background: linear-gradient(135deg, #10b981, #059669); color: white; padding: 2px 10px; border-radius: 8px; font-size: 11px; font-weight: 800;">
                                            👤 Marcado pela Ajudante
                                        </span>
                                    ` : ''}
                                </div>
                                ${item.note ? `<div style="font-size: 12px; color: #555; margin-top: 4px; font-style: italic;">📝 ${item.note}</div>` : ''}
                            </div>
                            <div style="display: flex; align-items: center; gap: 12px;">
                                <div style="font-size: 20px; font-weight: 900; color: ${cInfo.textColor};">
                                    ${formattedItemAmount}
                                </div>
                                <div style="display: flex; gap: 6px;">
                                    <button onclick="window.startEditBolt('${item.id}')" title="Corrigir este registo de Bolt"
                                        style="padding: 6px 12px; font-size: 12px; cursor: pointer; border-radius: 8px; border: 1px solid #6c757d; background: #fff; color: #495057; font-weight: bold;">
                                        ✏️ Corrigir
                                    </button>
                                    <button onclick="window.deleteBoltEntry('${item.id}')" title="Apagar este registo"
                                        style="padding: 6px 12px; font-size: 12px; cursor: pointer; border-radius: 8px; border: 1px solid #dc3545; background: #fff; color: #dc3545; font-weight: bold;">
                                        🗑️ Apagar
                                    </button>
                                </div>
                            </div>
                        </div>
                    `;
                }
            });
            html += `</div>`;
        }
    } else if (paymentsActiveTab === 'hours_history') {
        // ═══════════════════════════════════════════════
        // TAB 3: HISTÓRICO DE HORAS LIQUIDADAS
        // ═══════════════════════════════════════════════
        html += `<h2 style="font-size: 19px; margin: 0 0 14px 0; color: #333;">📜 Histórico de Pagamentos de Horas</h2>`;

        if (settlementsList.length === 0) {
            html += `
                <div style="text-align: center; padding: 40px 20px; border: 2px dashed rgba(0,0,0,0.1); border-radius: 16px; background: rgba(255,255,255,0.4); margin-bottom: 25px;">
                    <span style="font-size: 42px;">📜</span>
                    <div style="font-size: 16px; font-weight: bold; margin-top: 8px; color: #333;">Ainda não foram arquivados pagamentos de horas.</div>
                    <div style="font-size: 13px; color: #666; margin-top: 4px;">Quando clicares em "Já Paguei Horas", o grupo liquidado aparecerá aqui.</div>
                </div>
            `;
        } else {
            html += `<div style="display: flex; flex-direction: column; gap: 18px; margin-bottom: 25px;">`;
            settlementsList.forEach(settle => {
                const sDate = parseDateKey(settle.settledDate);
                const sDateLabel = sDate.toLocaleDateString("pt-PT", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
                const sCapitalized = sDateLabel.charAt(0).toUpperCase() + sDateLabel.slice(1);
                const formattedSettleAmount = (parseFloat(settle.totalAmount) || 0).toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' });
                const formattedSettleHours = (settle.totalHours || 0).toString().replace('.', ',');
                const items = settle.items || [];

                let itemsRowsHtml = '';
                items.forEach(it => {
                    const itDate = parseDateKey(it.dateKey);
                    const itDateLabel = itDate.toLocaleDateString("pt-PT", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
                    const itHoursVal = parseFloat(it.hours) || 0;
                    const itMoneyVal = parseFloat(it.extraMoney) || 0;
                    const itAmountVal = it.amount !== undefined && !isNaN(it.amount)
                        ? it.amount
                        : ((itHoursVal * (settle.rate || 11)) + itMoneyVal);
                    const itAmount = itAmountVal.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' });

                    let itDetailTag = '';
                    if (itHoursVal !== 0 && itMoneyVal !== 0) {
                        const hStr = itHoursVal.toString().replace('.', ',');
                        const mStr = (itMoneyVal > 0 ? `+` : ``) + itMoneyVal.toString().replace('.', ',') + ` €`;
                        itDetailTag = `<span style="font-weight: 600; color: #7c3aed;">${hStr} h (${mStr})</span>`;
                    } else if (itHoursVal !== 0) {
                        const hStr = itHoursVal.toString().replace('.', ',');
                        itDetailTag = `<span style="font-weight: 600; color: #7c3aed;">${hStr} h</span>`;
                    } else {
                        const mStr = (itMoneyVal > 0 ? `+` : ``) + itMoneyVal.toString().replace('.', ',') + ` €`;
                        itDetailTag = `<span style="font-weight: 600; color: #0284c7;">Ajuste (${mStr})</span>`;
                    }

                    const itHostEdited = isWorkerWorkEntry(it) && isWorkEditedByHost(it);
                    const itRange = formatWorkTimeRangeStr(it, false);
                    itemsRowsHtml += `
                        <div style="display: flex; justify-content: space-between; align-items: center; padding: 6px 0; border-bottom: 1px solid rgba(0,0,0,0.05); font-size: 13px; flex-wrap: wrap; gap: 6px;">
                            <div>
                                <span>📅 ${itDateLabel}</span>
                                ${itHostEdited ? `<span style="background: linear-gradient(135deg, #c2410c, #b45309); color: #fff; font-size: 10px; font-weight: 800; padding: 2px 6px; border-radius: 6px; margin-left: 6px;">✏️ Mudada pelo host${itRange ? ` ${itRange}` : ''}</span>` : ''}
                                ${it.note ? `<span style="color: #666; font-size: 12px; margin-left: 8px;">(${it.note})</span>` : ''}
                            </div>
                            <div style="display: flex; gap: 14px; align-items: center;">
                                ${itDetailTag}
                                <strong style="color: ${itAmountVal >= 0 ? '#059669' : '#dc2626'};">${itAmount}</strong>
                            </div>
                        </div>
                    `;
                });

                html += `
                    <div style="border: 1.5px solid rgba(16,185,129,0.4); border-radius: 16px; padding: 18px; background: rgba(255,255,255,0.9); box-shadow: 0 4px 14px rgba(16,185,129,0.06); border-left: 6px solid #10b981;">
                        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 12px;">
                            <div>
                                <div style="display: flex; align-items: center; gap: 8px;">
                                    <span style="background: #10b981; color: white; padding: 2px 8px; border-radius: 8px; font-size: 12px; font-weight: bold;">PAGO</span>
                                    <strong style="font-size: 16px; color: #111;">💰 Pagamento de ${sCapitalized}</strong>
                                </div>
                                <div style="font-size: 13px; color: #666; margin-top: 3px;">
                                    Total pago: <strong style="color: #059669; font-size: 15px;">${formattedSettleAmount}</strong> • <strong>${formattedSettleHours}</strong> horas (${items.length} dia${items.length !== 1 ? 's' : ''})
                                </div>
                            </div>
                            <div style="display: flex; gap: 6px;">
                                <button onclick="window.reopenSettlement('${settle.id}')" title="Reabrir este pagamento e devolver os dias para as horas a pagar"
                                    style="padding: 6px 12px; font-size: 12px; cursor: pointer; border-radius: 8px; border: 1px solid #7c3aed; background: rgba(124,58,237,0.08); color: #7c3aed; font-weight: bold;">
                                    ↩️ Reabrir Horas
                                </button>
                                <button onclick="window.deleteSettlement('${settle.id}')" title="Remover este registo histórico"
                                    style="padding: 6px 12px; font-size: 12px; cursor: pointer; border-radius: 8px; border: 1px solid #dc3545; background: transparent; color: #dc3545; font-weight: bold;">
                                    🗑️ Apagar
                                </button>
                            </div>
                        </div>

                        <div style="background: rgba(0,0,0,0.02); border: 1px solid rgba(0,0,0,0.06); border-radius: 12px; padding: 12px 14px; margin-top: 10px;">
                            <div style="font-size: 12px; font-weight: 700; text-transform: uppercase; color: #555; margin-bottom: 6px; letter-spacing: 0.5px;">Dias incluídos neste pagamento:</div>
                            ${itemsRowsHtml}
                        </div>
                    </div>
                `;
            });
            html += `</div>`;
        }
    } else if (paymentsActiveTab === 'bolt_history') {
        // ═══════════════════════════════════════════════
        // TAB 4: HISTÓRICO DE BOLT LIQUIDADO
        // ═══════════════════════════════════════════════
        html += `<h2 style="font-size: 19px; margin: 0 0 14px 0; color: #0284c7;">🚗 Histórico de Pagamentos de Bolt</h2>`;

        if (settledBoltList.length === 0) {
            html += `
                <div style="text-align: center; padding: 40px 20px; border: 2px dashed rgba(0,0,0,0.1); border-radius: 16px; background: rgba(255,255,255,0.4); margin-bottom: 25px;">
                    <span style="font-size: 42px;">🚗</span>
                    <div style="font-size: 16px; font-weight: bold; margin-top: 8px; color: #333;">Ainda não foram arquivados pagamentos de Bolt.</div>
                    <div style="font-size: 13px; color: #666; margin-top: 4px;">Quando clicares em "Já Paguei Todos os Bolt", o lote liquidado aparecerá aqui.</div>
                </div>
            `;
        } else {
            html += `<div style="display: flex; flex-direction: column; gap: 18px; margin-bottom: 25px;">`;
            settledBoltList.forEach(settle => {
                const sDate = parseDateKey(settle.settledDate);
                const sDateLabel = sDate.toLocaleDateString("pt-PT", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
                const sCapitalized = sDateLabel.charAt(0).toUpperCase() + sDateLabel.slice(1);
                const formattedSettleAmount = (parseFloat(settle.totalAmount) || 0).toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' });
                const items = settle.items || [];

                let itemsRowsHtml = '';
                items.forEach(it => {
                    const cInfo = getBoltColorInfo(it.amount);
                    const itDate = parseDateKey(it.dateKey);
                    const itDateLabel = itDate.toLocaleDateString("pt-PT", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
                    const itAmountVal = parseFloat(it.amount) || 0;
                    const itAmount = itAmountVal.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' });

                    itemsRowsHtml += `
                        <div style="display: flex; justify-content: space-between; align-items: center; padding: 7px 0; border-bottom: 1px solid rgba(0,0,0,0.05); font-size: 13px;">
                            <div>
                                <span>📅 ${itDateLabel}</span>
                                <span style="display: inline-block; font-size: 10px; font-weight: 800; padding: 1px 6px; border-radius: 4px; background: ${cInfo.badgeBg}; color: ${cInfo.badgeColor}; margin-left: 6px;">
                                    🚗 Bolt
                                </span>
                                ${it.note ? `<span style="color: #666; font-size: 12px; margin-left: 8px;">(${it.note})</span>` : ''}
                            </div>
                            <strong style="color: ${cInfo.textColor};">${itAmount}</strong>
                        </div>
                    `;
                });

                html += `
                    <div style="border: 1.5px solid rgba(2,132,199,0.4); border-radius: 16px; padding: 18px; background: rgba(255,255,255,0.9); box-shadow: 0 4px 14px rgba(2,132,199,0.06); border-left: 6px solid #0284c7;">
                        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 12px;">
                            <div>
                                <div style="display: flex; align-items: center; gap: 8px;">
                                    <span style="background: #0284c7; color: white; padding: 2px 8px; border-radius: 8px; font-size: 12px; font-weight: bold;">PAGO</span>
                                    <strong style="font-size: 16px; color: #111;">🚗 Pagamento de Bolt de ${sCapitalized}</strong>
                                </div>
                                <div style="font-size: 13px; color: #666; margin-top: 3px;">
                                    Total pago: <strong style="color: #0284c7; font-size: 15px;">${formattedSettleAmount}</strong> • (${items.length} viagem${items.length !== 1 ? 'ns' : ''})
                                </div>
                            </div>
                            <div style="display: flex; gap: 6px;">
                                <button onclick="window.reopenBoltSettlement('${settle.id}')" title="Reabrir este lote e devolver as viagens para o Bolt pendente"
                                    style="padding: 6px 12px; font-size: 12px; cursor: pointer; border-radius: 8px; border: 1px solid #0284c7; background: rgba(2,132,199,0.08); color: #0284c7; font-weight: bold;">
                                    ↩️ Reabrir Bolt
                                </button>
                                <button onclick="window.deleteBoltSettlement('${settle.id}')" title="Remover este registo histórico"
                                    style="padding: 6px 12px; font-size: 12px; cursor: pointer; border-radius: 8px; border: 1px solid #dc3545; background: transparent; color: #dc3545; font-weight: bold;">
                                    🗑️ Apagar
                                </button>
                            </div>
                        </div>

                        <div style="background: rgba(0,0,0,0.02); border: 1px solid rgba(0,0,0,0.06); border-radius: 12px; padding: 12px 14px; margin-top: 10px;">
                            <div style="font-size: 12px; font-weight: 700; text-transform: uppercase; color: #555; margin-bottom: 6px; letter-spacing: 0.5px;">Viagens incluídas neste pagamento:</div>
                            ${itemsRowsHtml}
                        </div>
                    </div>
                `;
            });
            html += `</div>`;
        }
    }

    result.innerHTML = html;
}

// ══════════════════════════════════════════════════
// VISTA DEDICADA PARA AJUDANTE / TRABALHADOR (ES / PT) 🇪🇸🇵🇹
// ══════════════════════════════════════════════════
let workerLanguage = "es";
try {
    const savedWorkerLang = localStorage.getItem("al_worker_lang");
    if (savedWorkerLang === "pt" || savedWorkerLang === "es") {
        workerLanguage = savedWorkerLang;
    }
} catch(e) {}

window.setWorkerLanguage = function(lang) {
    workerLanguage = (lang === "pt") ? "pt" : "es";
    try {
        localStorage.setItem("al_worker_lang", workerLanguage);
    } catch(e) {}
    showWorkerView();
};

let showWorkerPaymentsHistory = false;
window.toggleWorkerPaymentsTab = function(historyMode) {
    showWorkerPaymentsHistory = !!historyMode;
    showWorkerView();
};

let showCheckInOptions = false;
let showCheckOutOptions = false;

window.toggleCheckInOptions = function(event) {
    if (event) event.stopPropagation();
    showCheckInOptions = !showCheckInOptions;
    showCheckOutOptions = false;
    showWorkerView();
};

window.toggleCheckOutOptions = function(event) {
    if (event) event.stopPropagation();
    showCheckOutOptions = !showCheckOutOptions;
    showCheckInOptions = false;
    showWorkerView();
};

window.recordWorkerCheckIn = async function(minutesAgo) {
    const isEs = workerLanguage === "es";
    const targetMs = Date.now() - (minutesAgo * 60 * 1000);
    const targetDate = new Date(targetMs);
    const timeStr = targetDate.toLocaleTimeString(isEs ? "es-ES" : "pt-PT", { hour: "2-digit", minute: "2-digit" });
    
    const msg = isEs
        ? `¿Confirmas que deseas empezar el día a las ${timeStr}?`
        : `Confirmas que queres começar o dia às ${timeStr}?`;
    
    if (!confirm(msg)) return;

    const today = new Date();
    today.setHours(0,0,0,0);
    const todayStr = formatDateKey(today);

    if (!cloudHistory["_timeclock"] || typeof cloudHistory["_timeclock"] !== 'object') {
        cloudHistory["_timeclock"] = {};
    }

    cloudHistory["_timeclock"][todayStr] = {
        status: "in_progress",
        inTime: timeStr,
        inTimestamp: targetMs,
        dateKey: todayStr
    };

    showCheckInOptions = false;
    try { localStorage.setItem("al_cloud_history_backup", JSON.stringify(cloudHistory)); } catch(e) {}
    showWorkerView();
    if (historyLoadedOk) await saveToCloudHistory(cloudHistory);
};

window.recordWorkerCheckOut = async function(minutesAgo) {
    const isEs = workerLanguage === "es";
    const today = new Date();
    today.setHours(0,0,0,0);
    const todayStr = formatDateKey(today);

    const shift = (cloudHistory["_timeclock"] && cloudHistory["_timeclock"][todayStr]) ? cloudHistory["_timeclock"][todayStr] : null;
    if (!shift || !shift.inTimestamp) {
        alert(isEs ? "Error: No se encontró la hora de entrada." : "Erro: Não foi encontrada a hora de entrada.");
        return;
    }

    const outMs = Date.now() - (minutesAgo * 60 * 1000);
    const outDate = new Date(outMs);
    const outTimeStr = outDate.toLocaleTimeString(isEs ? "es-ES" : "pt-PT", { hour: "2-digit", minute: "2-digit" });

    const diffMs = outMs - shift.inTimestamp;
    if (diffMs <= 0) {
        alert(isEs ? "La hora de salida no puede ser anterior a la hora de entrada." : "A hora de saída não pode ser anterior à hora de entrada.");
        return;
    }

    const diffMinutes = diffMs / (60 * 1000);
    const hours = Math.round((diffMinutes / 60) * 100) / 100;
    const hoursFormatted = hours.toString().replace('.', ',');
    const totalAmount = Math.round(hours * 11 * 100) / 100;
    const amountFormatted = totalAmount.toLocaleString(isEs ? 'es-ES' : 'pt-PT', { style: 'currency', currency: 'EUR' });

    const msg = isEs
        ? `¿Confirmas que deseas finalizar el día a las ${outTimeStr}?\n\n⏱️ Total: ${hoursFormatted} horas\n💰 Importe calculado: ${amountFormatted}`
        : `Confirmas que queres finalizar o dia às ${outTimeStr}?\n\n⏱️ Total: ${hoursFormatted} horas\n💰 Valor calculado: ${amountFormatted}`;

    if (!confirm(msg)) return;

    // Recarrega payroll mais fresco da cloud antes de alterar, para preservar liquidações feitas pelo admin
    try {
        const freshRes = await fetchWithTimeout(`${WORKER_BASE_URL}?action=getHistory`, {}, 5000);
        if (freshRes.ok) {
            const freshData = await freshRes.json();
            const freshHist = typeof freshData === 'string' ? JSON.parse(freshData) : freshData;
            if (freshHist && typeof freshHist === 'object') {
                if (freshHist["_payroll"]) cloudHistory["_payroll"] = freshHist["_payroll"];
                if (freshHist["_bolt"]) cloudHistory["_bolt"] = freshHist["_bolt"];
            }
        }
    } catch(e) {}

    const pData = getPayrollData();
    const newWorkId = "work_" + Date.now() + "_" + Math.random().toString(36).substring(2, 7);
    const newWorkEntry = {
        id: newWorkId,
        dateKey: todayStr,
        hours: hours,
        extraMoney: 0,
        rate: 11,
        amount: totalAmount,
        note: isEs ? `Registrado por la ayudante (${shift.inTime} - ${outTimeStr})` : `Registado pela ajudante (${shift.inTime} - ${outTimeStr})`,
        byWorker: true,
        checkInTime: shift.inTime,
        checkOutTime: outTimeStr,
        createdAt: new Date().toISOString()
    };

    pData.pendingWork.push(newWorkEntry);
    pData.pendingWork.sort((a, b) => b.dateKey.localeCompare(a.dateKey));

    cloudHistory["_timeclock"][todayStr] = {
        status: "completed",
        inTime: shift.inTime,
        outTime: outTimeStr,
        hours: hours,
        amount: totalAmount,
        workId: newWorkId,
        dateKey: todayStr
    };

    showCheckOutOptions = false;
    try { localStorage.setItem("al_cloud_history_backup", JSON.stringify(cloudHistory)); } catch(e) {}
    showWorkerView();
    if (historyLoadedOk) await saveToCloudHistory(cloudHistory);
};

window.resetWorkerShift = async function() {
    const isEs = workerLanguage === "es";
    const today = new Date();
    today.setHours(0,0,0,0);
    const todayStr = formatDateKey(today);

    const msg = isEs
        ? "¿Deseas reiniciar o corregir el registro de horario de hoy?"
        : "Queres reiniciar ou corrigir o registo de horário de hoje?";
    
    if (!confirm(msg)) return;

    if (cloudHistory["_timeclock"] && cloudHistory["_timeclock"][todayStr]) {
        const shift = cloudHistory["_timeclock"][todayStr];
        if (shift.workId) {
            const pData = getPayrollData();
            pData.pendingWork = pData.pendingWork.filter(w => w.id !== shift.workId);
        }
        delete cloudHistory["_timeclock"][todayStr];
    }

    showCheckInOptions = false;
    showCheckOutOptions = false;
    try { localStorage.setItem("al_cloud_history_backup", JSON.stringify(cloudHistory)); } catch(e) {}
    showWorkerView();
    if (historyLoadedOk) await saveToCloudHistory(cloudHistory);
};

// ══════════════════════════════════════════════════
// CALENDÁRIO GERAL DE ESTADIAS (TIMELINE 1 ANO TRÁS / 1 ANO FRENTE)
// ══════════════════════════════════════════════════

let calendarSelectedHouse = "all";
const CALENDAR_DAYS_PAST = 365;
const CALENDAR_DAYS_FUTURE = 365;
const CALENDAR_TOTAL_DAYS = CALENDAR_DAYS_PAST + CALENDAR_DAYS_FUTURE + 1; // 731 dias
const CALENDAR_COL_WIDTH = 50;

window.toggleRoomHouseFilter = function(houseKey) {
    if (calendarSelectedHouse === houseKey) {
        calendarSelectedHouse = "all";
    } else {
        calendarSelectedHouse = houseKey;
    }
    renderCurrentView();
};

window.calendarGoToday = function() {
    window.scrollTimelineToToday(false);
};

function hkBuildTimelineIndex() {
    const snap = hostkitSnapshot;
    if (!snap || typeof snap !== "object") return null;
    const reservations = Array.isArray(snap.reservations) ? snap.reservations : [];
    const emails = Array.isArray(snap.emails) ? snap.emails : [];
    const byCode = {};
    const byRoom = {};
    const emailByCode = {};

    reservations.forEach(r => {
        if (!r) return;
        const code = String(r.rcode || "").trim().toUpperCase();
        if (code) byCode[code] = r;
        const prop = String(r.property_name || "").trim();
        if (prop) {
            if (!byRoom[prop]) byRoom[prop] = [];
            byRoom[prop].push(r);
        }
    });

    emails.forEach(em => {
        if (!em || !em.rcode) return;
        const code = String(em.rcode || "").trim().toUpperCase();
        if (!code) return;
        const prev = emailByCode[code];
        const emTs = String(em.received_at_lisbon || "");
        const prevTs = prev ? String(prev.received_at_lisbon || "") : "";
        if (!prev || emTs >= prevTs) {
            emailByCode[code] = em;
        }
    });

    return {
        generatedAt: snap.generated_at_lisbon || "",
        byCode,
        byRoom,
        emailByCode
    };
}

function hkVerifyTimelineReservation(r, hkIndex) {
    const ciStr = formatDateKey(r.checkIn);
    const coStr = formatDateKey(r.checkOut);
    const calNights = Math.max(1, Math.round((r.checkOut.getTime() - r.checkIn.getTime()) / (1000 * 60 * 60 * 24)));
    const code = String(r.code || "").trim().toUpperCase();
    const fallbackName = (r.summary && r.summary !== "Reserved")
        ? r.summary
        : (code ? `Airbnb ${code}` : "Reserva");

    if (!hkIndex) {
        return {
            status: "unavailable",
            badgeIcon: "🧳",
            barBadgeText: "",
            displayName: fallbackName,
            displayCode: code,
            netAmount: null,
            grossAmount: null,
            commission: null,
            invoiced: null,
            invoicedValue: null,
            invoiceSplits: null,
            hkDetail: "Snapshot do Hostkit ainda a carregar ou indisponível.",
            hkDiffs: [],
            hkSnapshotAt: ""
        };
    }

    const parseUtcDay = s => {
        const p = String(s || "").split("-").map(Number);
        return (p.length === 3 && p.every(n => !Number.isNaN(n))) ? Date.UTC(p[0], p[1] - 1, p[2]) : NaN;
    };

    let hk = code ? (hkIndex.byCode[code] || null) : null;
    const email = code ? (hkIndex.emailByCode[code] || null) : null;

    // Fallback para histórico antigo sem código guardado: procura no mesmo alojamento
    if (!hk && !code && r.room && hkIndex.byRoom[r.room]) {
        const candidates = hkIndex.byRoom[r.room];
        hk = candidates.find(item => item.check_in === ciStr && item.check_out === coStr) || null;
        if (!hk) {
            const ciTs = parseUtcDay(ciStr);
            const coTs = parseUtcDay(coStr);
            const scored = candidates
                .map(item => {
                    const itemCi = parseUtcDay(item.check_in);
                    const itemCo = parseUtcDay(item.check_out);
                    if (Number.isNaN(itemCi) || Number.isNaN(itemCo)) return null;
                    const overlapDays = Math.max(0, Math.round((Math.min(coTs, itemCo) - Math.max(ciTs, itemCi)) / 86400000));
                    const sameEdge = item.check_in === ciStr || item.check_out === coStr;
                    if (!sameEdge && overlapDays <= 0) return null;
                    const shiftDays = Math.abs(Math.round((ciTs - itemCi) / 86400000)) + Math.abs(Math.round((coTs - itemCo) / 86400000));
                    return { item, sameEdge, overlapDays, shiftDays };
                })
                .filter(Boolean)
                .sort((a, b) => {
                    if (a.sameEdge !== b.sameEdge) return a.sameEdge ? -1 : 1;
                    if (a.overlapDays !== b.overlapDays) return b.overlapDays - a.overlapDays;
                    return a.shiftDays - b.shiftDays;
                });
            hk = scored.length ? scored[0].item : null;
        }
    }

    if (hk) {
        const hkCode = String(hk.rcode || code || "").trim().toUpperCase();
        const hkEmail = email || (hkCode ? (hkIndex.emailByCode[hkCode] || null) : null);
        const rawGuest = String(hk.guest_name || "").trim();
        const isUnknownGuest = !rawGuest || /^unknown/i.test(rawGuest) || rawGuest === "-";
        const emailGuest = hkEmail && hkEmail.guest_name && hkEmail.guest_name !== "-" ? String(hkEmail.guest_name).trim() : "";
        const guestName = !isUnknownGuest ? rawGuest : (emailGuest || fallbackName);

        const netVal = hk.net_amount != null && hk.net_amount !== "" ? Number(hk.net_amount) : null;
        const commVal = hk.host_commission != null && hk.host_commission !== "" ? Number(hk.host_commission) : null;
        const grossVal = hk.gross_amount != null && hk.gross_amount !== ""
            ? Number(hk.gross_amount)
            : (netVal != null && commVal != null ? hkRound2(netVal + commVal) : netVal);

        const hkDateNights = (parseUtcDay(hk.check_out) - parseUtcDay(hk.check_in)) / 86400000;
        const hkNights = hk.nights != null ? Number(hk.nights) : (!Number.isNaN(hkDateNights) ? Math.max(1, Math.round(hkDateNights)) : calNights);

        const hasValidValue = (netVal != null && netVal > 0) || (grossVal != null && grossVal > 0);
        const isSharedImpasseRoom = (r.room === "Impasse 1" || r.room === "Impasse 5") && hk.property_name === "Impasse 2";
        const sameRoom = !hk.property_name || hk.property_name === r.room || isSharedImpasseRoom;
        const sameCheckIn = !hk.check_in || hk.check_in === ciStr;
        const sameCheckOut = !hk.check_out || hk.check_out === coStr;
        const sameDates = sameCheckIn && sameCheckOut;
        const sameCode = !code || !hkCode || code === hkCode;

        const diffs = [];
        const hkDiffs = [];
        const addDiff = (summaryText, field, calendarVal, hostkitVal) => {
            diffs.push(summaryText);
            hkDiffs.push({
                field,
                calendarVal: String(calendarVal == null || calendarVal === "" ? "—" : calendarVal),
                hostkitVal: String(hostkitVal == null || hostkitVal === "" ? "—" : hostkitVal),
            });
        };

        if (!sameRoom) addDiff(`Alojamento Hostkit: ${hk.property_name}`, "Quarto", r.room || "—", hk.property_name || "—");
        if (!sameCheckIn) addDiff(`Check-in Hostkit: ${hk.check_in}`, "Check-in", ciStr, hk.check_in || "—");
        if (!sameCheckOut) addDiff(`Check-out Hostkit: ${hk.check_out}`, "Check-out", coStr, hk.check_out || "—");
        if (hkNights !== calNights) addDiff(`Duração Hostkit: ${hkNights}n`, "Duração", `${calNights} noite(s)`, `${hkNights} noite(s)`);
        if (!sameCode) addDiff(`Código Hostkit: ${hkCode}`, "Código", code, hkCode);
        if (isUnknownGuest) {
            const expectedGuest = emailGuest || (r.summary && r.summary !== "Reserved" ? r.summary : (hkCode ? `Airbnb ${hkCode}` : "Reserva"));
            addDiff("Hóspede por preencher (unknown)", "Hóspede", expectedGuest, rawGuest || "(vazio)");
        }
        if (!hasValidValue) {
            const emailNetVal = hkEmail && hkEmail.email_net_amount != null && hkEmail.email_net_amount !== "" ? Number(hkEmail.email_net_amount) : null;
            const calPriceLabel = (emailNetVal != null && emailNetVal > 0)
                ? `${hkFormatEur(emailNetVal)} (email)`
                : "Sem valor no iCal";
            addDiff("Valor a 0,00 € no Hostkit", "Valor Líquido", calPriceLabel, netVal != null ? hkFormatEur(netVal) : "—");
        }

        const isPendingEmailAlt = Boolean(hkEmail && hkEmail.event_type === "altered" && !/atualizada/i.test(String(hkEmail.sync_status || "")));
        if (isPendingEmailAlt) {
            const emailInfoParts = [];
            if (hkEmail.check_in && hkEmail.check_in !== "-" && hkEmail.check_out && hkEmail.check_out !== "-") {
                emailInfoParts.push(`${hkEmail.check_in} → ${hkEmail.check_out}`);
            }
            if (hkEmail.email_net_amount != null && Number(hkEmail.email_net_amount) > 0) {
                emailInfoParts.push(hkFormatEur(Number(hkEmail.email_net_amount)));
            }
            addDiff(
                `Email: ${hkEmail.sync_status || "Alteração pendente"}`,
                "Alteração (Email)",
                emailInfoParts.length ? emailInfoParts.join(" · ") : (hkEmail.sync_status || "Alteração recebida"),
                `HK: ${hk.check_in || "-"} → ${hk.check_out || "-"}${netVal != null ? ` · ${hkFormatEur(netVal)}` : ""}`
            );
        }

        const isEmailCancelled = Boolean(hkEmail && (hkEmail.event_type === "cancelled" || /cancelad/i.test(String(hkEmail.sync_status || ""))));
        if (isEmailCancelled) {
            addDiff("Email indica cancelamento", "Estado (Email)", "Cancelada no email", "Ainda ativa no Hostkit");
        }

        const isAirbnbHk = String(hk.provider || "").trim().toLowerCase() === "airbnb";
        const isOpenOrRecentHk = !hk.invoiced || (hk.check_out && hk.check_out >= hkAddDaysYmd(hkCurrentLisbonDate(), -14));
        if (isAirbnbHk && hasValidValue && isOpenOrRecentHk) {
            if (commVal == null || commVal <= 0) {
                addDiff("Comissão Airbnb a 0,00 € no Hostkit", "Comissão", "~15,5% esperado", "0,00 €");
            } else if (grossVal > 0) {
                const ratio = commVal / grossVal;
                if (ratio < 0.12 || ratio > 0.19) {
                    const pctStr = (ratio * 100).toFixed(1).replace(".", ",");
                    const expGross = Math.round((commVal / 0.155) * 100) / 100;
                    const expNet = Math.max(0, Math.round((expGross - commVal) * 100) / 100);
                    addDiff(
                        `Valores incoerentes (${hkFormatEur(netVal)} + ${hkFormatEur(commVal)} = ${pctStr}% com. em vez de ~15,5% — esperado ~${hkFormatEur(expNet)})`,
                        "Valores / Comissão",
                        `~15,5% (~${hkFormatEur(expNet)} líq.)`,
                        `${hkFormatEur(netVal)} + ${hkFormatEur(commVal)} (${pctStr}%)`
                    );
                }
            }
        }

        const isExact = diffs.length === 0;
        let barBadgeText = "";
        if (!isExact) {
            if (!sameRoom || !sameDates || !sameCode) barBadgeText = "Dif. HK";
            else if (isEmailCancelled || isPendingEmailAlt) barBadgeText = "Alt. HK";
            else if (!hasValidValue) barBadgeText = "HK s/ valor";
            else barBadgeText = "Inc. HK";
        }

        return {
            status: isExact ? "exact" : "mismatch",
            badgeIcon: isExact ? "✅" : "⚠️",
            barBadgeText,
            displayName: guestName,
            displayCode: hkCode,
            netAmount: netVal,
            grossAmount: grossVal,
            commission: commVal,
            invoiced: Boolean(hk.invoiced),
            invoicedValue: hk.invoiced_value,
            invoiceSplits: (hk.invoice_splits && typeof hk.invoice_splits === "object") ? hk.invoice_splits : null,
            hkDetail: isExact
                ? (isSharedImpasseRoom
                    ? "Confirmado no Hostkit (registado em Impasse 2) com as mesmas datas e valor."
                    : "Confirmado no Hostkit com o mesmo quarto, datas e valor.")
                : diffs.join(" · "),
            hkDiffs,
            hkSnapshotAt: hkIndex.generatedAt
        };
    }

    if (email) {
        const rawEmailGuest = String(email.guest_name || "").trim();
        const guestName = rawEmailGuest && rawEmailGuest !== "-" ? rawEmailGuest : fallbackName;
        const emailNet = email.email_net_amount != null && email.email_net_amount !== "" ? Number(email.email_net_amount) : null;
        const emailComm = email.email_commission != null && email.email_commission !== "" ? Number(email.email_commission) : null;
        const emailGross = (emailNet != null && emailComm != null) ? hkRound2(emailNet + emailComm) : emailNet;
        const isCancelled = email.event_type === "cancelled" || /cancelad/i.test(String(email.sync_status || ""));
        const hkDiffs = isCancelled
            ? [
                { field: "Estado", calendarVal: `Ativa no calendário (${r.room || "-"})`, hostkitVal: "Cancelada (removida do Hostkit)" },
                { field: "Datas", calendarVal: `${ciStr} → ${coStr} (${calNights}n)`, hostkitVal: "Sem reserva ativa no Hostkit" }
            ]
            : [
                { field: "Estado", calendarVal: `No calendário (${r.room || "-"})`, hostkitVal: `Falta no Hostkit (${email.sync_status || "pendente"})` },
                {
                    field: "Quarto / Datas",
                    calendarVal: `${r.room || "-"} (${ciStr} → ${coStr})`,
                    hostkitVal: (email.check_in && email.check_in !== "-" && email.check_out && email.check_out !== "-")
                        ? `Email: ${email.property_name || r.room} (${email.check_in} → ${email.check_out})`
                        : "Ainda sem registo no Hostkit"
                }
            ];

        return {
            status: isCancelled ? "cancelled_email" : "pending_sync",
            badgeIcon: isCancelled ? "❌" : "⏳",
            barBadgeText: isCancelled ? "Cancelada HK" : "Falta HK",
            displayName: guestName,
            displayCode: code,
            netAmount: emailNet,
            grossAmount: emailGross,
            commission: emailComm,
            invoiced: Boolean(email.invoiced),
            invoicedValue: email.invoiced_value,
            invoiceSplits: null,
            hkDetail: isCancelled
                ? "Email de cancelamento detetado; não está ativa no Hostkit."
                : `Email detetado (${email.sync_status || "pendente"}), mas ainda não consta nas reservas do Hostkit.`,
            hkDiffs,
            hkSnapshotAt: hkIndex.generatedAt
        };
    }

    const overlapping = (r.room && hkIndex.byRoom[r.room])
        ? hkIndex.byRoom[r.room].filter(item => item.check_in && item.check_out && item.check_in < coStr && item.check_out > ciStr)
        : [];
    const hkDiffs = [
        {
            field: "Quarto / Datas",
            calendarVal: `${r.room || "-"} · ${ciStr} → ${coStr} (${calNights}n)`,
            hostkitVal: "Não encontrada no Hostkit"
        }
    ];
    if (overlapping.length > 0) {
        const overlapDesc = overlapping.map(o =>
            `${o.guest_name || o.rcode || "Reserva"} (${o.check_in} → ${o.check_out}${o.rcode ? `, ${o.rcode}` : ""})`
        ).join("; ");
        hkDiffs.push({
            field: "Sobreposição",
            calendarVal: `${code || fallbackName} (${ciStr} → ${coStr})`,
            hostkitVal: overlapDesc
        });
    } else {
        hkDiffs.push({
            field: `Hostkit (${r.room || "Quarto"})`,
            calendarVal: "Reserva visível no calendário",
            hostkitVal: "Sem nenhuma reserva nestas datas"
        });
    }

    return {
        status: "missing",
        badgeIcon: "❌",
        barBadgeText: "Sem HK",
        displayName: fallbackName,
        displayCode: code,
        netAmount: null,
        grossAmount: null,
        commission: null,
        invoiced: null,
        invoicedValue: null,
        invoiceSplits: null,
        hkDetail: overlapping.length > 0
            ? "Não aparece marcada com esta reserva no Hostkit, mas há outra reserva sobreposta nesse quarto."
            : "Esta reserva não aparece marcada no Hostkit.",
        hkDiffs,
        hkSnapshotAt: hkIndex.generatedAt
    };
}

window.openTimelineResModal = function(encodedData) {
    try {
        const data = JSON.parse(decodeURIComponent(encodedData));
        const modal = document.getElementById('al-timeline-modal');
        if (!modal) return;
        document.getElementById('modal-res-room').textContent = data.room || 'Quarto';
        document.getElementById('modal-res-summary').textContent = data.guestName || data.summary || 'Reserva Airbnb';
        document.getElementById('modal-res-checkin').textContent = data.checkIn || '—';
        document.getElementById('modal-res-checkout').textContent = data.checkOut || '—';
        document.getElementById('modal-res-nights').textContent = (data.nights || 1) + ' noite(s)';
        document.getElementById('modal-res-code').textContent = data.code || '—';
        document.getElementById('modal-res-phone').textContent = data.phone ? `*** ${data.phone}` : '—';

        const netEl = document.getElementById('modal-res-net');
        const grossEl = document.getElementById('modal-res-gross');
        const invEl = document.getElementById('modal-res-invoiced');
        const invSplitsEl = document.getElementById('modal-res-inv-splits');
        const bannerEl = document.getElementById('modal-res-hk-banner');
        const diffsEl = document.getElementById('modal-res-hk-diffs');
        const snapEl = document.getElementById('modal-res-hk-snapshot');

        if (netEl) {
            netEl.textContent = data.netAmount != null ? hkFormatEur(data.netAmount) : '—';
        }
        if (grossEl) {
            if (data.grossAmount != null) {
                const commStr = data.commission != null ? ` (com. ${hkFormatEur(data.commission)})` : '';
                grossEl.textContent = hkFormatEur(data.grossAmount) + commStr;
            } else {
                grossEl.textContent = '—';
            }
        }
        if (invEl) {
            if (data.invoiced === true) {
                invEl.textContent = data.invoicedValue != null ? `✅ Faturada (${hkFormatEur(data.invoicedValue)})` : '✅ Faturada';
                invEl.style.color = '#059669';
            } else if (data.invoiced === false) {
                invEl.textContent = '⏳ Por faturar';
                invEl.style.color = '#b45309';
            } else {
                invEl.textContent = '—';
                invEl.style.color = '#64748b';
            }
        }
        if (invSplitsEl) {
            const isVizinho = /^vizinho\s/i.test(String(data.room || '').trim());
            if (!isVizinho) {
                invSplitsEl.innerHTML = '';
                invSplitsEl.style.display = 'none';
            } else {
                const sp = (data.invoiceSplits && typeof data.invoiceSplits === 'object') ? data.invoiceSplits : null;
                const mSide = sp && sp.martim ? sp.martim : null;
                const vSide = sp && sp.vizinho ? sp.vizinho : null;
                const mDone = Boolean(mSide && mSide.invoiced);
                const vDone = Boolean(vSide && vSide.invoiced);
                const renderSplitSide = (label, done, sideVal) => {
                    let statusText = '⏳ Por faturar';
                    let statusColor = '#b45309';
                    if (done) {
                        statusText = sideVal != null && sideVal !== '' ? `✅ Faturada (${hkFormatEur(Number(sideVal))})` : '✅ Faturada';
                        statusColor = '#059669';
                    } else if (data.invoiced === true) {
                        statusText = '❌ Sem fatura confirmada';
                        statusColor = '#dc2626';
                    }
                    return `
                        <div style="display:flex; justify-content:space-between; align-items:baseline; gap:8px; font-size:12.5px;">
                            <span style="color:#475569;">${label}:</span>
                            <strong style="color:${statusColor}; text-align:right;">${hkEscapeHtml(statusText)}</strong>
                        </div>
                    `;
                };
                const bothOk = mDone && vDone;
                const boxBg = bothOk ? '#ecfdf5' : (data.invoiced === true ? '#fffbeb' : '#f8fafc');
                const boxBorder = bothOk ? '#a7f3d0' : (data.invoiced === true ? '#fde68a' : '#cbd5e1');
                const titleColor = bothOk ? '#065f46' : (data.invoiced === true ? '#92400e' : '#475569');
                const titleText = bothOk
                    ? '✅ Faturas divididas confirmadas no Hostkit'
                    : (data.invoiced === true
                        ? '⚠️ Confirmação da divisão 45% / 55% no Hostkit'
                        : '🧾 Divisão automática prevista (45% / 55%)');
                invSplitsEl.style.background = boxBg;
                invSplitsEl.style.border = `1px solid ${boxBorder}`;
                invSplitsEl.innerHTML = `
                    <div style="font-size:11.5px; font-weight:800; color:${titleColor}; margin-bottom:6px;">
                        ${hkEscapeHtml(titleText)}
                    </div>
                    <div style="display:flex; flex-direction:column; gap:4px;">
                        ${renderSplitSide('Martim Freitas (45%)', mDone, mSide ? mSide.value : null)}
                        ${renderSplitSide('Vizinho (55%)', vDone, vSide ? vSide.value : null)}
                    </div>
                `;
                invSplitsEl.style.display = 'block';
            }
        }
        const st = data.hkStatus || 'unavailable';
        if (bannerEl) {
            let bg = '#f1f5f9', border = '#cbd5e1', color = '#334155', title = 'ℹ️ Hostkit indisponível';
            if (st === 'exact') {
                bg = '#ecfdf5'; border = '#10b981'; color = '#065f46';
                title = '✅ Marcado corretamente no Hostkit';
            } else if (st === 'mismatch') {
                bg = '#fffbeb'; border = '#f59e0b'; color = '#92400e';
                title = '⚠️ Divergência / Incompleto no Hostkit';
            } else if (st === 'pending_sync') {
                bg = '#eff6ff'; border = '#3b82f6'; color = '#1e40af';
                title = '⏳ Email recebido · Falta entrar no Hostkit';
            } else if (st === 'missing' || st === 'cancelled_email') {
                bg = '#fef2f2'; border = '#ef4444'; color = '#991b1b';
                title = st === 'cancelled_email' ? '❌ Cancelada no Hostkit' : '❌ Não está marcado no Hostkit';
            }
            bannerEl.style.background = bg;
            bannerEl.style.border = `1.5px solid ${border}`;
            bannerEl.style.color = color;
            bannerEl.innerHTML = `<div style="font-weight:800; font-size:13px;">${hkEscapeHtml(title)}</div>` +
                (data.hkDetail ? `<div style="font-size:12px; margin-top:3px; opacity:0.95;">${hkEscapeHtml(data.hkDetail)}</div>` : '');
        }
        if (diffsEl) {
            const diffsList = Array.isArray(data.hkDiffs) ? data.hkDiffs : [];
            if (diffsList.length > 0 && st !== 'exact' && st !== 'unavailable') {
                const isRed = (st === 'missing' || st === 'cancelled_email');
                const diffBg = isRed ? '#fff5f5' : (st === 'pending_sync' ? '#f0f9ff' : '#fffbeb');
                const diffBorder = isRed ? '#fecaca' : (st === 'pending_sync' ? '#bae6fd' : '#fde68a');
                const hkAccent = isRed ? '#b91c1c' : (st === 'pending_sync' ? '#1d4ed8' : '#b45309');
                const rowsHtml = diffsList.map(d => `
                    <div style="display: grid; grid-template-columns: minmax(72px, 92px) minmax(0, 1fr) minmax(0, 1fr); gap: 8px; padding: 6px 0; border-top: 1px solid rgba(15, 23, 42, 0.08); align-items: start; font-size: 12px;">
                        <span style="color: #475569; font-weight: 700;">${hkEscapeHtml(d.field)}</span>
                        <span style="color: #0369a1; font-weight: 600; word-break: break-word;">${hkEscapeHtml(d.calendarVal)}</span>
                        <span style="color: ${hkAccent}; font-weight: 700; word-break: break-word;">${hkEscapeHtml(d.hostkitVal)}</span>
                    </div>
                `).join('');
                diffsEl.style.background = diffBg;
                diffsEl.style.border = `1px solid ${diffBorder}`;
                diffsEl.innerHTML = `
                    <div style="font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.4px; color: ${hkAccent}; margin-bottom: 6px;">
                        Diferença (Calendário vs Hostkit)
                    </div>
                    <div style="display: grid; grid-template-columns: minmax(72px, 92px) minmax(0, 1fr) minmax(0, 1fr); gap: 8px; padding-bottom: 4px; font-size: 10.5px; font-weight: 800; text-transform: uppercase; color: #64748b;">
                        <span>Campo</span>
                        <span style="color: #0369a1;">Calendário</span>
                        <span style="color: ${hkAccent};">Hostkit</span>
                    </div>
                    ${rowsHtml}
                `;
                diffsEl.style.display = 'block';
            } else {
                diffsEl.innerHTML = '';
                diffsEl.style.display = 'none';
            }
        }
        if (snapEl) {
            snapEl.textContent = data.hkSnapshotAt ? `Snapshot Hostkit: ${data.hkSnapshotAt}` : '';
        }

        modal.style.display = 'flex';
    } catch(e) { console.error(e); }
};

window.closeTimelineResModal = function() {
    const modal = document.getElementById('al-timeline-modal');
    if (modal) modal.style.display = 'none';
};

window.scrollTimelineToToday = function(isSmooth = false) {
    const container = document.getElementById('timeline-scroll-container');
    const todayCell = document.getElementById('timeline-today-cell');
    if (!container) return;
    const targetX = todayCell
        ? Math.max(0, todayCell.offsetLeft - 100)
        : Math.max(0, (CALENDAR_DAYS_PAST * CALENDAR_COL_WIDTH) - 100);
    if (isSmooth) {
        container.scrollTo({ left: targetX, behavior: 'smooth' });
    } else {
        container.scrollLeft = targetX;
    }
};

function hkGetDismissedAlertSelectors() {
    const rcodes = new Set();
    const roomDateKeys = new Set();
    const list = Array.isArray(dismissedSysAlerts) ? dismissedSysAlerts : [];
    list.forEach(item => {
        const s = String(item || "");
        let m = /^disc\|([^|]+)\|/.exec(s);
        if (m && m[1]) {
            rcodes.add(m[1].trim().toUpperCase());
            return;
        }
        m = /^cal_(?:miss|diff)_C:([^|]+)\|/.exec(s);
        if (m && m[1]) {
            rcodes.add(m[1].trim().toUpperCase());
            return;
        }
        m = /^cal_(?:miss|diff)_R:([^|]+)\|/.exec(s);
        if (m && m[1]) {
            roomDateKeys.add(m[1].trim());
        }
    });
    return { rcodes, roomDateKeys };
}

function hkIsCalendarAlertDismissed(r, resHk, selectors) {
    if (!selectors) return false;
    const codeU = String((r && r.code) || (resHk && resHk.displayCode) || "").trim().toUpperCase();
    if (codeU && selectors.rcodes.has(codeU)) return true;
    if (r && r.room && r.checkIn && r.checkOut) {
        const rk = `${r.room}_${formatDateKey(r.checkIn)}_${formatDateKey(r.checkOut)}`;
        if (selectors.roomDateKeys.has(rk)) return true;
    }
    return false;
}

window.toggleCalendarAlertsPopover = function(event) {
    if (event) event.stopPropagation();
    const panel = document.getElementById('hk-cal-alerts-panel');
    if (!panel) return;
    const isHidden = panel.style.display === 'none' || !panel.style.display;
    panel.style.display = isHidden ? 'block' : 'none';
};

window.focusTimelineBar = function(anchorId, leftPx) {
    const panel = document.getElementById('hk-cal-alerts-panel');
    if (panel) panel.style.display = 'none';
    const container = document.getElementById('timeline-scroll-container');
    if (container && typeof leftPx === 'number' && Number.isFinite(leftPx)) {
        const offsetView = Math.max(80, Math.floor((container.clientWidth - 90) * 0.35));
        const targetX = Math.max(0, leftPx - offsetView);
        container.scrollTo({ left: targetX, behavior: 'smooth' });
    }
    const barEl = anchorId ? document.getElementById(anchorId) : null;
    if (barEl) {
        try { barEl.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' }); } catch (e) {}
        barEl.classList.remove('hk-tl-bar-pulse');
        void barEl.offsetWidth;
        barEl.classList.add('hk-tl-bar-pulse');
        setTimeout(() => {
            if (barEl && barEl.classList) barEl.classList.remove('hk-tl-bar-pulse');
        }, 3200);
    }
};

function getHouseTheme(houseKey) {
    if (houseKey === "achada") {
        return {
            bg: "linear-gradient(135deg, #0284c7 0%, #0369a1 100%)",
            shadow: "0 2px 6px rgba(2, 132, 199, 0.35)",
            border: "rgba(255,255,255,0.35)"
        };
    }
    if (houseKey === "impasse") {
        return {
            bg: "linear-gradient(135deg, #10b981 0%, #047857 100%)",
            shadow: "0 2px 6px rgba(16, 185, 129, 0.35)",
            border: "rgba(255,255,255,0.35)"
        };
    }
    if (houseKey === "vizinho") {
        return {
            bg: "linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)",
            shadow: "0 2px 6px rgba(139, 92, 246, 0.35)",
            border: "rgba(255,255,255,0.35)"
        };
    }
    return {
        bg: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
        shadow: "0 2px 6px rgba(245, 158, 11, 0.35)",
        border: "rgba(255,255,255,0.35)"
    };
}

function showTimelineCalendarView() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const rangeStart = addDays(today, -CALENDAR_DAYS_PAST);
    const rangeEnd = addDays(today, CALENDAR_DAYS_FUTURE + 1);
    const todayIndex = CALENDAR_DAYS_PAST;

    const rangeStartStr = rangeStart.toLocaleDateString('pt-PT', { day: 'numeric', month: 'short', year: 'numeric' });
    const rangeEndStr = addDays(rangeEnd, -1).toLocaleDateString('pt-PT', { day: 'numeric', month: 'short', year: 'numeric' });
    const rangeTitle = `${rangeStartStr} – ${rangeEndStr}`;

    const ALL_ROOMS = [
        { house: "achada", label: "Achada", color: "#0284c7", name: "Achada 1" },
        { house: "achada", label: "Achada", color: "#0284c7", name: "Achada 2" },
        { house: "achada", label: "Achada", color: "#0284c7", name: "Achada 3" },
        { house: "achada", label: "Achada", color: "#0284c7", name: "Achada 4" },
        { house: "achada", label: "Achada", color: "#0284c7", name: "Achada 5" },
        { house: "achada", label: "Achada", color: "#0284c7", name: "Achada 6" },
        { house: "impasse", label: "Impasse", color: "#10b981", name: "Impasse 1" },
        { house: "impasse", label: "Impasse", color: "#10b981", name: "Impasse 2" },
        { house: "impasse", label: "Impasse", color: "#10b981", name: "Impasse 3" },
        { house: "impasse", label: "Impasse", color: "#10b981", name: "Impasse 4" },
        { house: "impasse", label: "Impasse", color: "#10b981", name: "Impasse 5" },
        { house: "vizinho", label: "Vizinho", color: "#8b5cf6", name: "Vizinho 1" },
        { house: "vizinho", label: "Vizinho", color: "#8b5cf6", name: "Vizinho 2" },
        { house: "vizinho", label: "Vizinho", color: "#8b5cf6", name: "Vizinho 3" }
    ];

    const displayRooms = calendarSelectedHouse === "all"
        ? ALL_ROOMS
        : ALL_ROOMS.filter(r => r.house === calendarSelectedHouse);

    const days = [];
    for (let i = 0; i < CALENDAR_TOTAL_DAYS; i++) {
        days.push(addDays(rangeStart, i));
    }

    // Agrupamento de colunas por mês
    const monthsGrouped = [];
    days.forEach(d => {
        const mKey = `${d.getFullYear()}-${d.getMonth()}`;
        const last = monthsGrouped[monthsGrouped.length - 1];
        if (last && last.key === mKey) {
            last.count++;
        } else {
            const mLabel = d.toLocaleDateString('pt-PT', { month: 'long', year: 'numeric' });
            monthsGrouped.push({ key: mKey, label: mLabel, count: 1 });
        }
    });

    const allReservations = getAllReservationsWithHistory();
    const hkIndex = hkBuildTimelineIndex();
    const hkByRes = new WeakMap();
    const resAnchorMap = new WeakMap();
    const dismissedSelectors = hkGetDismissedAlertSelectors();
    const todayTs = today.getTime();
    const visibleRoomSet = new Set(displayRooms.map(rm => rm.name));
    let hkActiveTotal = 0;
    let hkActiveExact = 0;
    let hkActiveIssues = 0;
    const hkCalendarIssueList = [];
    let barSeq = 0;

    allReservations.forEach(r => {
        barSeq++;
        const anchorId = `hk-tl-bar-${barSeq}`;
        resAnchorMap.set(r, anchorId);

        let resHk = hkVerifyTimelineReservation(r, hkIndex);
        const isDismissed = resHk.status !== "exact" && hkIsCalendarAlertDismissed(r, resHk, dismissedSelectors);
        if (isDismissed) {
            resHk = { ...resHk, dismissedOnFirstPage: true };
        }
        hkByRes.set(r, resHk);

        if (hkIndex && visibleRoomSet.has(r.room) && r.checkOut.getTime() >= todayTs) {
            hkActiveTotal++;
            if (resHk.status === "exact" || resHk.dismissedOnFirstPage) {
                hkActiveExact++;
            } else {
                hkActiveIssues++;
                const ciStr = formatDateKey(r.checkIn);
                const coStr = formatDateKey(r.checkOut);
                const startDiff = (r.checkIn.getTime() - rangeStart.getTime()) / (1000 * 60 * 60 * 24);
                const leftPx = Math.max(0, Math.round((startDiff + 0.5) * CALENDAR_COL_WIDTH + 2));
                const codeU = String(resHk.displayCode || r.code || "").trim().toUpperCase();
                const selToken = codeU ? `C:${codeU}` : `R:${r.room}_${ciStr}_${coStr}`;
                const keyPrefix = resHk.status === "missing" ? "cal_miss_" : "cal_diff_";
                const calTitle = `${r.room} · ${resHk.displayName}${codeU ? ` (${codeU})` : ""}`;
                const calDetail = resHk.hkDetail || `Diferença entre calendário (${ciStr} → ${coStr}) e Hostkit.`;
                hkCalendarIssueList.push({
                    anchorId,
                    leftPx,
                    room: r.room,
                    guestName: resHk.displayName,
                    code: codeU,
                    checkIn: ciStr,
                    checkOut: coStr,
                    status: resHk.status,
                    badgeText: resHk.barBadgeText || "Alerta HK",
                    detail: calDetail,
                    dismissKey: `${keyPrefix}${selToken}|${calTitle}|${calDetail}`,
                });
            }
        }
    });

    const hkShortTs = hkIndex && hkIndex.generatedAt
        ? hkIndex.generatedAt.replace(/^(\d{4})-(\d{2})-(\d{2})\s+(\d{2}:\d{2}).*$/, '$3/$2 $4')
        : '';
    let hkPillBg = '#f1f5f9', hkPillBorder = '#cbd5e1', hkPillColor = '#334155';
    let hkPillText = hostkitLoadError ? '⚠️ Hostkit indisponível' : '⏳ Hostkit a carregar...';
    let hkPillTitle = hostkitLoadError
        ? `Erro ao carregar hostkit-data.json: ${hostkitLoadError}`
        : 'A aguardar leitura do snapshot do Hostkit.';
    if (hkIndex) {
        if (hkActiveIssues === 0) {
            hkPillBg = '#ecfdf5'; hkPillBorder = '#86efac'; hkPillColor = '#065f46';
            hkPillText = `✅ Hostkit: ${hkActiveExact}/${hkActiveTotal} ativas OK${hkShortTs ? ` (${hkShortTs})` : ''}`;
            hkPillTitle = `Reservas ativas/futuras verificadas contra o snapshot Hostkit (${hkIndex.generatedAt || '-'}).`;
        } else {
            hkPillBg = '#fffbeb'; hkPillBorder = '#fcd34d'; hkPillColor = '#92400e';
            hkPillText = `⚠️ Hostkit: ${hkActiveExact}/${hkActiveTotal} OK · ${hkActiveIssues} c/ alerta ▾${hkShortTs ? ` (${hkShortTs})` : ''}`;
            hkPillTitle = `Clica para ver os ${hkActiveIssues} alerta(s) e ir direto à reserva no calendário.`;
        }
    }

    const calIssuesPanelHtml = hkCalendarIssueList.length > 0 ? `
        <div id="hk-cal-alerts-panel" style="display: none; margin: 6px 0 12px 0; padding: 12px 14px; border-radius: 12px; border: 1.5px solid #fcd34d; background: #fffbeb; color: #78350f; box-shadow: 0 6px 18px rgba(217, 119, 6, 0.14);">
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 8px; flex-wrap: wrap;">
                <strong style="font-size: 13px; color: #92400e;">⚠️ Alertas ativos no Calendário (${hkCalendarIssueList.length})</strong>
                <button type="button" onclick="window.toggleCalendarAlertsPopover(event)"
                    style="padding: 3px 9px; font-size: 11.5px; font-weight: 700; border-radius: 7px; border: 1px solid #d97706; background: #ffffff; color: #92400e; cursor: pointer;">
                    ✕ Fechar
                </button>
            </div>
            <div style="display: flex; flex-direction: column; gap: 8px;">
                ${hkCalendarIssueList.map(it => {
                    const encKey = encodeURIComponent(it.dismissKey).replace(/'/g, "%27");
                    const isErr = it.status === "missing" || it.status === "cancelled_email";
                    const tagBg = isErr ? "#b91c1c" : (it.status === "pending_sync" ? "#0369a1" : "#b45309");
                    return `
                        <div style="padding: 9px 11px; border-radius: 9px; background: #ffffff; border: 1px solid #fde68a; display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap;">
                            <div onclick="window.focusTimelineBar('${it.anchorId}', ${it.leftPx})" style="flex: 1; min-width: 210px; cursor: pointer;">
                                <div style="font-size: 13px; font-weight: 800; color: #0f172a;">
                                    <span style="display: inline-block; padding: 1px 7px; border-radius: 5px; background: ${tagBg}; color: #ffffff; font-size: 10.5px; font-weight: 800; margin-right: 6px;">${hkEscapeHtml(it.badgeText)}</span>
                                    ${hkEscapeHtml(it.room)} · ${hkEscapeHtml(it.guestName)}${it.code ? ` (${hkEscapeHtml(it.code)})` : ''}
                                </div>
                                <div style="font-size: 12px; color: #475569; margin-top: 2px;">
                                    📅 ${hkEscapeHtml(it.checkIn)} → ${hkEscapeHtml(it.checkOut)} · ${hkEscapeHtml(it.detail)}
                                </div>
                            </div>
                            <div style="display: flex; align-items: center; gap: 6px; flex-shrink: 0;">
                                <button type="button" onclick="window.focusTimelineBar('${it.anchorId}', ${it.leftPx})"
                                    style="padding: 5px 10px; font-size: 12px; font-weight: 700; border-radius: 7px; border: 1px solid #0284c7; background: #e0f2fe; color: #0369a1; cursor: pointer;">
                                    📍 Ir até à reserva
                                </button>
                                <button type="button" onclick="window.dismissFirstPageSysAlert('${encKey}')"
                                    title="Ignorar este alerta aqui e na página inicial"
                                    style="padding: 5px 8px; font-size: 11.5px; font-weight: 700; border-radius: 7px; border: 1px solid #cbd5e1; background: #ffffff; color: #475569; cursor: pointer;">
                                    ✕ Ignorar
                                </button>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    ` : '';

    const CALENDAR_ROOM_COL_WIDTH = 86;

    let html = renderNavigation();

    html += `
        <div style="margin-bottom: 20px; margin-top: 4px;">
            <!-- Controlo Superior: Botão Hoje, Filtro de Casa Ativo e Estado Hostkit -->
            <div style="display: flex; align-items: center; justify-content: flex-start; flex-wrap: wrap; gap: 8px; margin-bottom: 8px;">
                <button onclick="window.calendarGoToday()"
                    style="padding: 6px 16px; font-size: 13px; font-weight: 800; cursor: pointer; border-radius: 8px; border: 1px solid #0284c7; background: #0284c7; color: white; display: inline-flex; align-items: center; gap: 6px; box-shadow: 0 2px 6px rgba(2, 132, 199, 0.25); transition: transform 0.15s ease;"
                    onmouseover="this.style.transform='scale(1.03)'" onmouseout="this.style.transform='none'">
                    📍 Hoje
                </button>
                ${calendarSelectedHouse !== 'all' ? `
                    <button onclick="window.toggleRoomHouseFilter('all')"
                        title="Remover filtro e mostrar todas as casas"
                        style="padding: 5px 12px; font-size: 12px; font-weight: 700; border-radius: 20px; border: 1.5px solid #0284c7; background: #e0f2fe; color: #0369a1; cursor: pointer; display: inline-flex; align-items: center; gap: 6px;">
                        <span>${displayRooms[0]?.label || ''}</span>
                        <span style="font-size: 13px; font-weight: 800;">✕</span>
                        <span style="font-weight: 500; font-size: 11px;">(Mostrar todos)</span>
                    </button>
                ` : ''}
                <div style="margin-left: auto; display: inline-flex; align-items: center; gap: 6px;">
                    ${hkCalendarIssueList.length > 0 ? `
                        <button type="button" id="hk-cal-status-pill" onclick="window.toggleCalendarAlertsPopover(event)" title="${hkEscapeHtml(hkPillTitle)}"
                            style="padding: 5px 10px; font-size: 11.5px; font-weight: 700; border-radius: 999px; border: 1.5px solid ${hkPillBorder}; background: ${hkPillBg}; color: ${hkPillColor}; line-height: 1.25; cursor: pointer; box-shadow: 0 2px 6px rgba(217, 119, 6, 0.16);">
                            ${hkEscapeHtml(hkPillText)}
                        </button>
                    ` : `
                        <span id="hk-cal-status-pill" title="${hkEscapeHtml(hkPillTitle)}"
                            style="padding: 5px 10px; font-size: 11.5px; font-weight: 700; border-radius: 999px; border: 1px solid ${hkPillBorder}; background: ${hkPillBg}; color: ${hkPillColor}; line-height: 1.25;">
                            ${hkEscapeHtml(hkPillText)}
                        </span>
                    `}
                    <button type="button" onclick="this.disabled=true; this.textContent='⏳'; window.refreshHostkitSnapshot()"
                        title="Atualizar dados do Hostkit"
                        style="padding: 5px 9px; font-size: 12px; font-weight: 700; border-radius: 8px; border: 1px solid #cbd5e1; background: #ffffff; color: #334155; cursor: pointer; line-height: 1.2;">
                        🔄
                    </button>
                </div>
            </div>
            ${calIssuesPanelHtml}

            <!-- CONTAINER DA TIMELINE COM SCROLL HORIZONTAL (2 ANOS: 365d passados + 365d futuros) -->
            <div id="timeline-scroll-container" style="overflow-x: auto; -webkit-overflow-scrolling: touch; border: 1px solid #cbd5e1; border-radius: 12px; background: #ffffff; box-shadow: 0 4px 16px rgba(0,0,0,0.06); position: relative; max-width: 100%; contain: layout; transform: translateZ(0); will-change: transform;">
                <table style="border-collapse: separate; border-spacing: 0; table-layout: fixed; min-width: ${CALENDAR_ROOM_COL_WIDTH + CALENDAR_TOTAL_DAYS * CALENDAR_COL_WIDTH}px; width: 100%;">
                    <thead>
                        <!-- Linha 1: Mês (Acompanha o scroll na horizontal) -->
                        <tr style="background: #f1f5f9; border-bottom: 1px solid #cbd5e1;">
                            <th style="width: ${CALENDAR_ROOM_COL_WIDTH}px; min-width: ${CALENDAR_ROOM_COL_WIDTH}px; max-width: ${CALENDAR_ROOM_COL_WIDTH}px; position: -webkit-sticky; position: sticky; left: 0; z-index: 30; background: #e2e8f0; border-right: 2px solid #cbd5e1; border-bottom: 1px solid #cbd5e1; padding: 6px 4px; font-size: 11px; font-weight: 800; color: #334155; text-align: center; box-sizing: border-box;">
                                Quartos
                            </th>
                            ${monthsGrouped.map(m => `
                                <th colspan="${m.count}" style="border-right: 1px solid #cbd5e1; border-bottom: 1px solid #cbd5e1; padding: 4px 6px; font-size: 12px; font-weight: 800; text-transform: capitalize; color: #1e293b; text-align: left; background: #f1f5f9; position: relative; box-sizing: border-box;">
                                    <div class="timeline-sticky-month" style="position: -webkit-sticky; position: sticky; left: ${CALENDAR_ROOM_COL_WIDTH + 8}px; display: inline-flex; align-items: center; gap: 6px; padding: 2px 8px; font-size: 12.5px; font-weight: 800; text-transform: capitalize; color: #0f172a; white-space: nowrap; z-index: 25; background: rgba(241, 245, 249, 0.9); border-radius: 6px;">
                                        <span>📅</span>
                                        <span>${m.label}</span>
                                    </div>
                                </th>
                            `).join('')}
                        </tr>

                        <!-- Linha 2: Dia da Semana -->
                        <tr style="background: #f8fafc; border-bottom: 1px solid #e2e8f0;">
                            <th style="width: ${CALENDAR_ROOM_COL_WIDTH}px; min-width: ${CALENDAR_ROOM_COL_WIDTH}px; max-width: ${CALENDAR_ROOM_COL_WIDTH}px; position: -webkit-sticky; position: sticky; left: 0; z-index: 30; background: #f1f5f9; border-right: 2px solid #cbd5e1; border-bottom: 1px solid #e2e8f0; padding: 4px 2px; font-size: 10px; color: #64748b; text-align: center; box-sizing: border-box;">
                                ${displayRooms.length} q.
                            </th>
                            ${days.map(d => {
                                const isT = sameDay(d, today);
                                const isW = d.getDay() === 0 || d.getDay() === 6;
                                const wStr = d.toLocaleDateString('pt-PT', { weekday: 'narrow' }).toUpperCase();
                                return `
                                    <th style="width: ${CALENDAR_COL_WIDTH}px; min-width: ${CALENDAR_COL_WIDTH}px; max-width: ${CALENDAR_COL_WIDTH}px; text-align: center; font-size: 10.5px; font-weight: 700; padding: 4px 0; border-right: 1px solid #e2e8f0; border-bottom: 1px solid #e2e8f0; box-sizing: border-box; ${isT ? 'background: rgba(2, 132, 199, 0.15); color: #0284c7;' : (isW ? 'background: #f1f5f9; color: #94a3b8;' : 'color: #64748b;')}">
                                        ${wStr}
                                    </th>
                                `;
                            }).join('')}
                        </tr>

                        <!-- Linha 3: Número do Dia -->
                        <tr style="background: #ffffff; border-bottom: 2px solid #cbd5e1;">
                            <th style="width: ${CALENDAR_ROOM_COL_WIDTH}px; min-width: ${CALENDAR_ROOM_COL_WIDTH}px; max-width: ${CALENDAR_ROOM_COL_WIDTH}px; position: -webkit-sticky; position: sticky; left: 0; z-index: 30; background: #ffffff; border-right: 2px solid #cbd5e1; border-bottom: 2px solid #cbd5e1; padding: 6px 0; text-align: center; box-sizing: border-box;">
                                
                            </th>
                            ${days.map(d => {
                                const isT = sameDay(d, today);
                                const isW = d.getDay() === 0 || d.getDay() === 6;
                                const dNum = String(d.getDate()).padStart(2, '0');
                                return `
                                    <th ${isT ? 'id="timeline-today-cell"' : ''} style="width: ${CALENDAR_COL_WIDTH}px; min-width: ${CALENDAR_COL_WIDTH}px; max-width: ${CALENDAR_COL_WIDTH}px; text-align: center; font-size: 12.5px; font-weight: 800; padding: 6px 0; border-right: 1px solid #e2e8f0; border-bottom: 2px solid #cbd5e1; box-sizing: border-box; ${isT ? 'background: rgba(2, 132, 199, 0.18); color: #0284c7;' : (isW ? 'background: #f8fafc; color: #475569;' : 'color: #1e293b;')}">
                                        ${isT ? `<span style="background: #0284c7; color: white; border-radius: 50%; padding: 2px 6px; font-size: 11.5px; display: inline-block;">${dNum}</span>` : dNum}
                                    </th>
                                `;
                            }).join('')}
                        </tr>
                    </thead>
                    <tbody>
                        ${displayRooms.map(rm => {
                            const roomRes = allReservations.filter(r => r.room === rm.name && r.checkOut > rangeStart && r.checkIn < rangeEnd);
                            const houseStyle = getHouseTheme(rm.house);

                            return `
                                <tr style="height: 54px; position: relative;">
                                    <!-- Coluna Fixa do Quarto (Clicável para Filtrar) -->
                                    <td onclick="window.toggleRoomHouseFilter('${rm.house}')"
                                        title="Filtrar quartos de ${rm.label} (ou mostrar todos)"
                                        style="width: ${CALENDAR_ROOM_COL_WIDTH}px; min-width: ${CALENDAR_ROOM_COL_WIDTH}px; max-width: ${CALENDAR_ROOM_COL_WIDTH}px; position: -webkit-sticky; position: sticky; left: 0; z-index: 20; background: ${calendarSelectedHouse === rm.house ? '#f0fdf4' : '#ffffff'}; border-right: 2px solid #cbd5e1; border-bottom: 1px solid #e2e8f0; border-left: 4px solid ${rm.color}; padding: 0 6px; font-size: 11.5px; font-weight: 750; color: #1e293b; white-space: nowrap; cursor: pointer; user-select: none; box-sizing: border-box; transition: background 0.15s ease;"
                                        onmouseover="this.style.background='#f1f5f9'"
                                        onmouseout="this.style.background='${calendarSelectedHouse === rm.house ? '#f0fdf4' : '#ffffff'}'">
                                        <div style="display: flex; align-items: center; justify-content: flex-start; gap: 4px; overflow: hidden; white-space: nowrap;">
                                            <span style="width: 6px; height: 6px; border-radius: 50%; background: ${rm.color}; flex-shrink: 0;"></span>
                                            <span style="overflow: hidden; text-overflow: ellipsis;">${rm.name}</span>
                                        </div>
                                    </td>

                                    <!-- Área de Timeline das Células e Estadias -->
                                    <td colspan="${CALENDAR_TOTAL_DAYS}" style="padding: 0; position: relative; height: 54px; background-size: ${CALENDAR_COL_WIDTH}px 100%; background-image: linear-gradient(to right, #f1f5f9 1px, transparent 1px); border-right: 1px solid #cbd5e1; border-bottom: 1px solid #e2e8f0; box-sizing: border-box;">
                                        <!-- Marcação do dia de hoje -->
                                        <div style="position: absolute; left: ${todayIndex * CALENDAR_COL_WIDTH}px; width: ${CALENDAR_COL_WIDTH}px; top: 0; bottom: 0; background: rgba(2, 132, 199, 0.08); border-left: 2px solid #0284c7; border-right: 2px solid #0284c7; pointer-events: none; z-index: 2;"></div>

                                        <!-- Barras de Estadias (Eventos) -->
                                        ${roomRes.map(r => {
                                            const startDiff = (r.checkIn.getTime() - rangeStart.getTime()) / (1000 * 60 * 60 * 24);
                                            const endDiff = (r.checkOut.getTime() - rangeStart.getTime()) / (1000 * 60 * 60 * 24);
                                            const nights = Math.max(1, Math.round((r.checkOut.getTime() - r.checkIn.getTime()) / (1000 * 60 * 60 * 24)));

                                            // Check-in à tarde (+0.5), Check-out de manhã (+0.5)
                                            let leftPx = Math.round((startDiff + 0.5) * CALENDAR_COL_WIDTH + 2);
                                            let rightPx = Math.round((endDiff + 0.5) * CALENDAR_COL_WIDTH - 2);

                                            let roundLeft = "8px";
                                            let roundRight = "8px";

                                            if (leftPx < 0) {
                                                leftPx = 0;
                                                roundLeft = "0px";
                                            }
                                            const maxPx = CALENDAR_TOTAL_DAYS * CALENDAR_COL_WIDTH;
                                            if (rightPx > maxPx) {
                                                rightPx = maxPx;
                                                roundRight = "0px";
                                            }
                                            const widthPx = Math.max(rightPx - leftPx, 18);

                                            const hk = hkByRes.get(r) || hkVerifyTimelineReservation(r, hkIndex);
                                            const barId = resAnchorMap.get(r) || '';

                                            const encData = encodeURIComponent(JSON.stringify({
                                                room: r.room,
                                                checkIn: formatDateKey(r.checkIn),
                                                checkOut: formatDateKey(r.checkOut),
                                                nights: nights,
                                                code: hk.displayCode || r.code || '',
                                                phone: r.phone || '',
                                                summary: r.summary || '',
                                                guestName: hk.displayName,
                                                netAmount: hk.netAmount,
                                                grossAmount: hk.grossAmount,
                                                commission: hk.commission,
                                                invoiced: hk.invoiced,
                                                invoicedValue: hk.invoicedValue,
                                                invoiceSplits: hk.invoiceSplits || null,
                                                hkStatus: hk.status,
                                                hkDetail: hk.hkDetail,
                                                hkDiffs: hk.hkDiffs,
                                                hkSnapshotAt: hk.hkSnapshotAt
                                            })).replace(/'/g, "%27");

                                            let barBorder = `1px solid ${houseStyle.border}`;
                                            let barShadow = houseStyle.shadow;
                                            let barIcon = hk.badgeIcon;
                                            let barBadge = hk.barBadgeText;
                                            if (hk.dismissedOnFirstPage) {
                                                barIcon = '✅';
                                                barBadge = '';
                                            } else if (hk.status === 'missing' || hk.status === 'cancelled_email') {
                                                barBorder = '2px solid #ef4444';
                                                barShadow = '0 2px 8px rgba(239, 68, 68, 0.45)';
                                            } else if (hk.status === 'mismatch') {
                                                barBorder = '2px solid #f59e0b';
                                                barShadow = '0 2px 8px rgba(245, 158, 11, 0.45)';
                                            } else if (hk.status === 'pending_sync') {
                                                barBorder = '2px solid #38bdf8';
                                                barShadow = '0 2px 8px rgba(56, 189, 248, 0.45)';
                                            }

                                            const barTitle = `${rm.name}: ${hk.displayName} | ${formatDateKey(r.checkIn)} até ${formatDateKey(r.checkOut)} (${nights} noites) | Hostkit: ${hk.hkDetail}`;

                                            return `
                                                <div ${barId ? `id="${barId}"` : ''} onclick="window.openTimelineResModal('${encData}')"
                                                    title="${hkEscapeHtml(barTitle)}"
                                                    style="box-sizing: border-box; position: absolute; top: 8px; height: 38px; left: ${leftPx}px; width: ${widthPx}px; background: ${houseStyle.bg}; color: #ffffff; border-radius: ${roundLeft} ${roundRight} ${roundRight} ${roundLeft}; box-shadow: ${barShadow}; display: flex; align-items: center; padding: 0 8px; gap: 5px; font-size: 11.5px; font-weight: 700; cursor: pointer; white-space: nowrap; overflow: hidden; z-index: 10; border: ${barBorder}; transition: transform 0.15s ease, box-shadow 0.15s ease;"
                                                    onmouseover="this.style.transform='scaleY(1.06)'; this.style.zIndex='15';"
                                                    onmouseout="this.style.transform='none'; this.style.zIndex='10';">
                                                    <span style="font-size: 12px; color: #ffffff; flex-shrink: 0; line-height: 1;">${barIcon}</span>
                                                    <span style="min-width: 0; color: #ffffff; font-size: 11.5px; font-weight: 700; line-height: 1.2; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                                                        ${hkEscapeHtml(hk.displayName)}
                                                    </span>
                                                    <span style="color: #ffffff; opacity: 0.9; font-size: 10.5px; font-weight: 600; line-height: 1.2; white-space: nowrap; flex-shrink: ${widthPx >= 75 ? '0' : '1'};">
                                                        (${nights}n)
                                                    </span>
                                                    ${barBadge ? `
                                                        <span style="color: #ffffff; opacity: 0.92; font-size: 10px; font-weight: 700; line-height: 1.2; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                                                            · ${hkEscapeHtml(barBadge)}
                                                        </span>
                                                    ` : ''}
                                                </div>
                                            `;
                                        }).join('')}
                                    </td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
            </div>

            <!-- MODAL DE DETALHES DA RESERVA -->
            <div id="al-timeline-modal" onclick="if (event.target === this) window.closeTimelineResModal()" style="display: none; position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.5); z-index: 9999; align-items: center; justify-content: center; padding: 16px;">
                <div style="background: #ffffff; border-radius: 16px; padding: 24px; max-width: 480px; width: 100%; max-height: 90vh; overflow-y: auto; box-shadow: 0 10px 40px rgba(0,0,0,0.25); position: relative; font-family: 'Plus Jakarta Sans', sans-serif;">
                    <button onclick="window.closeTimelineResModal()" style="position: absolute; top: 16px; right: 16px; background: none; border: none; font-size: 20px; cursor: pointer; color: #94a3b8; font-weight: bold;">✕</button>
                    <div style="font-size: 13px; font-weight: 800; color: #0284c7; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 4px;">Detalhes da Reserva</div>
                    <h2 id="modal-res-room" style="margin: 0 0 12px 0; font-size: 22px; font-weight: 800; color: #0f172a;">Quarto</h2>

                    <div id="modal-res-hk-banner" style="border-radius: 10px; padding: 10px 12px; margin-bottom: 12px; line-height: 1.35;"></div>
                    <div id="modal-res-hk-diffs" style="display: none; border-radius: 10px; padding: 10px 12px; margin-bottom: 14px; line-height: 1.35;"></div>

                    <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 14px; margin-bottom: 10px; display: flex; flex-direction: column; gap: 10px; font-size: 14px;">
                        <div style="display: flex; justify-content: space-between; align-items: baseline; gap: 8px;">
                            <span style="color: #64748b;">Hóspede:</span>
                            <strong id="modal-res-summary" style="color: #0f172a; text-align: right;">—</strong>
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: baseline; gap: 8px;">
                            <span style="color: #64748b;">Check-in:</span>
                            <strong id="modal-res-checkin" style="color: #10b981; text-align: right;">—</strong>
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: baseline; gap: 8px;">
                            <span style="color: #64748b;">Check-out:</span>
                            <strong id="modal-res-checkout" style="color: #ef4444; text-align: right;">—</strong>
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: baseline; gap: 8px;">
                            <span style="color: #64748b;">Duração:</span>
                            <strong id="modal-res-nights" style="color: #0f172a; text-align: right;">—</strong>
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: baseline; gap: 8px; padding-top: 6px; border-top: 1px solid #e2e8f0;">
                            <span style="color: #64748b;">Valor Líquido (Hostkit):</span>
                            <strong id="modal-res-net" style="color: #0f172a; text-align: right;">—</strong>
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: baseline; gap: 8px;">
                            <span style="color: #64748b;">Total Hóspede (c/ comissão):</span>
                            <strong id="modal-res-gross" style="color: #334155; text-align: right;">—</strong>
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: baseline; gap: 8px;">
                            <span style="color: #64748b;">Faturação Hostkit:</span>
                            <strong id="modal-res-invoiced" style="color: #64748b; text-align: right;">—</strong>
                        </div>
                        <div id="modal-res-inv-splits" style="display: none; border-radius: 8px; padding: 8px 10px;"></div>
                        <div style="display: flex; justify-content: space-between; align-items: baseline; gap: 8px; padding-top: 6px; border-top: 1px solid #e2e8f0;">
                            <span style="color: #64748b;">Código Airbnb:</span>
                            <strong id="modal-res-code" style="color: #0284c7; font-family: monospace; text-align: right;">—</strong>
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: baseline; gap: 8px;">
                            <span style="color: #64748b;">Telefone (finais):</span>
                            <strong id="modal-res-phone" style="color: #0f172a; text-align: right;">—</strong>
                        </div>
                    </div>

                    <div id="modal-res-hk-snapshot" style="font-size: 11px; color: #64748b; text-align: right; margin-bottom: 12px;"></div>

                    <div style="display: flex; gap: 8px;">
                        <button onclick="window.closeTimelineResModal()"
                            style="flex: 1; padding: 10px; border-radius: 8px; border: 1px solid #cbd5e1; background: #ffffff; color: #334155; font-weight: 700; cursor: pointer;">
                            Fechar
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;

    result.innerHTML = html;
    const scrollContainer = document.getElementById('timeline-scroll-container');
    if (scrollContainer) {
        scrollContainer.scrollLeft = Math.max(0, (CALENDAR_DAYS_PAST * CALENDAR_COL_WIDTH) - 100);
    }
    requestAnimationFrame(() => {
        window.scrollTimelineToToday(false);
    });
}

function showWorkerView() {
    const isEs = workerLanguage === "es";
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayStr = formatDateKey(today);

    let grouped = {};
    const plan = cloudHistory["_plan"] || {};
    const planKeys = Object.keys(plan);

    if (planKeys.length > 0) {
        planKeys.forEach(key => {
            const entry = plan[key];
            if (!entry || !entry.cleaningKey) return;
            const d = parseDateKey(entry.cleaningKey);
            if (d >= today) {
                const dk = entry.cleaningKey;
                if (!grouped[dk]) grouped[dk] = { date: d, rooms: [] };
                if (!grouped[dk].rooms.some(r => r.room === entry.room)) {
                    grouped[dk].rooms.push({ room: entry.room, sunday: !!entry.sunday, urgent: !!entry.urgent, hasCheckout: entry.hasCheckout, hasCheckin: entry.hasCheckin });
                }
            }
        });
    } else {
        globalReservations.forEach(res => {
            const info = getCleaningInfo(res, globalReservations);
            if (info.date >= today) {
                const dk = formatDateKey(info.date);
                if (!grouped[dk]) grouped[dk] = { date: info.date, rooms: [] };
                if (!grouped[dk].rooms.some(r => r.room === res.room)) {
                    grouped[dk].rooms.push({ room: res.room, sunday: info.sunday, urgent: info.urgent, hasCheckout: info.hasCheckout, hasCheckin: info.hasCheckin });
                }
            }
        });
    }

    // Revisões ativas
    const reviews = cloudHistory["_reviews"] || {};
    Object.keys(reviews).forEach(k => {
        const rev = reviews[k];
        if (!rev || !rev.targetDateKey || !rev.room) return;
        const targetDate = parseDateKey(rev.targetDateKey);
        const cancelledDate = parseDateKey(rev.cancelledOn || todayStr);
        const checkinDate = rev.checkinKey ? parseDateKey(rev.checkinKey) : null;
        const checkoutDate = rev.originalCheckout ? parseDateKey(rev.originalCheckout) : null;

        if (targetDate >= today) {
            if (checkinDate && checkinDate > cancelledDate) return;
            if (checkoutDate && checkoutDate < cancelledDate) return;

            const dk = rev.targetDateKey;
            if (!grouped[dk]) grouped[dk] = { date: targetDate, rooms: [], reviews: [], customCleanings: [] };
            if (!grouped[dk].reviews) grouped[dk].reviews = [];
            if (!grouped[dk].reviews.some(r => r.room === rev.room)) {
                grouped[dk].reviews.push(rev);
            }
        }
    });

    // Limpezas específicas
    customCleanings.forEach(c => {
        if (!c || !c.dateKey || !c.room) return;
        const cDate = parseDateKey(c.dateKey);
        if (cDate >= today) {
            const dk = c.dateKey;
            if (!grouped[dk]) grouped[dk] = { date: cDate, rooms: [], reviews: [], customCleanings: [], notes: [] };
            if (!grouped[dk].customCleanings) grouped[dk].customCleanings = [];
            if (!grouped[dk].customCleanings.some(existing => existing.id === c.id)) {
                grouped[dk].customCleanings.push(c);
            }
        }
    });

    // Notas diárias para a trabalhadora
    dayNotes.forEach(n => {
        if (!n || !n.dateKey || !n.text) return;
        const nDate = parseDateKey(n.dateKey);
        if (nDate >= today) {
            const dk = n.dateKey;
            if (!grouped[dk]) grouped[dk] = { date: nDate, rooms: [], reviews: [], customCleanings: [], notes: [] };
            if (!grouped[dk].notes) grouped[dk].notes = [];
            if (!grouped[dk].notes.some(existing => existing.id === n.id)) {
                grouped[dk].notes.push(n);
            }
        }
    });

    // Filtra limpezas automáticas suprimidas/ignoradas
    Object.keys(grouped).forEach(dk => {
        if (grouped[dk] && Array.isArray(grouped[dk].rooms)) {
            grouped[dk].rooms = grouped[dk].rooms.filter(clean => !isSuppressedCleaning(dk, clean.room));
        }
    });

    const settings = getAppSettings();
    const themeEmoji = getThemeEmoji(currentTheme);

    // Barra de topo para o link do ajudante + Seletor de Idioma
    let html = `
        <div class="top-navbar-row" style="margin-bottom: 14px;">
            <div class="al-badge-title" style="cursor: default;" title="Casas do Martim">
                🏡 Casas do Martim
            </div>
            <div class="floating-menu-container">
                <button onclick="window.toggleFloatingSubMenu(event)" class="menu-trigger-btn" title="${isEs ? 'Opciones' : 'Opções'}">
                    <img src="icone2.jpeg" alt="Menu" class="menu-trigger-img">
                </button>
                <div id="al-floating-sub-items" class="floating-sub-items ${showFloatingSubMenu ? 'menu-expanded' : 'menu-collapsed'}">
                    <div class="theme-popup-wrapper">
                        <button onclick="window.toggleThemePopup(event)" class="clock-btn" title="${isEs ? 'Cambiar Tema' : 'Mudar Tema'}">${themeEmoji}</button>
                        ${buildThemePopupHTML()}
                    </div>
                    ${currentTheme === 'aleatorio' ? `<button onclick="window.rerollRandomTheme(event)" class="clock-btn" title="${isEs ? 'Otro Tema' : 'Outro Tema'}">🎲</button>` : ''}
                </div>
            </div>
        </div>

        <!-- Seletor de Idioma no Topo (Espanhol Default) -->
        <div style="display: flex; justify-content: center; align-items: center; margin-bottom: 22px;">
            <div style="display: inline-flex; background: rgba(0,0,0,0.06); padding: 4px; border-radius: 12px; gap: 4px; border: 1px solid rgba(0,0,0,0.08); box-shadow: 0 2px 6px rgba(0,0,0,0.03);">
                <button onclick="window.setWorkerLanguage('es')"
                    style="padding: 8px 18px; font-size: 14px; font-weight: 800; cursor: pointer; border-radius: 9px; border: none; transition: all 0.2s ease; ${isEs ? 'background: #ffffff; color: #e11d48; box-shadow: 0 2px 8px rgba(0,0,0,0.12);' : 'background: transparent; color: #666;'}">
                    🇪🇸 Español
                </button>
                <button onclick="window.setWorkerLanguage('pt')"
                    style="padding: 8px 18px; font-size: 14px; font-weight: 800; cursor: pointer; border-radius: 9px; border: none; transition: all 0.2s ease; ${!isEs ? 'background: #ffffff; color: #0284c7; box-shadow: 0 2px 8px rgba(0,0,0,0.12);' : 'background: transparent; color: #666;'}">
                    🇵🇹 Português
                </button>
            </div>
        </div>
    `;

    // ══════════════════════════════════════════════════
    // 1. LIMPEZAS DE HOJE (Apenas o dia atual, sem botões de cópia)
    // ══════════════════════════════════════════════════
    const todayData = grouped[todayStr] || { date: today, rooms: [], reviews: [], customCleanings: [], notes: [] };
    const todayRooms = todayData.rooms || [];
    const todayReviews = todayData.reviews || [];
    const todayCustom = todayData.customCleanings || [];
    const todayNotes = todayData.notes || [];
    const hasTodayWork = todayRooms.length > 0 || todayReviews.length > 0 || todayCustom.length > 0;

    const rawDay = today.toLocaleDateString(isEs ? "es-ES" : "pt-PT", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    const capitalizedDay = rawDay.charAt(0).toUpperCase() + rawDay.slice(1);

    let todayBodyHtml = "";
    if (todayNotes.length > 0) {
        todayNotes.forEach(n => {
            todayBodyHtml += `
                <div style="margin: 6px 0 10px 0; padding: 9px 12px; background: rgba(245,158,11,0.14); border-left: 4px solid #f59e0b; border-radius: 8px; font-size: 14px; color: #92400e;">
                    📝 <b>${isEs ? 'Nota:' : 'Nota:'}</b> ${hkEscapeHtml(n.text)}
                </div>
            `;
        });
    }

    if (hasTodayWork) {
        // Tarefas de Lixo
        const gTasks = getGarbageTasks(today);
        gTasks.forEach(gt => {
            const taskText = isEs ? gt.es : gt.pt;
            todayBodyHtml += `<div style="margin-bottom: 6px; font-size: 15px; font-weight: 700; color: #0284c7;">${taskText}</div>`;
        });

        // Revisões
        if (todayReviews.length > 0) {
            todayReviews.forEach(rev => {
                todayBodyHtml += `
                    <div style="margin: 6px 0; padding: 8px 12px; background: rgba(245,158,11,0.08); border-left: 4px solid #f59e0b; border-radius: 6px; font-size: 14px;">
                        🔍 <b>${isEs ? 'Revisar limpieza:' : 'Rever limpeza:'} ${rev.room}</b> <span style="font-size: 12px; color: #666;">(${isEs ? 'estancia cancelada' : 'estadia cancelada'})</span>
                    </div>
                `;
            });
        }

        // Quartos regulares
        todayRooms.sort((a, b) => a.room.localeCompare(b.room)).forEach(clean => {
            let hCo = clean.hasCheckout;
            let hCi = clean.hasCheckin;
            let tH = "";
            if (hCo === undefined || hCi === undefined) {
                hCo = globalReservations.some(r => r.room === clean.room && sameDay(r.checkOut, today));
                hCi = clean.urgent || globalReservations.some(r => r.room === clean.room && sameDay(r.checkIn, today));
            }
            if (hCo && hCi) {
                tH = isEs ? " <b>(sale y entra)</b>" : " <b>(sai e entra)</b>";
            } else if (hCo) {
                tH = isEs ? " <b>(sale hoy)</b>" : " <b>(sai hoje)</b>";
            } else if (hCi) {
                tH = isEs ? " <b>(entrada hoy)</b>" : " <b>(entrada hoje)</b>";
            }

            const em = (clean.urgent || hCi) ? "⚠️" : "🧹";
            const bedConfig = ROOM_BEDS_INFO[clean.room];
            const bedText = bedConfig ? (isEs ? bedConfig.es : bedConfig.pt) : "";
            const bedHtml = bedText ? ` <span style="font-size: 13px; opacity: 0.8; font-weight: 600; color: #7c3aed;">(${bedText})</span>` : "";

            todayBodyHtml += `<div style="font-size: 15px; margin: 4px 0;">${em} <b>${clean.room}</b>${bedHtml}${tH}</div>`;
        });

        // Limpezas específicas
        todayCustom.forEach(c => {
            const bedConfig = ROOM_BEDS_INFO[c.room];
            const bedText = bedConfig ? (isEs ? bedConfig.es : bedConfig.pt) : "";
            const bedHtml = bedText ? ` <span style="font-size: 13px; opacity: 0.8; font-weight: 600; color: #7c3aed;">(${bedText})</span>` : "";

            todayBodyHtml += `
                <div style="font-size: 15px; margin: 4px 0;">
                    🧹 <b>${c.room}</b> <span style="background: rgba(139,92,246,0.12); color: #7c3aed; font-size: 11px; font-weight: bold; padding: 2px 7px; border-radius: 6px;">${isEs ? 'Específica' : 'Específica'}</span>${bedHtml}${c.note ? ` <i style="color: #666; font-size: 13px;">(${c.note})</i>` : ''}
                </div>
            `;
        });

        if (settings.includeAddresses) {
            todayBodyHtml += `
                <div style="margin-top: 14px; padding-top: 10px; border-top: 1px dashed rgba(0,0,0,0.1); font-size: 12px; color: #666; line-height: 1.5;">
                    <div>📍 <b>${isEs ? 'Dirección Impasse:' : 'Morada Impasse:'}</b> Impasse Romeiras 6 ${isEs ? '(Impasse 1 y 5: nº 8)' : '(Impasse 1 e 5: nº 8)'}</div>
                    <div>📍 <b>${isEs ? 'Dirección Funchal (Achada):' : 'Morada Funchal (Achada):'}</b> Beco da Achada 3</div>
                </div>
            `;
        }
    } else if (todayNotes.length === 0) {
        todayBodyHtml = `
            <div style="padding: 14px 0; font-size: 15px; color: #059669; font-weight: 600; display: flex; align-items: center; gap: 8px;">
                <span>✨</span> <span>${isEs ? '¡No hay limpiezas programadas para hoy! Día libre.' : 'Sem limpezas programadas para hoje! Dia de folga.'}</span>
            </div>
        `;
    } else {
        todayBodyHtml += `
            <div style="padding: 6px 0 4px 0; font-size: 14px; color: #059669; font-weight: 600; display: flex; align-items: center; gap: 8px;">
                <span>✨</span> <span>${isEs ? 'Sin limpiezas programadas para hoy (ver nota arriba).' : 'Sem limpezas programadas para hoje (ver nota acima).'}</span>
            </div>
        `;
    }

    html += `
        <!-- Secção 1: Limpezas de Hoje -->
        <div style="border: 1px solid #ddd; border-radius: 16px; padding: 20px; margin-bottom: 22px; background-color: #f8f9fa; border-left: 6px solid #007bff; box-shadow: 0 4px 14px rgba(0,123,255,0.08);">
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 12px;">
                <div>
                    <h2 style="margin: 0; font-size: 20px; color: #007bff;">${isEs ? '🧹 Limpiezas de Hoy' : '🧹 Limpezas de Hoje'}</h2>
                    <div style="font-size: 13px; opacity: 0.75; font-weight: 600; margin-top: 2px;">📅 ${capitalizedDay}</div>
                </div>
            </div>
            <div style="margin-top: 10px;">
                ${todayBodyHtml}
            </div>
        </div>
    `;

    // ══════════════════════════════════════════════════
    // 2. LIMPEZAS DE AMANHÃ (Dia Seguinte)
    // ══════════════════════════════════════════════════
    const tomorrow = addDays(today, 1);
    const tomorrowStr = formatDateKey(tomorrow);
    const tomorrowData = grouped[tomorrowStr] || { date: tomorrow, rooms: [], reviews: [], customCleanings: [], notes: [] };
    const tomorrowRooms = tomorrowData.rooms || [];
    const tomorrowReviews = tomorrowData.reviews || [];
    const tomorrowCustom = tomorrowData.customCleanings || [];
    const tomorrowNotes = tomorrowData.notes || [];
    const hasTomorrowWork = tomorrowRooms.length > 0 || tomorrowReviews.length > 0 || tomorrowCustom.length > 0;

    const rawTomorrowDay = tomorrow.toLocaleDateString(isEs ? "es-ES" : "pt-PT", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    const capitalizedTomorrowDay = rawTomorrowDay.charAt(0).toUpperCase() + rawTomorrowDay.slice(1);

    let tomorrowBodyHtml = "";
    if (tomorrowNotes.length > 0) {
        tomorrowNotes.forEach(n => {
            tomorrowBodyHtml += `
                <div style="margin: 6px 0 10px 0; padding: 9px 12px; background: rgba(245,158,11,0.14); border-left: 4px solid #f59e0b; border-radius: 8px; font-size: 14px; color: #92400e;">
                    📝 <b>${isEs ? 'Nota:' : 'Nota:'}</b> ${hkEscapeHtml(n.text)}
                </div>
            `;
        });
    }

    if (hasTomorrowWork) {
        // Tarefas de Lixo de amanhã
        const gTasksTomorrow = getGarbageTasks(tomorrow);
        gTasksTomorrow.forEach(gt => {
            const taskText = isEs ? gt.es : gt.pt;
            tomorrowBodyHtml += `<div style="margin-bottom: 6px; font-size: 15px; font-weight: 700; color: #0284c7;">${taskText}</div>`;
        });

        // Revisões de amanhã
        if (tomorrowReviews.length > 0) {
            tomorrowReviews.forEach(rev => {
                tomorrowBodyHtml += `
                    <div style="margin: 6px 0; padding: 8px 12px; background: rgba(245,158,11,0.08); border-left: 4px solid #f59e0b; border-radius: 6px; font-size: 14px;">
                        🔍 <b>${isEs ? 'Revisar limpieza:' : 'Rever limpeza:'} ${rev.room}</b> <span style="font-size: 12px; color: #666;">(${isEs ? 'estancia cancelada' : 'estadia cancelada'})</span>
                    </div>
                `;
            });
        }

        // Quartos regulares de amanhã
        tomorrowRooms.sort((a, b) => a.room.localeCompare(b.room)).forEach(clean => {
            let hCo = clean.hasCheckout;
            let hCi = clean.hasCheckin;
            let tH = "";
            if (hCo === undefined || hCi === undefined) {
                hCo = globalReservations.some(r => r.room === clean.room && sameDay(r.checkOut, tomorrow));
                hCi = clean.urgent || globalReservations.some(r => r.room === clean.room && sameDay(r.checkIn, tomorrow));
            }
            if (hCo && hCi) {
                tH = isEs ? " <b>(sale y entra)</b>" : " <b>(sai e entra)</b>";
            } else if (hCo) {
                tH = isEs ? " <b>(sale mañana)</b>" : " <b>(sai amanhã)</b>";
            } else if (hCi) {
                tH = isEs ? " <b>(entrada mañana)</b>" : " <b>(entrada amanhã)</b>";
            }

            const em = (clean.urgent || hCi) ? "⚠️" : "🧹";
            const bedConfig = ROOM_BEDS_INFO[clean.room];
            const bedText = bedConfig ? (isEs ? bedConfig.es : bedConfig.pt) : "";
            const bedHtml = bedText ? ` <span style="font-size: 13px; opacity: 0.8; font-weight: 600; color: #7c3aed;">(${bedText})</span>` : "";

            tomorrowBodyHtml += `<div style="font-size: 15px; margin: 4px 0;">${em} <b>${clean.room}</b>${bedHtml}${tH}</div>`;
        });

        // Limpezas específicas de amanhã
        tomorrowCustom.forEach(c => {
            const bedConfig = ROOM_BEDS_INFO[c.room];
            const bedText = bedConfig ? (isEs ? bedConfig.es : bedConfig.pt) : "";
            const bedHtml = bedText ? ` <span style="font-size: 13px; opacity: 0.8; font-weight: 600; color: #7c3aed;">(${bedText})</span>` : "";

            tomorrowBodyHtml += `
                <div style="font-size: 15px; margin: 4px 0;">
                    🧹 <b>${c.room}</b> <span style="background: rgba(139,92,246,0.12); color: #7c3aed; font-size: 11px; font-weight: bold; padding: 2px 7px; border-radius: 6px;">${isEs ? 'Específica' : 'Específica'}</span>${bedHtml}${c.note ? ` <i style="color: #666; font-size: 13px;">(${c.note})</i>` : ''}
                </div>
            `;
        });

        if (settings.includeAddresses) {
            tomorrowBodyHtml += `
                <div style="margin-top: 14px; padding-top: 10px; border-top: 1px dashed rgba(0,0,0,0.1); font-size: 12px; color: #666; line-height: 1.5;">
                    <div>📍 <b>${isEs ? 'Dirección Impasse:' : 'Morada Impasse:'}</b> Impasse Romeiras 6 ${isEs ? '(Impasse 1 y 5: nº 8)' : '(Impasse 1 e 5: nº 8)'}</div>
                    <div>📍 <b>${isEs ? 'Dirección Funchal (Achada):' : 'Morada Funchal (Achada):'}</b> Beco da Achada 3</div>
                </div>
            `;
        }
    } else if (tomorrowNotes.length === 0) {
        tomorrowBodyHtml = `
            <div style="padding: 14px 0; font-size: 15px; color: #059669; font-weight: 600; display: flex; align-items: center; gap: 8px;">
                <span>✨</span> <span>${isEs ? '¡No hay limpiezas programadas para mañana!' : 'Sem limpezas programadas para amanhã!'}</span>
            </div>
        `;
    } else {
        tomorrowBodyHtml += `
            <div style="padding: 6px 0 4px 0; font-size: 14px; color: #059669; font-weight: 600; display: flex; align-items: center; gap: 8px;">
                <span>✨</span> <span>${isEs ? 'Sin limpiezas programadas para mañana (ver nota arriba).' : 'Sem limpezas programadas para amanhã (ver nota acima).'}</span>
            </div>
        `;
    }

    html += `
        <!-- Secção 2: Limpezas de Amanhã -->
        <div style="border: 1px solid #ddd; border-radius: 16px; padding: 20px; margin-bottom: 22px; background-color: #f8f9fa; border-left: 6px solid #6366f1; box-shadow: 0 4px 14px rgba(99,102,241,0.08);">
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 12px;">
                <div>
                    <h2 style="margin: 0; font-size: 20px; color: #4f46e5;">${isEs ? '📅 Limpiezas de Mañana' : '📅 Limpezas de Amanhã'}</h2>
                    <div style="font-size: 13px; opacity: 0.75; font-weight: 600; margin-top: 2px;">📅 ${capitalizedTomorrowDay}</div>
                </div>
            </div>
            <div style="margin-top: 10px;">
                ${tomorrowBodyHtml}
            </div>
        </div>
    `;

    // ══════════════════════════════════════════════════
    // 3. REGISTO DE PONTO / HORÁRIO DE HOJE
    // ══════════════════════════════════════════════════
    if (!cloudHistory["_timeclock"] || typeof cloudHistory["_timeclock"] !== 'object') {
        cloudHistory["_timeclock"] = {};
    }
    const currentShift = cloudHistory["_timeclock"][todayStr] || null;

    let timeclockBodyHtml = "";
    const now = new Date();
    const formatTimeOffset = (mins) => {
        const d = new Date(now.getTime() - mins * 60 * 1000);
        return d.toLocaleTimeString(isEs ? "es-ES" : "pt-PT", { hour: "2-digit", minute: "2-digit" });
    };

    if (!currentShift || currentShift.status === "not_started") {
        timeclockBodyHtml = `
            <div style="display: flex; flex-direction: column; gap: 12px;">
                <div style="font-size: 14px; opacity: 0.85; line-height: 1.4;">
                    ${isEs ? 'Marca la hora de entrada al empezar tu jornada de trabajo:' : 'Marca a hora de entrada ao começares a trabalhar hoje:'}
                </div>
                <div>
                    <button onclick="window.toggleCheckInOptions(event)"
                        style="padding: 12px 22px; font-size: 15px; font-weight: 800; cursor: pointer; border-radius: 12px; border: none; background: linear-gradient(135deg, #10b981, #059669); color: white; box-shadow: 0 4px 14px rgba(16,185,129,0.3); display: inline-flex; align-items: center; gap: 8px; transition: transform 0.15s ease;">
                        <span>🟢</span> <span>${isEs ? 'Empezar Día (Marcar Entrada)' : 'Começar Dia (Marcar Entrada)'}</span>
                    </button>
                </div>
                ${showCheckInOptions ? `
                    <div style="background: rgba(255,255,255,0.95); border: 2px solid #10b981; border-radius: 14px; padding: 14px; margin-top: 4px; box-shadow: 0 6px 20px rgba(0,0,0,0.08); animation: popupFadeIn 0.2s ease;">
                        <div style="font-size: 13px; font-weight: 700; color: #059669; margin-bottom: 10px; text-transform: uppercase; letter-spacing: 0.5px;">
                            ${isEs ? 'Selecciona la hora de entrada:' : 'Seleciona a hora de entrada:'}
                        </div>
                        <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                            <button onclick="window.recordWorkerCheckIn(0)"
                                style="padding: 10px 18px; font-size: 14px; font-weight: 800; cursor: pointer; border-radius: 10px; border: 1.5px solid #10b981; background: #ffffff; color: #059669; box-shadow: 0 2px 6px rgba(16,185,129,0.15);">
                                ⏱️ ${isEs ? 'Ahora' : 'Agora'} (${formatTimeOffset(0)})
                            </button>
                            <button onclick="window.recordWorkerCheckIn(15)"
                                style="padding: 10px 18px; font-size: 14px; font-weight: 800; cursor: pointer; border-radius: 10px; border: 1.5px solid #10b981; background: #ffffff; color: #059669; box-shadow: 0 2px 6px rgba(16,185,129,0.15);">
                                ⏱️ ${isEs ? 'Hace 15 min' : 'Há 15 min'} (${formatTimeOffset(15)})
                            </button>
                        </div>
                    </div>
                ` : ''}
            </div>
        `;
    } else if (currentShift.status === "in_progress") {
        timeclockBodyHtml = `
            <div style="display: flex; flex-direction: column; gap: 12px;">
                <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; padding: 12px 16px; background: rgba(16,185,129,0.12); border-left: 5px solid #10b981; border-radius: 10px;">
                    <div style="display: flex; align-items: center; gap: 8px;">
                        <span style="font-size: 20px;">🟢</span>
                        <div>
                            <strong style="font-size: 15px; color: #065f46;">${isEs ? 'Jornada en curso' : 'Jornada em curso'}</strong>
                            <div style="font-size: 13px; color: #047857; margin-top: 1px;">
                                ${isEs ? 'Entrada marcada a las' : 'Entrada marcada às'} <b>${currentShift.inTime}</b>
                            </div>
                        </div>
                    </div>
                    <div>
                        <button onclick="window.resetWorkerShift()" style="font-size: 12px; color: #6b7280; background: none; border: none; text-decoration: underline; cursor: pointer; padding: 4px;">
                            ${isEs ? 'Corregir entrada' : 'Corrigir entrada'}
                        </button>
                    </div>
                </div>

                <div>
                    <button onclick="window.toggleCheckOutOptions(event)"
                        style="padding: 12px 22px; font-size: 15px; font-weight: 800; cursor: pointer; border-radius: 12px; border: none; background: linear-gradient(135deg, #ef4444, #dc2626); color: white; box-shadow: 0 4px 14px rgba(239,68,68,0.3); display: inline-flex; align-items: center; gap: 8px; transition: transform 0.15s ease;">
                        <span>🔴</span> <span>${isEs ? 'Terminar Día (Marcar Salida)' : 'Acabar Dia (Marcar Saída)'}</span>
                    </button>
                </div>

                ${showCheckOutOptions ? `
                    <div style="background: rgba(255,255,255,0.95); border: 2px solid #ef4444; border-radius: 14px; padding: 14px; margin-top: 4px; box-shadow: 0 6px 20px rgba(0,0,0,0.08); animation: popupFadeIn 0.2s ease;">
                        <div style="font-size: 13px; font-weight: 700; color: #dc2626; margin-bottom: 10px; text-transform: uppercase; letter-spacing: 0.5px;">
                            ${isEs ? 'Selecciona la hora de salida:' : 'Seleciona a hora de saída:'}
                        </div>
                        <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                            <button onclick="window.recordWorkerCheckOut(0)"
                                style="padding: 9px 14px; font-size: 13px; font-weight: 800; cursor: pointer; border-radius: 9px; border: 1.5px solid #ef4444; background: #ffffff; color: #dc2626;">
                                ⏱️ ${isEs ? 'Ahora' : 'Agora'} (${formatTimeOffset(0)})
                            </button>
                            <button onclick="window.recordWorkerCheckOut(15)"
                                style="padding: 9px 14px; font-size: 13px; font-weight: 800; cursor: pointer; border-radius: 9px; border: 1.5px solid #ef4444; background: #ffffff; color: #dc2626;">
                                ⏱️ ${isEs ? 'Hace 15 min' : 'Há 15 min'} (${formatTimeOffset(15)})
                            </button>
                            <button onclick="window.recordWorkerCheckOut(30)"
                                style="padding: 9px 14px; font-size: 13px; font-weight: 800; cursor: pointer; border-radius: 9px; border: 1.5px solid #ef4444; background: #ffffff; color: #dc2626;">
                                ⏱️ ${isEs ? 'Hace 30 min' : 'Há 30 min'} (${formatTimeOffset(30)})
                            </button>
                            <button onclick="window.recordWorkerCheckOut(60)"
                                style="padding: 9px 14px; font-size: 13px; font-weight: 800; cursor: pointer; border-radius: 9px; border: 1.5px solid #ef4444; background: #ffffff; color: #dc2626;">
                                ⏱️ ${isEs ? 'Hace 1 hora' : 'Há 1 hora'} (${formatTimeOffset(60)})
                            </button>
                            <button onclick="window.recordWorkerCheckOut(120)"
                                style="padding: 9px 14px; font-size: 13px; font-weight: 800; cursor: pointer; border-radius: 9px; border: 1.5px solid #ef4444; background: #ffffff; color: #dc2626;">
                                ⏱️ ${isEs ? 'Hace 2 horas' : 'Há 2 horas'} (${formatTimeOffset(120)})
                            </button>
                        </div>
                    </div>
                ` : ''}
            </div>
        `;
    } else if (currentShift.status === "completed") {
        const pData = getPayrollData();
        const pItem = (pData.pendingWork || []).find(w => w.id === currentShift.workId || w.dateKey === todayStr);
        if (pItem) {
            if (pItem.hours !== undefined) currentShift.hours = pItem.hours;
            if (pItem.amount !== undefined) currentShift.amount = pItem.amount;
            if (pItem.checkInTime) currentShift.inTime = pItem.checkInTime;
            if (pItem.checkOutTime) currentShift.outTime = pItem.checkOutTime;
        }

        const isTodayHostEdited = pItem ? (isWorkerWorkEntry(pItem) && isWorkEditedByHost(pItem)) : !!currentShift.editedByHost;
        const hoursFmt = (currentShift.hours || 0).toString().replace('.', ',');
        const amtVal = (currentShift.amount !== undefined && !isNaN(currentShift.amount)) ? currentShift.amount : ((currentShift.hours || 0) * 11);
        const amtFmt = amtVal.toLocaleString(isEs ? 'es-ES' : 'pt-PT', { style: 'currency', currency: 'EUR' });

        timeclockBodyHtml = `
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; padding: 14px 18px; background: ${isTodayHostEdited ? 'rgba(245,158,11,0.12)' : 'rgba(16,185,129,0.1)'}; border: 2px solid ${isTodayHostEdited ? '#f59e0b' : '#10b981'}; border-radius: 12px;">
                <div style="display: flex; align-items: center; gap: 12px;">
                    <span style="font-size: 26px;">${isTodayHostEdited ? '✏️' : '✅'}</span>
                    <div>
                        <div style="font-size: 15px; font-weight: 800; color: ${isTodayHostEdited ? '#9a3412' : '#065f46'}; display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                            <span>${isTodayHostEdited
                                ? (isEs ? 'Horario modificado por el host' : 'Horário alterado pelo host')
                                : (isEs ? '¡Día de trabajo completado y registrado!' : 'Dia de trabalho concluído e registado!')}</span>
                            ${isTodayHostEdited ? `<span style="background: linear-gradient(135deg, #c2410c, #b45309); color: #ffffff; padding: 2px 8px; border-radius: 6px; font-size: 11px; font-weight: 800;">✏️ ${isEs ? 'Modificada por el host' : 'Mudada pelo host'}</span>` : ''}
                        </div>
                        <div style="font-size: 13px; color: ${isTodayHostEdited ? '#b45309' : '#047857'}; margin-top: 2px;">
                            ${currentShift.inTime} – ${currentShift.outTime} • <strong>${hoursFmt} horas</strong> (${amtFmt})
                        </div>
                        <div style="font-size: 12px; color: ${isTodayHostEdited ? '#b45309' : '#059669'}; margin-top: 2px; font-weight: 600;">
                            ${isEs ? '💰 Añadido a tus pagos pendientes abajo' : '💰 Adicionado aos teus pagamentos pendentes abaixo'}
                        </div>
                    </div>
                </div>
                <div>
                    <button onclick="window.resetWorkerShift()"
                        style="padding: 7px 14px; font-size: 12px; cursor: pointer; border-radius: 8px; border: 1px solid ${isTodayHostEdited ? '#f59e0b' : '#10b981'}; background: #ffffff; color: ${isTodayHostEdited ? '#b45309' : '#059669'}; font-weight: bold;">
                        ✏️ ${isEs ? 'Corregir / Reiniciar' : 'Corrigir / Reiniciar'}
                    </button>
                </div>
            </div>
        `;
    }

    html += `
        <!-- Secção 3: Registo de Horário de Hoje (Ponto) -->
        <div style="border: 2px solid #10b981; border-radius: 16px; padding: 20px; margin-bottom: 22px; background: #f0fdf4; border-left: 6px solid #10b981; box-shadow: 0 4px 14px rgba(16,185,129,0.1);">
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 12px;">
                <div>
                    <h2 style="margin: 0; font-size: 20px; color: #047857;">${isEs ? '⏱️ Registro de Horario de Hoy' : '⏱️ Registo de Horário de Hoje'}</h2>
                    <div style="font-size: 13px; opacity: 0.75; font-weight: 600; margin-top: 2px;">Tarifa: 11,00 € / hora</div>
                </div>
            </div>
            <div style="margin-top: 10px;">
                ${timeclockBodyHtml}
            </div>
        </div>
    `;

    // ══════════════════════════════════════════════════
    // 4. PRÓXIMOS 10 DIAS DE TRABALHO (Sem botões de cópia)
    // ══════════════════════════════════════════════════
    const pills = [];
    const upcomingNotes10 = [];
    for (let i = 0; i < 10; i++) {
        const d = addDays(today, i);
        const dk = formatDateKey(d);
        const dayData = grouped[dk];
        const rooms = (dayData && dayData.rooms) ? dayData.rooms : [];
        const revs = (dayData && dayData.reviews) ? dayData.reviews : [];
        const customList = (dayData && dayData.customCleanings) ? dayData.customCleanings : [];
        const dayNoteList = (dayData && dayData.notes) ? dayData.notes : [];
        dayNoteList.forEach(n => upcomingNotes10.push({ date: d, text: n.text }));
        const totalItems = rooms.length + revs.length + customList.length;
        const hasWork = totalItems > 0;

        const isToday = i === 0;
        const isSun = d.getDay() === 0;
        const weekdayShort = d.toLocaleDateString(isEs ? "es-ES" : "pt-PT", { weekday: "short" }).replace('.', '').toUpperCase();
        const dayNum = d.getDate();

        let pillBg = 'rgba(255,255,255,0.9)';
        let pillBorder = '1px solid rgba(255,255,255,0.5)';
        let pillColor = '#4b5563';
        let badgeEmoji = '😴';
        let badgeText = isEs ? 'Libre' : 'Folga';
        let badgeBg = 'rgba(0,0,0,0.06)';
        let badgeColor = '#666';

        if (hasWork) {
            const roomLabel = isEs ? (totalItems > 1 ? 'habs.' : 'hab.') : (totalItems > 1 ? 'qtos' : 'qto');
            if (isSun) {
                pillBg = '#ffffff';
                pillBorder = '2px solid #ef4444';
                pillColor = '#dc2626';
                badgeEmoji = '🔴';
                badgeText = `${totalItems} ${roomLabel}`;
                badgeBg = '#ef4444';
                badgeColor = '#ffffff';
            } else {
                pillBg = '#ffffff';
                pillBorder = '2px solid #10b981';
                pillColor = '#059669';
                badgeEmoji = '🧹';
                badgeText = `${totalItems} ${roomLabel}`;
                badgeBg = '#10b981';
                badgeColor = '#ffffff';
            }
        }

        const todayLabel = isEs ? 'HOY' : 'HOJE';
        const noteTagHtml = dayNoteList.length > 0 ? ' <span title="Nota">📝</span>' : '';

        pills.push(`
            <div style="flex: 1; min-width: 60px; max-width: 84px; text-align: center; padding: 10px 4px; border-radius: 12px; background: ${pillBg}; border: ${pillBorder}; font-size: 11px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; ${isToday ? 'box-shadow: 0 0 0 2px #facc15;' : ''}">
                <div style="font-weight: 800; font-size: 10px; opacity: 0.85; text-transform: uppercase; color: ${pillColor};">${isToday ? todayLabel : weekdayShort}${noteTagHtml}</div>
                <div style="font-size: 16px; font-weight: 900; color: ${pillColor};">${dayNum}</div>
                <div style="font-size: 10px; font-weight: 800; padding: 2px 6px; border-radius: 6px; background: ${badgeBg}; color: ${badgeColor}; white-space: nowrap; display: flex; align-items: center; gap: 2px;">
                    <span>${badgeEmoji}</span> <span>${badgeText}</span>
                </div>
            </div>
        `);
    }

    const upcomingNotes10Html = upcomingNotes10.length > 0 ? `
        <div style="margin-top: 12px; padding-top: 10px; border-top: 1px solid rgba(255,255,255,0.22); display: flex; flex-direction: column; gap: 6px;">
            ${upcomingNotes10.map(item => {
                const lbl = item.date.toLocaleDateString(isEs ? "es-ES" : "pt-PT", { weekday: "short", day: "numeric", month: "short" });
                return `<div style="background: rgba(255,255,255,0.16); padding: 6px 10px; border-radius: 8px; font-size: 13px; color: #ffffff;">📝 <b>${hkEscapeHtml(lbl)}:</b> ${hkEscapeHtml(item.text)}</div>`;
            }).join('')}
        </div>
    ` : '';

    html += `
        <!-- Secção 2: Próximos 10 dias de trabalho -->
        <div style="margin: 14px 0 22px 0; padding: 16px 18px; border-radius: 16px; background: linear-gradient(135deg, #6366f1, #4f46e5); color: #ffffff; border: 2px solid #4338ca; box-shadow: 0 6px 20px rgba(99,102,241,0.25);">
            <div style="font-size: 16px; font-weight: 800; color: #ffffff; display: flex; align-items: center; gap: 8px; margin-bottom: 12px;">
                <span>📅</span> <span>${isEs ? 'Próximos 10 días de trabajo' : 'Próximos 10 dias de trabalho'}</span>
            </div>
            <div style="display: flex; gap: 8px; overflow-x: auto; padding-bottom: 4px; scrollbar-width: thin;">
                ${pills.join("")}
            </div>
            ${upcomingNotes10Html}
        </div>
    `;

    // ══════════════════════════════════════════════════
    // 3. PAGAMENTOS & HISTÓRICO (Sem botões de cópia)
    // ══════════════════════════════════════════════════
    const pData = getPayrollData();
    const pendingList = pData.pendingWork || [];
    const settlementsList = pData.settlements || [];
    const totalPendingHours = pendingList.reduce((sum, w) => sum + (parseFloat(w.hours) || 0), 0);
    const totalPendingAmount = pendingList.reduce((sum, w) => sum + (parseFloat(w.amount) || 0), 0);

    const formattedPendingAmount = totalPendingAmount.toLocaleString(isEs ? 'es-ES' : 'pt-PT', { style: 'currency', currency: 'EUR' });
    const formattedPendingHours = (Math.round(totalPendingHours * 100) / 100).toString().replace('.', ',');

    html += `
        <div style="border: 1px solid #ddd; border-radius: 16px; padding: 20px; margin-top: 22px; background-color: #f8f9fa; border-left: 6px solid #8b5cf6; box-shadow: 0 4px 14px rgba(139,92,246,0.08);">
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 16px;">
                <div>
                    <h2 style="margin: 0; font-size: 20px; color: #7c3aed;">${isEs ? '💶 Pagos y Horas de Trabajo' : '💶 Pagamentos & Horas de Trabalho'}</h2>
                    <div style="font-size: 13px; opacity: 0.75; font-weight: 600; margin-top: 2px;">${isEs ? 'Tarifa: 11,00 € / hora' : 'Tarifa: 11,00 € / hora'}</div>
                </div>
            </div>

            <!-- Separadores / Tabs de Pagamentos -->
            <div style="display: flex; gap: 8px; margin-bottom: 18px; border-bottom: 2px solid rgba(0,0,0,0.06); padding-bottom: 12px; flex-wrap: wrap;">
                <button onclick="window.toggleWorkerPaymentsTab(false)"
                    style="padding: 9px 16px; font-size: 13px; font-weight: bold; cursor: pointer; border-radius: 10px; border: none; transition: all 0.2s ease; ${!showWorkerPaymentsHistory ? 'background: #8b5cf6; color: white; box-shadow: 0 4px 12px rgba(139,92,246,0.35);' : 'background: rgba(0,0,0,0.05); color: #555;'}">
                    ${isEs ? '⏳ Horas por Pagar' : '⏳ Horas a Pagar'} (${pendingList.length})
                </button>
                <button onclick="window.toggleWorkerPaymentsTab(true)"
                    style="padding: 9px 16px; font-size: 13px; font-weight: bold; cursor: pointer; border-radius: 10px; border: none; transition: all 0.2s ease; ${showWorkerPaymentsHistory ? 'background: #8b5cf6; color: white; box-shadow: 0 4px 12px rgba(139,92,246,0.35);' : 'background: rgba(0,0,0,0.05); color: #555;'}">
                    ${isEs ? '📜 Historial de Pagos' : '📜 Histórico de Pagamentos'} (${settlementsList.length})
                </button>
            </div>
    `;

    if (!showWorkerPaymentsHistory) {
        // ── Tab 1: Horas / Pagamentos Pendentes ──
        const statusLabel = isEs
            ? (totalPendingAmount > 0 ? '⚠️ Total Pendiente de Pago' : '✅ Sin Pagos Pendientes')
            : (totalPendingAmount > 0 ? '⚠️ Total a Pagar Acumulado' : '✅ Sem Pagamentos Pendentes');

        const hoursDesc = isEs
            ? `<strong>${formattedPendingHours}</strong> horas de trabajo acumuladas (11,00 € / hora)`
            : `<strong>${formattedPendingHours}</strong> horas de trabalho acumuladas (11,00 € / hora)`;

        html += `
            <!-- Cartão do Total Pendente -->
            <div style="background: linear-gradient(135deg, rgba(239,68,68,0.08), rgba(245,158,11,0.08)); border: 2px solid ${totalPendingAmount > 0 ? '#ef4444' : '#10b981'}; border-radius: 14px; padding: 16px; margin-bottom: 18px;">
                <div style="font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; color: ${totalPendingAmount > 0 ? '#dc2626' : '#059669'};">
                    ${statusLabel}
                </div>
                <div style="font-size: 30px; font-weight: 900; color: ${totalPendingAmount > 0 ? '#dc2626' : '#059669'}; margin: 4px 0 2px 0;">
                    ${formattedPendingAmount}
                </div>
                <div style="font-size: 13px; opacity: 0.85;">
                    ${hoursDesc}
                </div>
            </div>

            <h3 style="font-size: 16px; margin: 0 0 12px 0; color: #333;">${isEs ? '📋 Detalle de Días Acumulados:' : '📋 Detalhe dos Dias Acumulados:'}</h3>
        `;

        if (pendingList.length === 0) {
            html += `
                <div style="padding: 16px; text-align: center; border: 1.5px dashed rgba(0,0,0,0.12); border-radius: 12px; color: #666; font-size: 14px;">
                    ${isEs ? '✨ No hay horas ni importes pendientes de pago.' : '✨ Não há horas nem valores pendentes de pagamento.'}
                </div>
            `;
        } else {
            html += `<div style="display: flex; flex-direction: column; gap: 8px;">`;
            pendingList.forEach(item => {
                const d = parseDateKey(item.dateKey);
                const dayLabel = d.toLocaleDateString(isEs ? "es-ES" : "pt-PT", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
                const capitalizedDayItem = dayLabel.charAt(0).toUpperCase() + dayLabel.slice(1);
                const detailStr = isEs ? formatWorkItemLabelES(item) : formatWorkItemLabelPT(item);
                const itemAmount = (item.amount !== undefined && !isNaN(item.amount))
                    ? item.amount
                    : (((parseFloat(item.hours) || 0) * 11) + (parseFloat(item.extraMoney) || 0));
                const formattedItemAmount = itemAmount.toLocaleString(isEs ? 'es-ES' : 'pt-PT', { style: 'currency', currency: 'EUR' });

                const isByWorker = isWorkerWorkEntry(item);
                const isHostEdited = isByWorker && isWorkEditedByHost(item);
                const timeRangeStr = formatWorkTimeRangeStr(item, isEs);
                const cardBg = isHostEdited ? '#fffbeb' : (isByWorker ? '#f0fdf4' : 'rgba(255,255,255,0.7)');
                const cardBorder = isHostEdited ? '2px solid #f59e0b' : (isByWorker ? '2px solid #10b981' : '1px solid rgba(0,0,0,0.08)');
                const titleColor = isHostEdited ? '#9a3412' : (isByWorker ? '#065f46' : '#111');
                const subColor = isHostEdited ? '#b45309' : (isByWorker ? '#047857' : '#555');
                const amountColor = isHostEdited ? '#b45309' : (isByWorker ? '#047857' : (itemAmount >= 0 ? '#111' : '#2563eb'));
                const badgeHtml = isHostEdited
                    ? `<span style="display: inline-block; font-size: 11px; font-weight: 800; padding: 2px 8px; border-radius: 6px; background: linear-gradient(135deg, #c2410c, #b45309); color: #ffffff; margin-left: 6px; box-shadow: 0 2px 6px rgba(180,83,9,0.28);">✏️ ${isEs ? 'Modificada por el host' : 'Mudada pelo host'} ${timeRangeStr}</span>`
                    : (isByWorker
                        ? `<span style="display: inline-block; font-size: 11px; font-weight: 800; padding: 2px 8px; border-radius: 6px; background: #10b981; color: white; margin-left: 6px;">⏱️ ${isEs ? 'Marcado por ti' : 'Marcado por ti'} ${timeRangeStr}</span>`
                        : (timeRangeStr ? `<span style="display: inline-block; font-size: 11px; font-weight: 800; padding: 2px 8px; border-radius: 6px; background: rgba(16,185,129,0.15); color: #047857; margin-left: 6px;">⏱️ ${timeRangeStr}</span>` : ''));

                html += `
                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 14px; background: ${cardBg}; border: ${cardBorder}; border-radius: 10px; flex-wrap: wrap; gap: 8px;">
                        <div>
                            <div style="display: flex; align-items: center; flex-wrap: wrap; gap: 4px;">
                                <strong style="font-size: 14px; color: ${titleColor};">📅 ${capitalizedDayItem}</strong>
                                ${badgeHtml}
                            </div>
                            <div style="font-size: 12px; opacity: 0.85; margin-top: 2px; color: ${subColor};">
                                ${detailStr}${item.note ? ` • <i>${item.note}</i>` : ''}
                            </div>
                        </div>
                        <div style="font-size: 16px; font-weight: 800; color: ${amountColor};">
                            ${formattedItemAmount}
                        </div>
                    </div>
                `;
            });
            html += `</div>`;
        }
    } else {
        // ── Tab 2: Histórico de Pagamentos Liquidados ──
        html += `<h3 style="font-size: 17px; margin: 0 0 14px 0; color: #333;">${isEs ? '📜 Historial de Pagos Realizados' : '📜 Histórico de Pagamentos Realizados'}</h3>`;

        if (settlementsList.length === 0) {
            html += `
                <div style="text-align: center; padding: 35px 20px; border: 2px dashed rgba(0,0,0,0.1); border-radius: 14px; background: rgba(255,255,255,0.4);">
                    <span style="font-size: 38px;">📜</span>
                    <div style="font-size: 15px; font-weight: bold; margin-top: 8px; color: #333;">${isEs ? 'Aún no hay pagos liquidados en el historial.' : 'Ainda não há pagamentos liquidados no histórico.'}</div>
                </div>
            `;
        } else {
            html += `<div style="display: flex; flex-direction: column; gap: 16px;">`;
            settlementsList.forEach(settle => {
                const sDate = parseDateKey(settle.settledDate);
                const sDateLabel = sDate.toLocaleDateString(isEs ? "es-ES" : "pt-PT", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
                const sCapitalized = sDateLabel.charAt(0).toUpperCase() + sDateLabel.slice(1);
                const formattedSettleAmount = settle.totalAmount.toLocaleString(isEs ? 'es-ES' : 'pt-PT', { style: 'currency', currency: 'EUR' });
                const formattedSettleHours = settle.totalHours.toString().replace('.', ',');
                const items = settle.items || [];

                let itemsRowsHtml = '';
                items.forEach(it => {
                    const itDate = parseDateKey(it.dateKey);
                    const itDateLabel = itDate.toLocaleDateString(isEs ? "es-ES" : "pt-PT", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
                    const itHoursVal = parseFloat(it.hours) || 0;
                    const itMoneyVal = parseFloat(it.extraMoney) || 0;
                    const itAmountVal = it.amount !== undefined && !isNaN(it.amount)
                        ? it.amount
                        : ((itHoursVal * (settle.rate || 11)) + itMoneyVal);
                    const itAmount = itAmountVal.toLocaleString(isEs ? 'es-ES' : 'pt-PT', { style: 'currency', currency: 'EUR' });

                    let itDetailTag = '';
                    if (itHoursVal !== 0 && itMoneyVal !== 0) {
                        const hStr = itHoursVal.toString().replace('.', ',');
                        const mStr = (itMoneyVal > 0 ? `+` : ``) + itMoneyVal.toString().replace('.', ',') + ` €`;
                        itDetailTag = `<span style="font-weight: 600; color: #7c3aed;">${hStr} h (${mStr})</span>`;
                    } else if (itHoursVal !== 0) {
                        const hStr = itHoursVal.toString().replace('.', ',');
                        itDetailTag = `<span style="font-weight: 600; color: #7c3aed;">${hStr} h</span>`;
                    } else {
                        const mStr = (itMoneyVal > 0 ? `+` : ``) + itMoneyVal.toString().replace('.', ',') + ` €`;
                        itDetailTag = `<span style="font-weight: 600; color: #0284c7;">${isEs ? 'Ajuste' : 'Ajuste'} (${mStr})</span>`;
                    }

                    const itHostEdited = isWorkerWorkEntry(it) && isWorkEditedByHost(it);
                    const itRange = formatWorkTimeRangeStr(it, isEs);
                    itemsRowsHtml += `
                        <div style="display: flex; justify-content: space-between; align-items: center; padding: 6px 0; border-bottom: 1px solid rgba(0,0,0,0.05); font-size: 13px; flex-wrap: wrap; gap: 6px;">
                            <div>
                                <span>📅 ${itDateLabel}</span>
                                ${itHostEdited ? `<span style="background: linear-gradient(135deg, #c2410c, #b45309); color: #fff; font-size: 10px; font-weight: 800; padding: 2px 6px; border-radius: 6px; margin-left: 6px;">✏️ ${isEs ? 'Modificada por el host' : 'Mudada pelo host'}${itRange ? ` ${itRange}` : ''}</span>` : ''}
                                ${it.note ? `<span style="color: #666; font-size: 12px; margin-left: 8px;">(${it.note})</span>` : ''}
                            </div>
                            <div style="display: flex; gap: 14px; align-items: center;">
                                ${itDetailTag}
                                <strong style="color: ${itAmountVal >= 0 ? '#059669' : '#dc2626'};">${itAmount}</strong>
                            </div>
                        </div>
                    `;
                });

                const badgeText = isEs ? 'PAGADO' : 'PAGO';
                const sTitle = isEs ? `💰 Pago del ${sCapitalized}` : `💰 Pagamento de ${sCapitalized}`;
                const daysSuffix = isEs ? (items.length !== 1 ? 'días' : 'día') : (items.length !== 1 ? 'dias' : 'dia');
                const sSub = isEs
                    ? `Total pagado: <strong style="color: #059669; font-size: 15px;">${formattedSettleAmount}</strong> • <strong>${formattedSettleHours}</strong> horas (${items.length} ${daysSuffix})`
                    : `Total pago: <strong style="color: #059669; font-size: 15px;">${formattedSettleAmount}</strong> • <strong>${formattedSettleHours}</strong> horas (${items.length} ${daysSuffix})`;

                html += `
                    <div style="border: 1.5px solid rgba(16,185,129,0.4); border-radius: 16px; padding: 18px; background: rgba(255,255,255,0.9); box-shadow: 0 4px 14px rgba(16,185,129,0.06); border-left: 6px solid #10b981;">
                        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 12px;">
                            <div>
                                <div style="display: flex; align-items: center; gap: 8px;">
                                    <span style="background: #10b981; color: white; padding: 2px 8px; border-radius: 8px; font-size: 12px; font-weight: bold;">${badgeText}</span>
                                    <strong style="font-size: 16px; color: #111;">${sTitle}</strong>
                                </div>
                                <div style="font-size: 13px; color: #666; margin-top: 3px;">
                                    ${sSub}
                                </div>
                            </div>
                        </div>

                        <div style="background: rgba(0,0,0,0.02); border: 1px solid rgba(0,0,0,0.06); border-radius: 12px; padding: 12px 14px; margin-top: 10px;">
                            <div style="font-size: 12px; font-weight: 700; text-transform: uppercase; color: #555; margin-bottom: 6px; letter-spacing: 0.5px;">${isEs ? 'Días incluidos en este pago:' : 'Dias incluídos neste pagamento:'}</div>
                            ${itemsRowsHtml}
                        </div>
                    </div>
                `;
            });
            html += `</div>`;
        }
    }

    html += `</div>`;
    result.innerHTML = html;
}

// ══════════════════════════════════════════════════════════════════════════
// MÓDULO HOSTKIT: AUTO-FATURAÇÃO, RESERVAS AIRBNB & ESTATÍSTICAS LÍQUIDAS
// ══════════════════════════════════════════════════════════════════════════

function hkEscapeHtml(val) {
    return String(val == null ? "" : val)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function hkFormatEur(val) {
    const n = Number(val);
    if (val == null || val === "" || Number.isNaN(n)) return "-";
    return n.toLocaleString("pt-PT", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";
}

function hkFormatMonthLabel(ym) {
    if (!ym || !/^\d{4}-\d{2}$/.test(ym)) return ym || "-";
    const [y, m] = ym.split("-").map(Number);
    const d = new Date(y, m - 1, 1);
    return d.toLocaleDateString("pt-PT", { month: "long", year: "numeric" }).replace(/\s+de\s+/i, " ");
}

function hkAddMonths(ym, deltaMonths) {
    if (!ym || !/^\d{4}-\d{2}$/.test(ym)) return ym;
    const [y, m] = ym.split("-").map(Number);
    const d = new Date(Date.UTC(y, m - 1 + deltaMonths, 1));
    return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
}

function hkEl(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = String(text);
    return node;
}

function hkTd(text, cls) {
    return hkEl("td", cls || "", text);
}

function hkParseYmdUtcMs(ymd) {
    if (!ymd || typeof ymd !== "string") return null;
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(ymd.trim());
    if (!m) return null;
    return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
}

function hkDaysBetweenUtcMs(startMs, endMs) {
    if (startMs == null || endMs == null) return 0;
    return Math.round((endMs - startMs) / 86400000);
}

function hkCurrentLisbonDate() {
    try {
        return new Intl.DateTimeFormat("en-CA", {
            timeZone: "Europe/Lisbon",
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
        }).format(new Date()).slice(0, 10);
    } catch (e) {
        const d = new Date();
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    }
}

function hkAddDaysYmd(ymd, deltaDays) {
    const ms = hkParseYmdUtcMs(ymd);
    if (ms == null) return null;
    const d = new Date(ms + Number(deltaDays || 0) * 86400000);
    return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`;
}

function hkDetectPendingAlterations() {
    const snap = hostkitSnapshot;
    if (!snap || typeof snap !== "object") return [];
    const emails = Array.isArray(snap.emails) ? snap.emails : [];
    const reservations = Array.isArray(snap.reservations) ? snap.reservations : [];
    const resolvedMap = (cloudHistory && typeof cloudHistory["_hostkit_alterations"] === "object" && cloudHistory["_hostkit_alterations"]) || {};

    const cancelledSet = new Set();
    emails.forEach(em => {
        if (em && em.event_type === "cancelled" && em.rcode) {
            cancelledSet.add(String(em.rcode).trim().toUpperCase());
        }
    });

    const resByRcode = {};
    reservations.forEach(r => {
        if (r && r.rcode) resByRcode[String(r.rcode).trim().toUpperCase()] = r;
    });

    const icalByCode = {};
    if (Array.isArray(globalReservations)) {
        globalReservations.forEach(g => {
            if (!g || !g.code || !g.checkIn || !g.checkOut) return;
            const code = String(g.code).trim().toUpperCase();
            icalByCode[code] = {
                room: g.room || "",
                check_in: formatDateKey(g.checkIn),
                check_out: formatDateKey(g.checkOut),
            };
        });
    }

    const pendingByCode = {};

    emails.forEach(em => {
        if (!em || em.event_type !== "altered" || !em.rcode) return;
        const code = String(em.rcode).trim().toUpperCase();
        if (cancelledSet.has(code)) return;
        const statusLow = String(em.sync_status || "").toLowerCase();
        if (statusLow.includes("atualizada")) return;

        const prevRes = resolvedMap[code];
        const emTs = String(em.received_at_lisbon || "");
        if (prevRes && prevRes.dismissed) return;
        if (prevRes && prevRes.resolved_at_lisbon && emTs && prevRes.resolved_at_lisbon >= emTs) return;

        const hk = resByRcode[code] || null;
        const ical = icalByCode[code] || null;
        const icalChanged = Boolean(hk && ical && (ical.check_in !== hk.check_in || ical.check_out !== hk.check_out));
        pendingByCode[code] = {
            rcode: code,
            property_name: (hk && hk.property_name) || (em.property_name && em.property_name !== "Não mapeado" ? em.property_name : (ical && ical.room) || em.airbnb_name || "-"),
            guest_name: (hk && hk.guest_name) || em.guest_name || "-",
            hk_check_in: hk ? hk.check_in : "-",
            hk_check_out: hk ? hk.check_out : "-",
            ical_check_in: ical ? ical.check_in : "",
            ical_check_out: ical ? ical.check_out : "",
            icalChanged,
            old_net: hk ? hk.net_amount : "",
            old_comm: hk ? hk.host_commission : "",
            email_received_at_lisbon: emTs,
            reason: statusLow.includes("valores") ? "Email de alteração aceite sem valores" : "Alteração pendente",
        };
    });

    Object.keys(resByRcode).forEach(code => {
        if (pendingByCode[code] || cancelledSet.has(code)) return;
        const hk = resByRcode[code];
        const ical = icalByCode[code];
        if (!hk || !ical) return;
        if (ical.check_in === hk.check_in && ical.check_out === hk.check_out) return;
        const prevRes = resolvedMap[code];
        if (prevRes && prevRes.dismissed && prevRes.ical_check_in === ical.check_in && prevRes.ical_check_out === ical.check_out) return;
        if (prevRes && prevRes.check_in === ical.check_in && prevRes.check_out === ical.check_out) return;
        pendingByCode[code] = {
            rcode: code,
            property_name: hk.property_name || ical.room || "-",
            guest_name: hk.guest_name || "-",
            hk_check_in: hk.check_in,
            hk_check_out: hk.check_out,
            ical_check_in: ical.check_in,
            ical_check_out: ical.check_out,
            icalChanged: true,
            old_net: hk.net_amount || "",
            old_comm: hk.host_commission || "",
            email_received_at_lisbon: "",
            reason: "Datas diferentes entre iCal Airbnb e Hostkit",
        };
    });

    return Object.values(pendingByCode);
}

const hkInFlightIcalSync = new Set();

function hkAutoSyncAwaitedIcalDates() {
    try { localStorage.removeItem("hk_gh_pat"); } catch (e) {}
    if (!cloudHistory || typeof cloudHistory["_hostkit_alterations"] !== "object") return;
    if (!Array.isArray(globalReservations) || globalReservations.length === 0) return;

    const alterations = cloudHistory["_hostkit_alterations"];
    const hkByCode = {};
    if (hostkitSnapshot && Array.isArray(hostkitSnapshot.reservations)) {
        hostkitSnapshot.reservations.forEach(r => {
            if (!r || !r.rcode) return;
            hkByCode[String(r.rcode).trim().toUpperCase()] = {
                check_in: r.check_in || "",
                check_out: r.check_out || "",
            };
        });
    }
    const icalByCode = {};
    globalReservations.forEach(g => {
        if (!g || !g.code || !g.checkIn || !g.checkOut) return;
        icalByCode[String(g.code).trim().toUpperCase()] = {
            check_in: formatDateKey(g.checkIn),
            check_out: formatDateKey(g.checkOut),
        };
    });

    Object.keys(alterations).forEach(code => {
        const entry = alterations[code];
        if (!entry || !entry.awaiting_ical_dates || hkInFlightIcalSync.has(code)) return;
        const ical = icalByCode[code];
        if (!ical) return;
        const hk = hkByCode[code];
        if (hk && hk.check_in === ical.check_in && hk.check_out === ical.check_out) {
            entry.awaiting_ical_dates = false;
            entry.check_in = ical.check_in;
            entry.check_out = ical.check_out;
            if (historyLoadedOk) saveToCloudHistory(cloudHistory);
            return;
        }
        const oldCi = entry.old_check_in && entry.old_check_in !== "-" ? entry.old_check_in : "";
        const oldCo = entry.old_check_out && entry.old_check_out !== "-" ? entry.old_check_out : "";
        if (!oldCi || !oldCo) return;
        if (ical.check_in === oldCi && ical.check_out === oldCo) return;

        hkInFlightIcalSync.add(code);
        fetch(`${WORKER_BASE_URL}?action=applyHostkitUpdate`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                rcode: code,
                check_in: ical.check_in,
                check_out: ical.check_out,
                payout: entry.received_amount || "",
                commission: entry.host_commission || "",
            })
        }).then(resp => {
            if (!resp.ok) {
                hkInFlightIcalSync.delete(code);
                return;
            }
            entry.awaiting_ical_dates = false;
            entry.check_in = ical.check_in;
            entry.check_out = ical.check_out;
            if (historyLoadedOk) saveToCloudHistory(cloudHistory);
        }).catch(() => {
            hkInFlightIcalSync.delete(code);
        });
    });
}

function hkGetAlterationShareInfo(rcode, propNameHint) {
    let propName = String(propNameHint || "").trim();
    if (!propName && rcode) {
        const code = String(rcode).trim().toUpperCase();
        const pending = hkDetectPendingAlterations().find(x => x.rcode === code);
        if (pending && pending.property_name) propName = pending.property_name;
        if (!propName && hostkitSnapshot && Array.isArray(hostkitSnapshot.reservations)) {
            const hk = hostkitSnapshot.reservations.find(r => r && String(r.rcode || "").trim().toUpperCase() === code);
            if (hk && hk.property_name) propName = hk.property_name;
        }
    }
    const shareFactor = hkPropertyRevenueShare(propName);
    return { propName, shareFactor, isCohostSplit: shareFactor > 0 && shareFactor < 1 };
}

function hkInferAirbnbSplitFromPayout(payoutAmount, shareFactor = 1.0) {
    const share = (shareFactor > 0 && shareFactor < 1) ? shareFactor : 1.0;
    const typedCents = Math.max(0, Math.round(Number(payoutAmount || 0) * 100));
    if (typedCents === 0) {
        return { payout: 0, commission: 0, gross: 0, cohostPayout: 0 };
    }
    const approxTotalNetCents = Math.round(typedCents / share);
    const exactFloatGross = typedCents / (share * 0.845);
    const approxGrossCents = Math.round(exactFloatGross);
    const candidates = [];
    for (let g = Math.max(typedCents, approxGrossCents - 6); g <= approxGrossCents + 6; g++) {
        const comm = Math.floor(g * 0.155 + 0.5 + 1e-9);
        const net = g - comm;
        if (share === 1.0) {
            if (net === typedCents) {
                candidates.push({ g, exactHalfUp: true });
            }
        } else {
            const coHalfUp = Math.floor(net * share + 0.5 + 1e-9);
            const coFloor = Math.floor(net * share + 1e-9);
            const coCeil = Math.ceil(net * share - 1e-9);
            if (coHalfUp === typedCents || coFloor === typedCents || coCeil === typedCents) {
                candidates.push({ g, exactHalfUp: coHalfUp === typedCents });
            }
        }
    }
    let chosenGross = approxGrossCents;
    if (candidates.length > 0) {
        candidates.sort((a, b) => {
            if (a.exactHalfUp !== b.exactHalfUp) return a.exactHalfUp ? -1 : 1;
            const rankA = a.g % 100 === 0 ? 0 : (a.g % 10 === 0 ? 1 : 2);
            const rankB = b.g % 100 === 0 ? 0 : (b.g % 10 === 0 ? 1 : 2);
            if (rankA !== rankB) return rankA - rankB;
            return Math.abs(a.g - exactFloatGross) - Math.abs(b.g - exactFloatGross);
        });
        chosenGross = candidates[0].g;
    }
    if (share === 1.0) {
        const commCents = Math.max(0, chosenGross - typedCents);
        return {
            payout: typedCents / 100,
            commission: commCents / 100,
            gross: chosenGross / 100,
            cohostPayout: typedCents / 100,
        };
    }
    const commCents = Math.floor(chosenGross * 0.155 + 0.5 + 1e-9);
    const netCents = Math.max(0, chosenGross - commCents);
    return {
        payout: netCents / 100,
        commission: commCents / 100,
        gross: chosenGross / 100,
        cohostPayout: typedCents / 100,
    };
}

function hkBuildAlterationHintHtml(shareInfo) {
    if (shareInfo && shareInfo.isCohostSplit) {
        return `<span style="opacity:0.85;">Escreve os teus <strong>45%</strong> (já s/ taxas Airbnb) — convertemos automaticamente para <strong>100% na Hostkit</strong> (a fatura divide sozinha).</span>`;
    }
    return `<span style="opacity:0.75;">Valor que recebes (s/ comissão Airbnb) — a comissão (15,5%) é calculada automaticamente.</span>`;
}

window.hkPreviewAlterationSplit = function(rcode) {
    const code = String(rcode || "").trim().toUpperCase();
    const inputEl = document.getElementById(`hk-fp-total-${code}`);
    const previewEl = document.getElementById(`hk-fp-preview-${code}`);
    if (!inputEl || !previewEl) return;
    const shareInfo = hkGetAlterationShareInfo(code);
    const raw = inputEl.value.trim().replace(",", ".");
    const val = Number(raw);
    if (!raw || Number.isNaN(val) || val < 0) {
        previewEl.innerHTML = hkBuildAlterationHintHtml(shareInfo);
        return;
    }
    const split = hkInferAirbnbSplitFromPayout(val, shareInfo.shareFactor);
    if (shareInfo.isCohostSplit) {
        previewEl.innerHTML = `Teus 45%: <strong>${hkFmtEur(split.cohostPayout)}</strong> → Hostkit (100%): Recebe <strong>${hkFmtEur(split.payout)}</strong> · Comissão <strong>${hkFmtEur(split.commission)}</strong> <span style="opacity:0.75;">(Total ${hkFmtEur(split.gross)} · fatura divide só)</span>`;
    } else {
        previewEl.innerHTML = `Hostkit: Recebes <strong>${hkFmtEur(split.payout)}</strong> · Comissão <strong>${hkFmtEur(split.commission)}</strong> <span style="opacity:0.75;">(Total ${hkFmtEur(split.gross)})</span>`;
    }
};

function collectFirstPageSystemAlerts() {
    const alerts = [];
    const seenKeys = new Set();
    const dismissedSet = new Set(Array.isArray(dismissedSysAlerts) ? dismissedSysAlerts : []);
    const pushAlert = (key, alertObj) => {
        if (key && seenKeys.has(key)) return;
        const dKey = String(
            alertObj.dismissKey || `${key || ""}|${alertObj.title || ""}|${alertObj.detail || ""}`
        );
        if (dismissedSet.has(dKey)) return;
        if (key) seenKeys.add(key);
        alerts.push({ ...alertObj, dismissKey: dKey });
    };

    // 1. Falha ao carregar hostkit-data.json
    if (hostkitLoadError) {
        pushAlert("load_err", {
            severity: "error",
            badge: "Snapshot",
            title: "Erro ao carregar dados do Hostkit",
            detail: hostkitLoadError,
            action: "hostkit",
        });
    }

    // 2. Saúde dos workflows GitHub (via Worker — atraso só acima de 24h)
    if (hkWorkflowHealth && Array.isArray(hkWorkflowHealth.workflows)) {
        hkWorkflowHealth.workflows.forEach(wf => {
            if (!wf) return;
            if (wf.failed) {
                pushAlert(`wf_fail_${wf.name}`, {
                    severity: "error",
                    badge: "GitHub Falhou",
                    title: `Automação "${wf.name}" falhou (${wf.conclusion || "erro"})`,
                    detail: wf.updated_at ? `Último registo: ${wf.updated_at.replace("T", " ").slice(0, 16)} UTC` : "Verificar GitHub Actions.",
                    action: "hostkit",
                    dismissKey: `wf|${wf.name}|${wf.updated_at || ""}|fail`,
                });
            } else if (wf.stale) {
                const hrs = wf.age_minutes != null ? Math.round(wf.age_minutes / 60) : "?";
                pushAlert(`wf_stale_${wf.name}`, {
                    severity: "warn",
                    badge: "Atraso Sync",
                    title: `Automação "${wf.name}" sem correr há ${hrs}h`,
                    detail: "Passaram mais de 24h desde a última execução automática.",
                    action: "hostkit",
                    dismissKey: `wf|${wf.name}|${wf.updated_at || ""}|stale`,
                });
            }
        });
    }

    // 3. Falha ao ler iCals do Airbnb (fallback ativo)
    if (Array.isArray(hkFailedCalendarRooms) && hkFailedCalendarRooms.length > 0) {
        pushAlert("ical_fallback", {
            severity: "warn",
            badge: "iCal Fallback",
            title: `Falha temporária a ler ${hkFailedCalendarRooms.length} calendário(s) Airbnb`,
            detail: `A usar cópia de reserva em: ${hkFailedCalendarRooms.join(", ")}`,
            action: "calendar",
        });
    }

    const snap = hostkitSnapshot;
    if (snap && typeof snap === "object") {
        // 4. Snapshot demasiado antigo (> 27h sem atualização nem rollover diário)
        if (snap.generated_at_lisbon && /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}/.test(snap.generated_at_lisbon)) {
            const isoApprox = snap.generated_at_lisbon.replace(" ", "T") + ":00";
            const snapMs = Date.parse(isoApprox);
            if (Number.isFinite(snapMs)) {
                const ageHrs = (Date.now() - snapMs) / 3600000;
                if (ageHrs > 27) {
                    pushAlert("snap_stale", {
                        severity: "warn",
                        badge: "Dados Antigos",
                        title: `Snapshot Hostkit sem atualizar desde ${snap.generated_at_lisbon}`,
                        detail: "Clica em Atualizar na aba Hostkit ou verifica os workflows.",
                        action: "hostkit",
                    });
                }
            }
        }

        // 5. Avisos gerais do backend (excluindo alteração sem valores que já tem banner próprio)
        if (Array.isArray(snap.warnings)) {
            snap.warnings.forEach((w, idx) => {
                const txt = String(w || "").trim();
                if (!txt || /não traz as novas datas nem o novo valor/i.test(txt)) return;
                pushAlert(`warn_${idx}_${txt.slice(0, 32)}`, {
                    severity: "error",
                    badge: "Erro Backend",
                    title: txt,
                    detail: "",
                    action: "hostkit",
                });
            });
        }

        // 6. Discrepâncias do backend (agrupadas por código de reserva quando repetidas)
        const pendingAlterCodes = new Set(hkDetectPendingAlterations().map(x => x.rcode));
        const byRcode = {};
        const fallbackDiscrepancies = Array.isArray(snap.discrepancies) ? snap.discrepancies : [];
        fallbackDiscrepancies.forEach(d => {
            if (!d || !d.message) return;
            const rc = String(d.rcode || "").trim().toUpperCase();
            const key = rc || String(d.message).slice(0, 40);
            if (!byRcode[key]) {
                byRcode[key] = {
                    rcode: rc,
                    severity: d.severity === "error" ? "error" : "warn",
                    kinds: [],
                    messages: [],
                    property_name: d.property_name || "",
                    guest_name: d.guest_name || "",
                    check_in: d.check_in || "",
                    check_out: d.check_out || "",
                };
            }
            if (d.severity === "error") byRcode[key].severity = "error";
            if (d.kind) byRcode[key].kinds.push(d.kind);
            byRcode[key].messages.push(d.message);
        });

        Object.keys(byRcode).forEach(key => {
            const g = byRcode[key];
            const kindSet = new Set(g.kinds);
            let badge = "Discrepância";
            if (kindSet.has("email_sync_stuck")) badge = "Email Preso";
            else if (kindSet.has("ratio_anomaly") || kindSet.has("email_hk_value_mismatch")) badge = "Valor Hostkit";
            else if (kindSet.has("invoice_value_mismatch") || kindSet.has("split_invoice_incomplete")) badge = "Faturação";
            else if (kindSet.has("zero_value") || kindSet.has("zero_commission")) badge = "Sem Valor";
            const headLabel = g.rcode
                ? `${g.rcode}${g.property_name ? ` (${g.property_name}${g.guest_name ? ` · ${g.guest_name}` : ""})` : ""}${g.check_in ? ` · ${g.check_in} → ${g.check_out}` : ""}`
                : (g.messages[0] || "Aviso Hostkit");
            pushAlert(`disc_${key}`, {
                severity: g.severity,
                badge,
                title: headLabel,
                detail: g.messages.join(" · "),
                action: "hostkit",
                dismissKey: `disc|${key}|${g.messages.join("||")}`,
            });
        });

        // 7. Defesa adicional: reservas ativas/futuras do iCal em falta ou desalinhadas no Hostkit
        const hkIndex = hkBuildTimelineIndex();
        if (hkIndex && Array.isArray(globalReservations) && globalReservations.length > 0) {
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const todayTs = today.getTime();
            const seenTimeline = new Set();

            globalReservations.forEach(r => {
                if (!r || !r.checkIn || !r.checkOut || r.checkOut.getTime() < todayTs) return;
                const code = String(r.code || "").trim().toUpperCase();
                if (code && (pendingAlterCodes.has(code) || byRcode[code])) return;
                const ciStr = formatDateKey(r.checkIn);
                const coStr = formatDateKey(r.checkOut);
                const dedupKey = code ? `C:${code}` : `R:${r.room}_${ciStr}_${coStr}`;
                if (seenTimeline.has(dedupKey)) return;
                seenTimeline.add(dedupKey);

                const v = hkVerifyTimelineReservation(r, hkIndex);
                if (v.status === "missing") {
                    const em = code ? hkIndex.emailByCode[code] : null;
                    if (em && /aguardar/i.test(String(em.sync_status || ""))) return;
                    if (em && (em.event_type === "cancelled" || /cancelad/i.test(String(em.sync_status || "")))) return;
                    pushAlert(`cal_miss_${dedupKey}`, {
                        severity: "error",
                        badge: "Falta no Hostkit",
                        title: `${r.room} · ${v.displayName}${code ? ` (${code})` : ""}`,
                        detail: `Reserva no calendário (${ciStr} → ${coStr}) não encontrada na Hostkit.`,
                        action: "calendar",
                    });
                } else if (v.status === "mismatch") {
                    pushAlert(`cal_diff_${dedupKey}`, {
                        severity: "warn",
                        badge: v.barBadgeText || "Dif. HK",
                        title: `${r.room} · ${v.displayName}${code ? ` (${code})` : ""}`,
                        detail: v.hkDetail || `Diferença entre calendário (${ciStr} → ${coStr}) e Hostkit.`,
                        action: "calendar",
                    });
                }
            });
        }
    }

    return alerts;
}

window.toggleFirstPageSysAlerts = function() {
    hkSysAlertsCollapsed = !hkSysAlertsCollapsed;
    renderCurrentView();
};

window.dismissFirstPageSysAlert = function(encodedKey) {
    try {
        const dKey = decodeURIComponent(encodedKey || "");
        if (!dKey) return;
        const set = new Set(Array.isArray(dismissedSysAlerts) ? dismissedSysAlerts : []);
        set.add(dKey);
        dismissedSysAlerts = Array.from(set).slice(-150);
        cloudHistory["_dismissedSysAlerts"] = dismissedSysAlerts;
        try { localStorage.setItem("al_dismissed_sysalerts", JSON.stringify(dismissedSysAlerts)); } catch(e) {}
        if (historyLoadedOk) saveToCloudHistory(cloudHistory);
        renderCurrentView();
    } catch (e) {
        console.error(e);
    }
};

function buildFirstPageSystemAlertsHTML() {
    const alerts = collectFirstPageSystemAlerts();
    if (!alerts.length) return "";
    const hasError = alerts.some(a => a.severity === "error");
    const errCount = alerts.filter(a => a.severity === "error").length;
    const warnCount = alerts.length - errCount;
    const summaryParts = [];
    if (errCount > 0) summaryParts.push(`${errCount} erro(s)`);
    if (warnCount > 0) summaryParts.push(`${warnCount} aviso(s)`);

    const itemsHtml = hkSysAlertsCollapsed ? "" : alerts.map(a => {
        const badgeCls = a.severity === "warn" ? "hk-fp-sysalert-badge warn" : "hk-fp-sysalert-badge";
        const encDismiss = encodeURIComponent(a.dismissKey || "").replace(/'/g, "%27");
        return `
            <div class="hk-fp-sysalert-item">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
                    <div style="min-width:0; flex:1;">
                        <div>
                            <span class="${badgeCls}">${hkEscapeHtml(a.badge)}</span>
                            <strong>${hkEscapeHtml(a.title)}</strong>
                        </div>
                        ${a.detail ? `<div style="margin-top:3px; opacity:0.86; font-size:12px;">${hkEscapeHtml(a.detail)}</div>` : ""}
                    </div>
                    <button type="button" onclick="window.dismissFirstPageSysAlert('${encDismiss}')"
                        title="Apagar este aviso" aria-label="Apagar aviso"
                        style="flex-shrink:0; padding:2px 7px; font-size:11px; font-weight:700; border-radius:6px; border:1px solid currentColor; opacity:0.76; background:transparent; color:inherit; cursor:pointer; line-height:1.25;">
                        ✕ Apagar
                    </button>
                </div>
            </div>
        `;
    }).join("");

    return `
        <div class="hk-fp-sysalert-wrap${hasError ? "" : " warn-only"}" id="hk-firstpage-sysalert-banner">
            <div class="hk-fp-alter-title" style="margin-bottom:${hkSysAlertsCollapsed ? "0" : "4px"};">
                <span>${hasError ? "🚨" : "⚠️"} Discrepâncias / Alertas Hostkit (${summaryParts.join(" · ")})</span>
                <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
                    <button type="button" onclick="window.switchMainView('hostkit')"
                        style="padding:5px 10px; font-size:12px; font-weight:700; border-radius:8px; border:1px solid rgba(0,0,0,0.2); background:rgba(255,255,255,0.92); color:#111827; cursor:pointer;">
                        🧾 Abrir Hostkit
                    </button>
                    <button type="button" onclick="window.switchMainView('calendar')"
                        style="padding:5px 10px; font-size:12px; font-weight:700; border-radius:8px; border:1px solid rgba(0,0,0,0.2); background:rgba(255,255,255,0.92); color:#111827; cursor:pointer;">
                        📅 Calendário
                    </button>
                    <button type="button" onclick="window.toggleFirstPageSysAlerts()"
                        style="padding:5px 9px; font-size:12px; font-weight:700; border-radius:8px; border:1px solid rgba(0,0,0,0.2); background:transparent; color:inherit; cursor:pointer;">
                        ${hkSysAlertsCollapsed ? "▾ Mostrar" : "▴ Ocultar"}
                    </button>
                </div>
            </div>
            ${itemsHtml}
        </div>
    `;
}

function buildFirstPageAlterationsBannerHTML() {
    hkAutoSyncAwaitedIcalDates();
    const list = hkDetectPendingAlterations();
    if (!list.length) return "";

    const cardsHtml = list.map(item => {
        const shareInfo = hkGetAlterationShareInfo(item.rcode, item.property_name);
        const oldNet100 = Number(item.old_net || 0);
        const oldNetShown = shareInfo.isCohostSplit ? hkRound2(oldNet100 * shareInfo.shareFactor) : oldNet100;
        const placeholderNet = oldNetShown > 0 ? oldNetShown.toFixed(2) : "0.00";
        const inputPlaceholder = shareInfo.isCohostSplit
            ? `Teus 45% s/ taxas (€ ex: ${placeholderNet})`
            : `Valor que recebes (€ ex: ${placeholderNet})`;
        const splitBadge = shareInfo.isCohostSplit
            ? ` <span style="background:rgba(139,92,246,0.14); color:#6d28d9; padding:1px 7px; border-radius:6px; font-size:11px; font-weight:800;">45% → 100% Hostkit</span>`
            : "";
        const datesHtml = item.icalChanged
            ? `Antigas: <strong>${hkEscapeHtml(item.hk_check_in)} → ${hkEscapeHtml(item.hk_check_out)}</strong> · <span style="color:#047857; font-weight:800;">Novas (iCal): ${hkEscapeHtml(item.ical_check_in)} → ${hkEscapeHtml(item.ical_check_out)}</span>`
            : `Antigas: <strong>${hkEscapeHtml(item.hk_check_in)} → ${hkEscapeHtml(item.hk_check_out)}</strong> · <span style="opacity:0.78;">Novas datas atualizam quando o iCal mudar</span>`;

        return `
            <div class="hk-fp-alter-card" id="hk-fp-card-${hkEscapeHtml(item.rcode)}" style="padding:10px 12px;">
                <div style="font-size:13.5px; margin-bottom:4px;">
                    ✏️ <strong>${hkEscapeHtml(item.guest_name)}</strong> · ${hkEscapeHtml(item.property_name)}${splitBadge}
                </div>
                <div style="font-size:12px; margin-bottom:8px;">${datesHtml}</div>
                <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
                    <input id="hk-fp-total-${hkEscapeHtml(item.rcode)}" type="number" step="0.01" min="0"
                        oninput="window.hkPreviewAlterationSplit('${hkEscapeHtml(item.rcode)}')"
                        placeholder="${hkEscapeHtml(inputPlaceholder)}"
                        style="flex:1 1 190px; max-width:260px; padding:7px 9px; border-radius:8px; border:1px solid rgba(0,0,0,0.25); font-size:13px;">
                    <button type="button" onclick="window.submitFirstPageAlteration('${hkEscapeHtml(item.rcode)}')"
                        style="padding:7px 13px; font-size:12.5px; font-weight:800; border-radius:8px; border:none; background:linear-gradient(135deg,#BD31A1,#F4335E); color:#fff; cursor:pointer;">
                        Atualizar
                    </button>
                    <button type="button" onclick="window.dismissFirstPageAlteration('${hkEscapeHtml(item.rcode)}')" title="Ignorar"
                        style="padding:6px 9px; font-size:12px; border-radius:8px; border:1px solid rgba(0,0,0,0.2); background:transparent; color:inherit; cursor:pointer;">
                        ✕
                    </button>
                </div>
                <div id="hk-fp-preview-${hkEscapeHtml(item.rcode)}" style="font-size:11.5px; margin-top:5px;">
                    ${hkBuildAlterationHintHtml(shareInfo)}
                </div>
                <div id="hk-fp-msg-${hkEscapeHtml(item.rcode)}" style="font-size:12px; font-weight:700; margin-top:4px;"></div>
            </div>
        `;
    }).join("");

    return `
        <div class="hk-fp-alter-wrap" id="hk-firstpage-alter-banner" style="padding:10px 12px;">
            <div class="hk-fp-alter-title" style="font-size:14px; margin-bottom:4px;">
                <span>✏️ Alteração detetada (${list.length}) — Qual é o novo valor que recebes?</span>
            </div>
            ${cardsHtml}
        </div>
    `;
}

window.submitFirstPageAlteration = async function(rcode) {
    const code = String(rcode || "").trim().toUpperCase();
    const totalEl = document.getElementById(`hk-fp-total-${code}`);
    const msgEl = document.getElementById(`hk-fp-msg-${code}`);

    const list = hkDetectPendingAlterations();
    const item = list.find(x => x.rcode === code) || {};
    const shareInfo = hkGetAlterationShareInfo(code, item.property_name);

    const rawPay = totalEl ? totalEl.value.trim().replace(",", ".") : "";
    const payVal = Number(rawPay);
    if (!rawPay || Number.isNaN(payVal) || payVal < 0) {
        if (msgEl) {
            msgEl.style.color = "#dc2626";
            msgEl.textContent = shareInfo.isCohostSplit
                ? "⚠️ Introduz os teus 45% (valor líquido s/ taxas Airbnb)."
                : "⚠️ Introduz o novo valor que recebes (€ líquido).";
        }
        return;
    }

    const split = hkInferAirbnbSplitFromPayout(payVal, shareInfo.shareFactor);
    const payNum = split.payout;
    const commNum = split.commission;
    const grossNum = split.gross;
    const payStr = payNum.toFixed(2);
    const commStr = commNum.toFixed(2);

    const hasNewIcalDates = Boolean(item.icalChanged && item.ical_check_in && item.ical_check_out);
    const applyCheckIn = hasNewIcalDates ? item.ical_check_in : "";
    const applyCheckOut = hasNewIcalDates ? item.ical_check_out : "";

    try { localStorage.removeItem("hk_gh_pat"); } catch (e) {}
    if (msgEl) { msgEl.style.color = "#0369a1"; msgEl.textContent = "⏳ A atualizar Hostkit..."; }

    try {
        const resp = await fetch(`${WORKER_BASE_URL}?action=applyHostkitUpdate`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                rcode: code,
                check_in: applyCheckIn,
                check_out: applyCheckOut,
                payout: payStr,
                commission: commStr,
            })
        });
        if (!resp.ok) {
            let errDetail = "";
            try {
                const errJson = await resp.json();
                errDetail = errJson && errJson.error ? errJson.error : "";
            } catch (e) {}
            if (!errDetail) {
                try { errDetail = (await resp.text()).slice(0, 120); } catch (e) {}
            }
            throw new Error(errDetail || `HTTP ${resp.status}`);
        }

        if (!cloudHistory["_hostkit_alterations"] || typeof cloudHistory["_hostkit_alterations"] !== "object") {
            cloudHistory["_hostkit_alterations"] = {};
        }
        cloudHistory["_hostkit_alterations"][code] = {
            check_in: applyCheckIn || item.hk_check_in || "",
            check_out: applyCheckOut || item.hk_check_out || "",
            old_check_in: item.hk_check_in || "",
            old_check_out: item.hk_check_out || "",
            awaiting_ical_dates: !hasNewIcalDates,
            received_amount: payStr,
            host_commission: commStr,
            resolved_at_lisbon: `${hkCurrentLisbonDate()} 23:59`,
        };
        if (hostkitSnapshot && Array.isArray(hostkitSnapshot.reservations)) {
            hostkitSnapshot.reservations.forEach(r => {
                if (r && String(r.rcode || "").toUpperCase() === code) {
                    if (applyCheckIn) r.check_in = applyCheckIn;
                    if (applyCheckOut) r.check_out = applyCheckOut;
                    r.net_amount = payStr;
                    r.host_commission = commStr;
                    r.gross_amount = grossNum.toFixed(2);
                }
            });
        }
        if (historyLoadedOk) saveToCloudHistory(cloudHistory);

        if (msgEl) {
            msgEl.style.color = "#047857";
            const summaryLabel = shareInfo.isCohostSplit
                ? `Hostkit a 100%: ${payStr} € + ${commStr} € (teus 45%: ${payVal.toFixed(2)} €)`
                : `Recebes ${payStr} € · Comissão ${commStr} €`;
            msgEl.textContent = hasNewIcalDates
                ? `✅ Enviado para o Hostkit (${summaryLabel})!`
                : `✅ Valores enviados (${summaryLabel})! Novas datas atualizam automaticamente.`;
        }
        setTimeout(() => { fetchHostkitData(true); }, 50000);
        setTimeout(() => { if (currentView === "cleaning") showCleaningPlan(); }, 1800);
    } catch (err) {
        if (msgEl) { msgEl.style.color = "#dc2626"; msgEl.textContent = `❌ Erro: ${err && err.message ? err.message : err}`; }
    }
};

window.dismissFirstPageAlteration = function(rcode) {
    const code = String(rcode || "").trim().toUpperCase();
    const list = hkDetectPendingAlterations();
    const item = list.find(x => x.rcode === code) || {};
    if (!cloudHistory["_hostkit_alterations"] || typeof cloudHistory["_hostkit_alterations"] !== "object") {
        cloudHistory["_hostkit_alterations"] = {};
    }
    cloudHistory["_hostkit_alterations"][code] = {
        dismissed: true,
        ical_check_in: item.ical_check_in || "",
        ical_check_out: item.ical_check_out || "",
        resolved_at_lisbon: `${hkCurrentLisbonDate()} 23:59`,
    };
    if (historyLoadedOk) saveToCloudHistory(cloudHistory);
    showCleaningPlan();
};

function hkRenderPagination(containerId, totalCount, visibleLimit, itemLabel, onLoadMore) {
    const host = document.getElementById(containerId);
    if (!host) return;
    host.textContent = "";
    if (totalCount <= 0) {
        host.style.display = "none";
        return;
    }
    host.style.display = "flex";
    const shown = Math.min(visibleLimit, totalCount);
    const remaining = Math.max(0, totalCount - shown);
    host.appendChild(hkEl("span", "", `A mostrar ${shown} de ${totalCount} ${itemLabel}`));
    if (remaining > 0) {
        const nextStep = Math.min(100, remaining);
        const btn = hkEl(
            "button",
            "hk-tab-btn",
            `📥 Carregar mais ${nextStep} (${remaining} restantes)`
        );
        btn.type = "button";
        btn.style.padding = "7px 14px";
        btn.style.fontSize = "13px";
        btn.addEventListener("click", () => onLoadMore(100));
        host.appendChild(btn);
    }
}

function hkPropertyRevenueShare(propName) {
    return /^vizinho\s*[123]\b/i.test(String(propName || "").trim()) ? 0.45 : 1.0;
}

function hkRound2(val) {
    return Math.round((Number(val || 0) + Number.EPSILON) * 100) / 100;
}

function computeHostkitActiveMetrics(data) {
    const reservations = Array.isArray(data.reservations) ? data.reservations : [];
    const baseMonths = Array.isArray(data.monthly_stats) ? data.monthly_stats : [];
    const propStats = Array.isArray(data.property_stats) ? data.property_stats : [];

    const firstCiByProp = {};
    const monthlyAgg = {};
    const accruedByProp = {};
    const rawTotalByProp = {};
    const adjTotalByProp = {};

    const todayLisbonYmd = hkCurrentLisbonDate();
    const refDateStr = ((data.generated_at_lisbon || "").slice(0, 10) || todayLisbonYmd);
    const refMs = hkParseYmdUtcMs(refDateStr);

    let totalRawNet = 0;
    let totalAdjNet = 0;
    let totalAdjInvoiced = 0;
    let totalAdjInvoicedNet = 0;
    let totalAdjPending = 0;

    reservations.forEach(r => {
        const p = r.property_name;
        const ci = r.check_in;
        const share = hkPropertyRevenueShare(p);
        const resRawNet = Number(r.net_amount || 0);
        const resAdjNet = hkRound2(resRawNet * share);
        const resRawComm = Number(r.host_commission || 0);
        const resRawWithFees = r.gross_amount != null && r.gross_amount !== "" ? Number(r.gross_amount) : (resRawNet + resRawComm);
        const resAdjWithFees = hkRound2(resRawWithFees * share);
        totalRawNet += resRawNet;
        totalAdjNet += resAdjNet;

        if (r.invoiced) {
            const invBase = r.invoiced_value != null && r.invoiced_value !== "" ? Number(r.invoiced_value) : resRawWithFees;
            totalAdjInvoiced += hkRound2(invBase * share);
            totalAdjInvoicedNet += resAdjNet;
        } else {
            totalAdjPending += resAdjWithFees;
        }

        if (p && ci && (!firstCiByProp[p] || ci < firstCiByProp[p])) {
            firstCiByProp[p] = ci;
        }
        if (p) {
            rawTotalByProp[p] = (rawTotalByProp[p] || 0) + resRawNet;
            adjTotalByProp[p] = (adjTotalByProp[p] || 0) + resAdjNet;
        }

        const payoutDate = hkAddDaysYmd(ci, 3);
        const isPaidRes = Boolean(payoutDate && payoutDate <= todayLisbonYmd);

        const splits = r.month_splits && typeof r.month_splits === "object" ? r.month_splits : null;
        if (splits) {
            Object.keys(splits).forEach(ym => {
                const part = splits[ym] || {};
                const partNights = Number(part.nights || 0);
                const partRaw = Number(part.net || 0);
                const partAdj = hkRound2(partRaw * share);
                if (!monthlyAgg[ym]) monthlyAgg[ym] = { nights: 0, touches: 0, rawNet: 0, adjNet: 0, paidAdjNet: 0 };
                monthlyAgg[ym].nights += partNights;
                monthlyAgg[ym].touches += 1;
                monthlyAgg[ym].rawNet += partRaw;
                monthlyAgg[ym].adjNet += partAdj;
                if (isPaidRes) monthlyAgg[ym].paidAdjNet += partAdj;
            });
        }

        const ciMs = hkParseYmdUtcMs(ci);
        const n = Number(r.nights || 0);
        if (p && ciMs != null && refMs != null && n > 0) {
            const accNights = Math.max(0, Math.min(n, hkDaysBetweenUtcMs(ciMs, refMs)));
            const accAdjNet = (resAdjNet / n) * accNights;
            const accRawNet = (resRawNet / n) * accNights;
            const accAdjWithFees = (resAdjWithFees / n) * accNights;
            if (!accruedByProp[p]) accruedByProp[p] = { accNights: 0, accNet: 0, accRawNet: 0, accGrossFees: 0 };
            accruedByProp[p].accNights += accNights;
            accruedByProp[p].accNet += accAdjNet;
            accruedByProp[p].accRawNet += accRawNet;
            accruedByProp[p].accGrossFees += accAdjWithFees;
        }
    });

    const monthKeysSet = new Set([
        ...baseMonths.map(m => m.month).filter(Boolean),
        ...Object.keys(monthlyAgg),
    ]);
    const sortedMonthKeys = Array.from(monthKeysSet).sort();

    const enrichedMonths = sortedMonthKeys.map(ym => {
        const agg = monthlyAgg[ym];
        const fallbackMs = baseMonths.find(m => m.month === ym) || {};
        const nights = agg ? agg.nights : Number(fallbackMs.nights || 0);
        const touches = agg ? agg.touches : Number(fallbackMs.reservation_touches || 0);
        const rawNet = agg ? hkRound2(agg.rawNet) : Number(fallbackMs.net_amount || 0);
        const adjNet = agg ? hkRound2(agg.adjNet) : rawNet;
        const paidAdjNet = agg ? hkRound2(agg.paidAdjNet) : adjNet;

        const parts = String(ym).split("-").map(Number);
        let activeDays = 0;
        let openedCount = 0;
        let equivALs = 0;
        if (parts.length === 2 && parts[0] && parts[1]) {
            const mStartMs = Date.UTC(parts[0], parts[1] - 1, 1);
            const mEndMs = Date.UTC(parts[0], parts[1], 0);
            const daysInMonth = hkDaysBetweenUtcMs(mStartMs, mEndMs) + 1;
            Object.keys(firstCiByProp).forEach(prop => {
                const fMs = hkParseYmdUtcMs(firstCiByProp[prop]);
                if (fMs != null && fMs <= mEndMs) {
                    openedCount += 1;
                    const effStartMs = Math.max(mStartMs, fMs);
                    activeDays += hkDaysBetweenUtcMs(effStartMs, mEndMs) + 1;
                }
            });
            equivALs = daysInMonth > 0 ? activeDays / daysInMonth : 0;
        }
        const occPct = activeDays > 0 ? (nights / activeDays) * 100 : null;
        const avgPerActiveAl = equivALs > 0 ? adjNet / equivALs : null;
        const avgPerNightAdj = nights > 0 ? adjNet / nights : 0;
        return {
            month: ym,
            nights,
            reservation_touches: touches,
            rawNetAmount: rawNet,
            net_amount: adjNet,
            paidNetAmount: paidAdjNet,
            avg_net_per_night: avgPerNightAdj,
            openedCount,
            activeDays,
            equivALs,
            occPct,
            avgPerActiveAl,
        };
    });

    let sumAccruedNet = 0;
    let sumActiveMonths = 0;
    let sumAccruedGrossFees = 0;
    let sumActiveDays = 0;
    let sumAccruedNights = 0;
    const enrichedProps = propStats.map(p => {
        const name = p.property_name || `AL ${p.apid}`;
        const share = hkPropertyRevenueShare(name);
        const fStr = firstCiByProp[name] || null;
        const fMs = hkParseYmdUtcMs(fStr);
        const activeDaysToRef = (fMs != null && refMs != null) ? Math.max(0, hkDaysBetweenUtcMs(fMs, refMs)) : 0;
        const acc = accruedByProp[name] || { accNights: 0, accNet: 0, accRawNet: 0, accGrossFees: 0 };
        const nights = Number(p.nights || 0);
        const adjTotal = adjTotalByProp[name] !== undefined ? hkRound2(adjTotalByProp[name]) : hkRound2(Number(p.net_amount || 0) * share);
        const rawTotal = rawTotalByProp[name] !== undefined ? hkRound2(rawTotalByProp[name]) : Number(p.net_amount || 0);
        const avgNightAdj = nights > 0 ? adjTotal / nights : 0;
        const avgNightRaw = nights > 0 ? rawTotal / nights : 0;

        let occToRef = null;
        let avgMonthActive = null;
        let rawAvgMonthActive = null;
        if (activeDaysToRef > 0) {
            const activeMonths = activeDaysToRef / (365.25 / 12);
            occToRef = (acc.accNights / activeDaysToRef) * 100;
            avgMonthActive = acc.accNet / activeMonths;
            rawAvgMonthActive = acc.accRawNet / activeMonths;
            sumAccruedNet += acc.accNet;
            sumActiveMonths += activeMonths;
            sumAccruedGrossFees += acc.accGrossFees || 0;
            sumActiveDays += activeDaysToRef;
            sumAccruedNights += acc.accNights || 0;
        }
        return {
            ...p,
            displayName: name,
            sharePct: Math.round(share * 100),
            rawNetAmount: rawTotal,
            rawAvgPerNight: avgNightRaw,
            rawAvgMonthActive,
            net_amount: adjTotal,
            avg_net_per_night: avgNightAdj,
            firstReservationDate: fStr,
            activeDaysToRef,
            accruedNightsToRef: acc.accNights,
            accruedNetToRef: acc.accNet,
            occToRef,
            avgMonthActive,
        };
    });

    const weightedMonthlyPerAl = sumActiveMonths > 0 ? sumAccruedNet / sumActiveMonths : null;
    const weightedDailyPerAlWithFees = sumActiveDays > 0 ? sumAccruedGrossFees / sumActiveDays : null;
    return {
        todayLisbonYmd,
        refDateStr,
        totalUniqueReservations: reservations.length,
        totalRawNet: hkRound2(totalRawNet),
        totalAdjNet: hkRound2(totalAdjNet),
        totalAdjInvoiced: hkRound2(totalAdjInvoiced),
        totalAdjInvoicedNet: hkRound2(totalAdjInvoicedNet),
        totalAdjPending: hkRound2(totalAdjPending),
        enrichedMonths,
        enrichedProps,
        weightedMonthlyPerAl,
        weightedDailyPerAlWithFees,
        sumActiveDays,
        sumAccruedNights: Math.round(sumAccruedNights),
    };
}

async function fetchWorkflowHealth(rerender = false) {
    try {
        const res = await fetchWithTimeout(`${WORKER_BASE_URL}?action=workflowHealth`, {}, 6000);
        if (!res.ok) return;
        const payload = await res.json();
        if (payload && typeof payload === "object") {
            hkWorkflowHealth = payload;
        }
    } catch (err) {
        // Falha pontual no health check não bloqueia a vista
    }
    if (rerender && (currentView === "cleaning" || currentView === "hostkit" || currentView === "calendar")) {
        renderCurrentView();
    }
}

async function fetchHostkitData(rerender = false) {
    try {
        const res = await fetchWithTimeout("./hostkit-data.json", {}, 8000);
        if (!res.ok) {
            throw new Error(`HTTP ${res.status}`);
        }
        const payload = await res.json();
        if (!payload || typeof payload !== "object") {
            throw new Error("Formato JSON inválido");
        }
        hostkitSnapshot = payload;
        hostkitLoadError = null;
    } catch (err) {
        hostkitLoadError = err && err.message ? err.message : "Erro ao carregar snapshot";
    }
    if (rerender && (currentView === "hostkit" || currentView === "cleaning" || currentView === "calendar")) {
        renderCurrentView();
    }
}

window.refreshHostkitSnapshot = function() {
    hostkitLoadError = null;
    if (currentView === "hostkit") {
        const btn = document.getElementById("hk-refresh-btn");
        if (btn) {
            btn.disabled = true;
            btn.textContent = "⏳ A atualizar...";
        }
    }
    fetchWorkflowHealth(true);
    fetchHostkitData(true);
};

window.switchHostkitSubTab = function(tabName) {
    hostkitSubTab = (tabName === "net_profit" || tabName === "stats") ? "net_profit" : "invoicing";
    showHostkitView();
};

function renderHostkitInvoicingTab(data) {
    const s = data.summary || {};
    const panel = document.getElementById("hk-tab-content");
    if (!panel) return;

    const emails = Array.isArray(data.emails) ? data.emails : [];
    const reservations = Array.isArray(data.reservations) ? data.reservations : [];
    const warnings = Array.isArray(data.warnings) ? data.warnings : [];
    const propNames = Array.from(new Set(reservations.map(r => r.property_name).filter(Boolean))).sort();
    const {
        totalAdjInvoiced,
        totalAdjInvoicedNet,
        totalAdjPending,
    } = computeHostkitActiveMetrics(data);

    let warnHtml = "";
    if (warnings.length > 0) {
        warnHtml = `
            <div class="hk-warn-box">
                <strong>⚠️ Avisos (${warnings.length}):</strong>
                <ul style="margin: 6px 0 0 18px; padding: 0;">
                    ${warnings.map(w => `<li>${hkEscapeHtml(w)}</li>`).join("")}
                </ul>
            </div>
        `;
    }

    const propOptions = [`<option value="">Todos os alojamentos</option>`]
        .concat(propNames.map(p => `<option value="${hkEscapeHtml(p)}" ${hostkitPropFilter === p ? "selected" : ""}>${hkEscapeHtml(p)}</option>`))
        .join("");

    panel.innerHTML = `
        <div class="hk-wrap">
            ${warnHtml}
            <div class="hk-panel">
                <h2>
                    <span>📬 Emails Airbnb Detetados (Gmail) vs Hostkit</span>
                    <span class="hk-badge hk-badge-info">${emails.length} emails</span>
                </h2>
                <div class="hk-table-wrap">
                    <table class="hk-table">
                        <thead>
                            <tr>
                                <th>Data Email</th>
                                <th>Evento</th>
                                <th>Código</th>
                                <th>Alojamento</th>
                                <th>Anúncio Airbnb</th>
                                <th>Hóspede</th>
                                <th>Check-in</th>
                                <th>Check-out</th>
                                <th class="num">Líquido</th>
                                <th class="num">Comissão</th>
                                <th>Sync</th>
                                <th>Faturação</th>
                            </tr>
                        </thead>
                        <tbody id="hk-emails-tbody"></tbody>
                    </table>
                </div>
                <div id="hk-emails-load-bar" class="hk-load-bar"></div>
            </div>
            <div class="hk-kpi-grid">
                <div class="hk-card">
                    <div class="hk-card-label">Reservas na Hostkit</div>
                    <div class="hk-card-val">${hkEscapeHtml(s.total_reservations ?? 0)}</div>
                    <div class="hk-card-sub">${hkEscapeHtml(s.emails_detected ?? 0)} emails detetados (últimos ${hkEscapeHtml(data.email_window_days ?? 30)}d)</div>
                </div>
                <div class="hk-card">
                    <div class="hk-card-label">Já Faturadas (c/ taxas · 45% Vizinhos)</div>
                    <div class="hk-card-val">${hkEscapeHtml(hkFormatEur(totalAdjInvoiced))}</div>
                    <div class="hk-card-sub">Sem taxa Airbnb: ${hkEscapeHtml(hkFormatEur(totalAdjInvoicedNet))} · ${hkEscapeHtml(s.invoiced_count ?? 0)} reservas</div>
                </div>
                <div class="hk-card">
                    <div class="hk-card-label">Por Faturar (est.)</div>
                    <div class="hk-card-val">${hkEscapeHtml(hkFormatEur(totalAdjPending))}</div>
                    <div class="hk-card-sub">${hkEscapeHtml(s.pending_invoice_count ?? 0)} reservas pendentes (c/ 45% Vizinho 1–3)</div>
                </div>
            </div>
            <div class="hk-panel">
                <h2>
                    <span>🧾 Reservas na Hostkit (Ativas & Arquivadas)</span>
                    <span id="hk-res-count" class="hk-badge hk-badge-info">0 reservas</span>
                </h2>
                <div class="hk-filters">
                    <input id="hk-res-search" class="hk-input" type="search" placeholder="Filtrar por código, hóspede ou alojamento..." value="${hkEscapeHtml(hostkitSearchQuery)}">
                    <select id="hk-res-prop" class="hk-select" aria-label="Filtrar por alojamento">${propOptions}</select>
                    <select id="hk-res-inv" class="hk-select" aria-label="Filtrar por estado de faturação">
                        <option value="all" ${hostkitInvFilter === "all" ? "selected" : ""}>Faturação: Todas</option>
                        <option value="yes" ${hostkitInvFilter === "yes" ? "selected" : ""}>Já faturadas</option>
                        <option value="no" ${hostkitInvFilter === "no" ? "selected" : ""}>Por faturar</option>
                    </select>
                    <select id="hk-res-arch" class="hk-select" aria-label="Filtrar por arquivo">
                        <option value="all" ${hostkitArchFilter === "all" ? "selected" : ""}>Estado: Todas</option>
                        <option value="active" ${hostkitArchFilter === "active" ? "selected" : ""}>Apenas ativas</option>
                        <option value="archived" ${hostkitArchFilter === "archived" ? "selected" : ""}>Apenas arquivadas</option>
                    </select>
                </div>
                <div id="hk-res-subtotal" style="font-size: 12.5px; opacity: 0.85; margin-bottom: 10px; font-variant-numeric: tabular-nums;"></div>
                <div class="hk-table-wrap">
                    <table class="hk-table">
                        <thead>
                            <tr>
                                <th>Código</th>
                                <th>Alojamento</th>
                                <th>Check-in</th>
                                <th>Check-out</th>
                                <th class="num">Noites</th>
                                <th>Hóspede</th>
                                <th>Canal</th>
                                <th class="num">Bruto s/ Taxas</th>
                                <th class="num">Comissão</th>
                                <th class="num">Total Hóspede</th>
                                <th>Faturação</th>
                                <th>Arquivo</th>
                            </tr>
                        </thead>
                        <tbody id="hk-res-tbody"></tbody>
                    </table>
                </div>
                <div id="hk-res-load-bar" class="hk-load-bar"></div>
            </div>
        </div>
    `;

    const renderEmailRows = () => {
        const emTbody = document.getElementById("hk-emails-tbody");
        emTbody.textContent = "";
        if (emails.length === 0) {
            const tr = document.createElement("tr");
            const td = document.createElement("td");
            td.colSpan = 12;
            td.textContent = "Nenhum email de reserva/alteração/cancelamento encontrado na janela.";
            tr.appendChild(td);
            emTbody.appendChild(tr);
            hkRenderPagination("hk-emails-load-bar", 0, hostkitEmailsLimit, "emails", () => {});
            return;
        }
        const cancelledRcodes = new Set(
            emails.filter(e => e && e.event_type === "cancelled" && e.rcode).map(e => e.rcode)
        );
        const visibleEmails = emails.slice(0, hostkitEmailsLimit);
        visibleEmails.forEach(em => {
            const tr = document.createElement("tr");
            tr.appendChild(hkTd(em.received_at_lisbon || "-"));
            const evtMap = { confirmed: "Confirmada", altered: "Alterada", cancelled: "Cancelamento" };
            const tdEvt = document.createElement("td");
            const evtCls = em.event_type === "cancelled"
                ? "hk-badge-ok"
                : (em.event_type === "altered" ? "hk-badge-warn" : "hk-badge-info");
            tdEvt.appendChild(hkEl("span", `hk-badge ${evtCls}`, evtMap[em.event_type] || em.event_type || "-"));
            tr.appendChild(tdEvt);
            tr.appendChild(hkTd(em.rcode || "-"));
            tr.appendChild(hkTd(em.property_name || "-"));
            tr.appendChild(hkTd(em.airbnb_name || "-"));
            tr.appendChild(hkTd(em.guest_name || "-"));
            tr.appendChild(hkTd(em.check_in || "-"));
            tr.appendChild(hkTd(em.check_out || "-"));
            tr.appendChild(hkTd(hkFormatEur(em.email_net_amount), "num"));
            tr.appendChild(hkTd(hkFormatEur(em.email_commission), "num"));

            const tdSync = document.createElement("td");
            let syncTxt = String(em.sync_status || "-");
            let syncLow = syncTxt.toLowerCase();
            let badgeCls = "hk-badge-warn";
            if (em.event_type === "cancelled") {
                if (!em.in_hostkit || syncLow.includes("cancelamento") || syncLow.includes("cancelada")) {
                    syncTxt = "Cancelamento";
                    badgeCls = "hk-badge-ok";
                }
            } else if (!em.in_hostkit && (syncLow === "cancelada" || cancelledRcodes.has(em.rcode))) {
                syncTxt = "Cancelada";
                badgeCls = "hk-badge-danger";
            } else if (syncLow.includes("s/ valores") || syncLow.includes("sem valores") || syncLow.includes("pendente")) {
                badgeCls = "hk-badge-warn";
            } else if (em.in_hostkit || syncLow.includes("atualizada")) {
                badgeCls = "hk-badge-ok";
            }
            tdSync.appendChild(hkEl("span", `hk-badge ${badgeCls}`, syncTxt));
            tr.appendChild(tdSync);

            const tdInv = document.createElement("td");
            if (em.invoiced) {
                tdInv.appendChild(hkEl("span", "hk-badge hk-badge-ok", "Faturada " + hkFormatEur(em.invoiced_value)));
            } else if (em.in_hostkit) {
                tdInv.appendChild(hkEl("span", "hk-badge hk-badge-warn", "Por faturar"));
            } else {
                tdInv.textContent = "-";
            }
            tr.appendChild(tdInv);
            emTbody.appendChild(tr);
        });
        hkRenderPagination("hk-emails-load-bar", emails.length, hostkitEmailsLimit, "emails", step => {
            hostkitEmailsLimit += step;
            renderEmailRows();
        });
    };
    renderEmailRows();

    const renderResRows = () => {
        const q = hostkitSearchQuery.trim().toLowerCase();
        const filtered = reservations.filter(r => {
            if (hostkitPropFilter && r.property_name !== hostkitPropFilter) return false;
            if (hostkitInvFilter === "yes" && !r.invoiced) return false;
            if (hostkitInvFilter === "no" && r.invoiced) return false;
            if (hostkitArchFilter === "active" && r.archived) return false;
            if (hostkitArchFilter === "archived" && !r.archived) return false;
            if (q) {
                const hay = `${r.rcode || ""} ${r.property_name || ""} ${r.guest_name || ""} ${r.provider || ""}`.toLowerCase();
                if (!hay.includes(q)) return false;
            }
            return true;
        });

        let sumNet = 0, sumComm = 0, sumGross = 0, sumNights = 0;
        filtered.forEach(r => {
            sumNet += Number(r.net_amount || 0);
            sumComm += Number(r.host_commission || 0);
            sumGross += Number(r.gross_amount || 0);
            sumNights += Number(r.nights || 0);
        });

        const countEl = document.getElementById("hk-res-count");
        if (countEl) countEl.textContent = `${filtered.length} reservas`;
        const subEl = document.getElementById("hk-res-subtotal");
        if (subEl) {
            subEl.textContent = `Seleção: ${filtered.length} reserva(s) · ${sumNights} noite(s) · Bruto s/ taxas: ${hkFormatEur(sumNet)} · Comissão: ${hkFormatEur(sumComm)} · Total hóspede: ${hkFormatEur(sumGross)}`;
        }

        const tbody = document.getElementById("hk-res-tbody");
        tbody.textContent = "";
        if (filtered.length === 0) {
            const tr = document.createElement("tr");
            const td = document.createElement("td");
            td.colSpan = 12;
            td.textContent = "Sem reservas para os filtros selecionados.";
            tr.appendChild(td);
            tbody.appendChild(tr);
            hkRenderPagination("hk-res-load-bar", 0, hostkitResLimit, "reservas", () => {});
            return;
        }

        const visibleRes = filtered.slice(0, hostkitResLimit);
        visibleRes.forEach(r => {
            const tr = document.createElement("tr");
            tr.appendChild(hkTd(r.rcode || "-"));
            tr.appendChild(hkTd(r.property_name || "-"));
            tr.appendChild(hkTd(r.check_in || "-"));
            tr.appendChild(hkTd(r.check_out || "-"));
            tr.appendChild(hkTd(r.nights ?? 0, "num"));
            tr.appendChild(hkTd(r.guest_name || "-"));
            tr.appendChild(hkTd(r.provider || "-"));
            tr.appendChild(hkTd(hkFormatEur(r.net_amount), "num"));
            tr.appendChild(hkTd(hkFormatEur(r.host_commission), "num"));
            tr.appendChild(hkTd(hkFormatEur(r.gross_amount), "num"));

            const tdInv = document.createElement("td");
            tdInv.appendChild(
                hkEl(
                    "span",
                    `hk-badge ${r.invoiced ? "hk-badge-ok" : "hk-badge-warn"}`,
                    r.invoiced ? ("Faturada " + hkFormatEur(r.invoiced_value)) : "Por faturar"
                )
            );
            tr.appendChild(tdInv);

            const tdArch = document.createElement("td");
            tdArch.appendChild(
                hkEl("span", `hk-badge ${r.archived ? "hk-badge-muted" : "hk-badge-info"}`, r.archived ? "Arquivada" : "Ativa")
            );
            tr.appendChild(tdArch);
            tbody.appendChild(tr);
        });

        hkRenderPagination("hk-res-load-bar", filtered.length, hostkitResLimit, "reservas", step => {
            hostkitResLimit += step;
            renderResRows();
        });
    };

    document.getElementById("hk-res-search").addEventListener("input", e => {
        hostkitSearchQuery = e.target.value;
        hostkitResLimit = 10;
        renderResRows();
    });
    document.getElementById("hk-res-prop").addEventListener("change", e => {
        hostkitPropFilter = e.target.value;
        hostkitResLimit = 10;
        renderResRows();
    });
    document.getElementById("hk-res-inv").addEventListener("change", e => {
        hostkitInvFilter = e.target.value;
        hostkitResLimit = 10;
        renderResRows();
    });
    document.getElementById("hk-res-arch").addEventListener("change", e => {
        hostkitArchFilter = e.target.value;
        hostkitResLimit = 10;
        renderResRows();
    });
    renderResRows();
}

function hkCurrentLisbonMonth() {
    try {
        return new Intl.DateTimeFormat("en-CA", {
            timeZone: "Europe/Lisbon",
            year: "numeric",
            month: "2-digit",
        }).format(new Date()).slice(0, 7);
    } catch (e) {
        const d = new Date();
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    }
}

function hkSelectChartMonthsWithCurrent(months, currentYm, maxBars = 14) {
    if (!Array.isArray(months) || months.length <= maxBars) return months || [];
    const curIdx = months.findIndex(m => m.month === currentYm);
    if (curIdx === -1) return months.slice(-maxBars);
    let start = Math.max(0, curIdx - (maxBars - 3));
    if (start + maxBars > months.length) start = Math.max(0, months.length - maxBars);
    return months.slice(start, start + maxBars);
}

function hkShortMonthAxisLabel(ym) {
    if (!ym || !/^\d{4}-\d{2}$/.test(ym)) return ym || "-";
    return `${ym.slice(5, 7)}/${ym.slice(2, 4)}`;
}

function hkRenderMonthlyBarChart(hostId, items, currentYm, selectedMonth, autoCenter, onSelectMonth, getValue, getTooltip, ariaLabel, getPaidValue = null) {
    const chartHost = document.getElementById(hostId);
    if (!chartHost) return;
    const prevScroll = chartHost.scrollLeft;
    chartHost.textContent = "";
    const chartMonths = Array.isArray(items) ? items : [];
    if (chartMonths.length === 0) {
        chartHost.textContent = "Sem dados mensais disponíveis.";
        return;
    }

    const padL = 58, padR = 20, padT = 32, padB = 42, innerH = 196;
    const slotW = 86;
    const barW = 50;
    const vbW = Math.max(320, padL + padR + chartMonths.length * slotW);
    const vbH = padT + innerH + padB;
    const vals = chartMonths.map(m => Number(getValue(m) || 0));
    const maxPos = Math.max(100, ...vals);
    const minNeg = Math.min(0, ...vals);
    const range = Math.max(100, maxPos - minNeg);
    const zeroY = padT + (maxPos / range) * innerH;

    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", `0 0 ${vbW} ${vbH}`);
    svg.setAttribute("width", String(vbW));
    svg.setAttribute("height", String(vbH));
    svg.style.width = `${vbW}px`;
    svg.style.minWidth = `${vbW}px`;
    svg.style.height = `${vbH}px`;
    svg.style.display = "block";
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", ariaLabel);

    const defs = document.createElementNS(svgNS, "defs");
    const grad = document.createElementNS(svgNS, "linearGradient");
    grad.setAttribute("id", "hkAirbnbBarGrad");
    grad.setAttribute("x1", "0");
    grad.setAttribute("y1", "1");
    grad.setAttribute("x2", "0");
    grad.setAttribute("y2", "0");
    [
        ["0%", "#BD31A1"],
        ["25%", "#D6258E"],
        ["50%", "#E92377"],
        ["75%", "#F4335E"],
        ["100%", "#F84A4E"],
    ].forEach(([offset, color]) => {
        const stop = document.createElementNS(svgNS, "stop");
        stop.setAttribute("offset", offset);
        stop.setAttribute("stop-color", color);
        grad.appendChild(stop);
    });
    defs.appendChild(grad);
    svg.appendChild(defs);

    for (let t = 0; t <= 4; t++) {
        const valTick = minNeg + (range * t) / 4;
        const y = padT + innerH - (innerH * t) / 4;
        const grid = document.createElementNS(svgNS, "line");
        grid.setAttribute("x1", String(padL));
        grid.setAttribute("x2", String(vbW - padR));
        grid.setAttribute("y1", String(y));
        grid.setAttribute("y2", String(y));
        grid.setAttribute("stroke", "currentColor");
        grid.setAttribute("stroke-opacity", Math.abs(valTick) < 1 ? "0.24" : "0.10");
        svg.appendChild(grid);

        const yLbl = document.createElementNS(svgNS, "text");
        yLbl.setAttribute("x", String(padL - 8));
        yLbl.setAttribute("y", String(y + 4));
        yLbl.setAttribute("text-anchor", "end");
        yLbl.setAttribute("font-size", "12");
        yLbl.setAttribute("fill", "currentColor");
        yLbl.setAttribute("opacity", "0.72");
        yLbl.textContent = Math.abs(valTick) >= 1000 ? `${(valTick / 1000).toFixed(0)}k€` : `${Math.round(valTick)}€`;
        svg.appendChild(yLbl);
    }

    const accentColor = currentTheme === "cyber" ? "#00ff41" : "#D6258E";
    const curPillBg = currentTheme === "outono" ? "#f59e0b" : (currentTheme === "cyber" ? "#00ff41" : "#222222");
    const curPillText = currentTheme === "outono" ? "#111827" : (currentTheme === "cyber" ? "#000000" : "#ffffff");
    const negativeColor = "#ef4444";

    let focusXCenter = null;

    chartMonths.forEach((m, idx) => {
        const val = Number(getValue(m) || 0);
        const isCur = m.month === currentYm;
        const isSel = m.month === selectedMonth;
        const barH = val === 0 ? 2 : Math.max(8, (Math.abs(val) / range) * innerH);
        const xCenter = padL + idx * slotW + slotW / 2;
        const x = xCenter - barW / 2;
        const y = val >= 0 ? (zeroY - barH) : zeroY;

        if (isCur) focusXCenter = xCenter;

        if (isSel) {
            const halo = document.createElementNS(svgNS, "rect");
            halo.setAttribute("x", String(x - 6));
            halo.setAttribute("y", String(padT - 8));
            halo.setAttribute("width", String(barW + 12));
            halo.setAttribute("height", String(innerH + 40));
            halo.setAttribute("rx", "12");
            halo.setAttribute("fill", accentColor);
            halo.setAttribute("fill-opacity", "0.08");
            halo.setAttribute("stroke", accentColor);
            halo.setAttribute("stroke-opacity", "0.45");
            halo.setAttribute("stroke-width", "1.5");
            svg.appendChild(halo);
        }

        const r = Math.min(8, barH / 2, barW / 2);
        const clipId = `hk-clip-${hostId}-${idx}`;
        let dPath = "";
        if (val >= 0) {
            const b = y + barH;
            dPath = `M${x},${b} L${x},${y + r} Q${x},${y} ${x + r},${y} L${x + barW - r},${y} Q${x + barW},${y} ${x + barW},${y + r} L${x + barW},${b} Z`;
        } else {
            const b = y + barH;
            dPath = `M${x},${y} L${x + barW},${y} L${x + barW},${b - r} Q${x + barW},${b} ${x + barW - r},${b} L${x + r},${b} Q${x},${b} ${x},${b - r} Z`;
        }

        const unpaidColor = currentTheme === "outono"
            ? "rgba(214, 37, 142, 0.28)"
            : (currentTheme === "cyber" ? "rgba(0, 255, 65, 0.22)" : "#FAE6F5");

        if (val >= 0 && typeof getPaidValue === "function") {
            const clip = document.createElementNS(svgNS, "clipPath");
            clip.setAttribute("id", clipId);
            const clipShape = document.createElementNS(svgNS, "path");
            clipShape.setAttribute("d", dPath);
            clip.appendChild(clipShape);
            defs.appendChild(clip);

            const paidVal = Math.max(0, Math.min(val, Number(getPaidValue(m) || 0)));
            const paidH = val > 0 ? (paidVal / val) * barH : 0;

            const grp = document.createElementNS(svgNS, "g");
            grp.setAttribute("clip-path", `url(#${clipId})`);

            if (paidH < barH) {
                const unpaidRect = document.createElementNS(svgNS, "rect");
                unpaidRect.setAttribute("x", String(x));
                unpaidRect.setAttribute("y", String(y));
                unpaidRect.setAttribute("width", String(barW));
                unpaidRect.setAttribute("height", String(barH));
                unpaidRect.setAttribute("fill", unpaidColor);
                grp.appendChild(unpaidRect);
            }
            if (paidH > 0) {
                const paidRect = document.createElementNS(svgNS, "rect");
                paidRect.setAttribute("x", String(x));
                paidRect.setAttribute("y", String(y + barH - paidH));
                paidRect.setAttribute("width", String(barW));
                paidRect.setAttribute("height", String(paidH));
                paidRect.setAttribute("fill", currentTheme === "cyber" ? (isCur ? "#facc15" : "#00ff41") : "url(#hkAirbnbBarGrad)");
                grp.appendChild(paidRect);
            }
            svg.appendChild(grp);
        }

        const barPath = document.createElementNS(svgNS, "path");
        barPath.setAttribute("d", dPath);
        if (val < 0) {
            barPath.setAttribute("fill", negativeColor);
        } else if (typeof getPaidValue === "function") {
            barPath.setAttribute("fill", "transparent");
            barPath.setAttribute("stroke", currentTheme === "cyber" ? (isCur ? "#facc15" : "#00ff41") : "#D32690");
            barPath.setAttribute("stroke-width", isCur || isSel ? "1.6" : "1");
        } else if (currentTheme === "cyber") {
            barPath.setAttribute("fill", isCur ? "#facc15" : "#00ff41");
        } else {
            barPath.setAttribute("fill", "url(#hkAirbnbBarGrad)");
            barPath.setAttribute("stroke", "#D32690");
            barPath.setAttribute("stroke-width", isCur || isSel ? "1.6" : "1");
        }
        const tt = document.createElementNS(svgNS, "title");
        tt.textContent = getTooltip(m, isCur);
        barPath.appendChild(tt);
        svg.appendChild(barPath);

        const vTxt = document.createElementNS(svgNS, "text");
        vTxt.setAttribute("x", String(xCenter));
        vTxt.setAttribute("y", String(val >= 0 ? Math.max(16, y - 6) : Math.min(padT + innerH - 3, y + barH + 14)));
        vTxt.setAttribute("text-anchor", "middle");
        vTxt.setAttribute("font-size", "14");
        vTxt.setAttribute("font-weight", (isCur || isSel) ? "900" : "800");
        vTxt.setAttribute("fill", isCur ? accentColor : "currentColor");
        const absVal = Math.abs(val);
        const signStr = val < 0 ? "-" : "";
        vTxt.textContent = absVal >= 1000 ? `${signStr}${(absVal / 1000).toFixed(1).replace(".", ",")}k` : `${Math.round(val)}€`;
        svg.appendChild(vTxt);

        if (isCur) {
            const pill = document.createElementNS(svgNS, "rect");
            pill.setAttribute("x", String(xCenter - 27));
            pill.setAttribute("y", String(padT + innerH + 6));
            pill.setAttribute("width", "54");
            pill.setAttribute("height", "24");
            pill.setAttribute("rx", "12");
            pill.setAttribute("fill", curPillBg);
            svg.appendChild(pill);
        }

        const mTxt = document.createElementNS(svgNS, "text");
        mTxt.setAttribute("x", String(xCenter));
        mTxt.setAttribute("y", String(padT + innerH + 22));
        mTxt.setAttribute("text-anchor", "middle");
        mTxt.setAttribute("font-size", "12.5");
        mTxt.setAttribute("font-weight", (isCur || isSel) ? "800" : "600");
        mTxt.setAttribute("fill", isCur ? curPillText : "currentColor");
        mTxt.setAttribute("opacity", (isCur || isSel) ? "1" : "0.78");
        mTxt.textContent = hkShortMonthAxisLabel(m.month);
        svg.appendChild(mTxt);

        if (typeof onSelectMonth === "function") {
            const hit = document.createElementNS(svgNS, "rect");
            hit.setAttribute("x", String(padL + idx * slotW));
            hit.setAttribute("y", String(padT - 8));
            hit.setAttribute("width", String(slotW));
            hit.setAttribute("height", String(innerH + 38));
            hit.setAttribute("fill", "transparent");
            hit.style.cursor = "pointer";
            hit.setAttribute("role", "button");
            hit.setAttribute("tabindex", "0");
            hit.setAttribute("aria-pressed", isSel ? "true" : "false");
            hit.setAttribute("aria-label", getTooltip(m, isCur));
            const ttHit = document.createElementNS(svgNS, "title");
            ttHit.textContent = getTooltip(m, isCur);
            hit.appendChild(ttHit);
            hit.addEventListener("click", () => onSelectMonth(m.month));
            hit.addEventListener("keydown", e => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectMonth(m.month);
                }
            });
            svg.appendChild(hit);
        }
    });
    chartHost.appendChild(svg);

    if (autoCenter) {
        if (focusXCenter == null && selectedMonth) {
            const selIdx = chartMonths.findIndex(m => m.month === selectedMonth);
            if (selIdx >= 0) focusXCenter = padL + selIdx * slotW + slotW / 2;
        }
        requestAnimationFrame(() => {
            if (focusXCenter != null && chartHost.clientWidth > 0) {
                const target = Math.max(0, Math.min(vbW - chartHost.clientWidth, focusXCenter - chartHost.clientWidth / 2));
                chartHost.scrollLeft = target;
            }
        });
    } else {
        chartHost.scrollLeft = prevScroll;
    }
}

function hkSyncSortHeaderUI(rowSelector, activeKey, sortDir) {
    const ths = Array.from(document.querySelectorAll(`${rowSelector} th[data-sort-key]`));
    ths.forEach(th => {
        const key = th.getAttribute("data-sort-key");
        const btn = th.querySelector(".hk-sort-btn");
        const arrow = th.querySelector(".hk-sort-arrow");
        const active = key === activeKey;
        th.setAttribute("aria-sort", active ? (sortDir === "asc" ? "ascending" : "descending") : "none");
        if (btn) btn.classList.toggle("active", active);
        if (arrow) arrow.textContent = active ? (sortDir === "asc" ? "▲" : "▼") : "⇅";
    });
}

function renderHostkitNetSalaryTab(data) {
    const panel = document.getElementById("hk-tab-content");
    if (!panel) return;

    const {
        todayLisbonYmd,
        refDateStr,
        totalUniqueReservations,
        totalRawNet,
        totalAdjNet,
        enrichedMonths,
        enrichedProps: propStats,
        weightedMonthlyPerAl,
        weightedDailyPerAlWithFees,
        sumActiveDays,
        sumAccruedNights,
    } = computeHostkitActiveMetrics(data);
    const { monthlyTotals: salaryByMonth } = computeMonthlyCleaningSalaries();
    const reservations = Array.isArray(data.reservations) ? data.reservations : [];
    const allChartProps = Array.from(new Set([
        ...reservations.map(r => r.property_name).filter(Boolean),
        ...propStats.map(p => p.displayName).filter(Boolean),
    ])).sort((a, b) => a.localeCompare(b, "pt"));
    if (!hostkitChartSelectedProps) {
        hostkitChartSelectedProps = new Set(allChartProps);
    } else {
        const valid = new Set(allChartProps);
        hostkitChartSelectedProps = new Set(Array.from(hostkitChartSelectedProps).filter(p => valid.has(p)));
    }
    const crossExamples = Array.isArray(data.cross_month_examples) ? data.cross_month_examples : [];
    const currentYm = hkCurrentLisbonMonth();
    const minWindowYm = hkAddMonths(currentYm, -12);
    const maxWindowYm = hkAddMonths(currentYm, 12);

    const monthMap = {};
    enrichedMonths.forEach(m => { monthMap[m.month] = m; });
    const allMonthKeys = Array.from(new Set([
        ...enrichedMonths.map(m => m.month),
        ...Object.keys(salaryByMonth),
    ])).filter(Boolean).sort();

    const rows = allMonthKeys.map(ym => {
        const ms = monthMap[ym] || null;
        const gross = ms ? Number(ms.net_amount || 0) : 0;
        const paidGross = ms ? Number(ms.paidNetAmount != null ? ms.paidNetAmount : gross) : 0;
        const unpaidGross = Math.max(0, hkRound2(gross - paidGross));
        const salary = hkRound2(salaryByMonth[ym] || 0);
        const net = hkRound2(gross - salary);
        const equivALs = ms ? Number(ms.equivALs || 0) : 0;
        const nights = ms ? Number(ms.nights || 0) : 0;
        const touches = ms ? Number(ms.reservation_touches || 0) : 0;
        const occPct = ms ? ms.occPct : null;
        const avgGrossAl = equivALs > 0 ? gross / equivALs : null;
        const avgNetAl = equivALs > 0 ? net / equivALs : null;
        const avgNight = nights > 0 ? gross / nights : 0;
        const marginPct = gross > 0 ? (net / gross) * 100 : null;
        return {
            month: ym,
            ms,
            gross,
            paidGross,
            unpaidGross,
            salary,
            net,
            nights,
            touches,
            occPct,
            equivALs,
            openedCount: ms ? ms.openedCount : 0,
            avgGrossAl,
            avgNetAl,
            avgNight,
            marginPct,
            isFuture: ym > currentYm,
        };
    });

    const realizedRows = rows.filter(r => !r.isFuture);
    const realGross = hkRound2(realizedRows.reduce((s, r) => s + r.gross, 0));
    const realSalary = hkRound2(realizedRows.reduce((s, r) => s + r.salary, 0));
    const realNet = hkRound2(realGross - realSalary);
    const realMargin = realGross > 0 ? (realNet / realGross) * 100 : 0;
    const realMonthCount = realizedRows.filter(r => r.gross > 0 || r.salary > 0).length;
    const avgMonthlyNet = realMonthCount > 0 ? realNet / realMonthCount : 0;

    const allGross = hkRound2(rows.reduce((s, r) => s + r.gross, 0));
    const allSalary = hkRound2(rows.reduce((s, r) => s + r.salary, 0));
    const allNet = hkRound2(allGross - allSalary);
    const totalNights = rows.reduce((acc, r) => acc + r.nights, 0);
    const avgPerNight = totalNights > 0 ? (allGross / totalNights) : 0;

    const hasCurrentInChart = rows.some(m => m.month === currentYm);
    if (!hostkitSelectedChartMonth || !rows.some(m => m.month === hostkitSelectedChartMonth)) {
        hostkitSelectedChartMonth = hasCurrentInChart
            ? currentYm
            : (rows.length > 0 ? rows[rows.length - 1].month : null);
    }

    const windowRows = rows.filter(r => r.month >= minWindowYm && r.month <= maxWindowYm);

    panel.innerHTML = `
        <div class="hk-wrap">
            ${!historyLoadedOk ? `<div class="hk-warn-box">⏳ A carregar dados dos salários da cloud... assim que terminar esta vista atualiza automaticamente.</div>` : ""}
            <div class="hk-kpi-grid">
                <div class="hk-card">
                    <div class="hk-card-label">Ganho Bruto (s/ Taxas Airbnb)</div>
                    <div class="hk-card-val">${hkEscapeHtml(hkFormatEur(realGross))}</div>
                    <div class="hk-card-sub">Até ${hkEscapeHtml(currentYm)} · c/ 45% Vizinho 1–3</div>
                </div>
                <div class="hk-card">
                    <div class="hk-card-label">Salários das Limpezas</div>
                    <div class="hk-card-val">${hkEscapeHtml(hkFormatEur(realSalary))}</div>
                    <div class="hk-card-sub">Pagos + pendentes na aba Pagamentos (até ${hkEscapeHtml(currentYm)})</div>
                </div>
                <div class="hk-card">
                    <div class="hk-card-label">Ganho Líquido</div>
                    <div class="hk-card-val">${hkEscapeHtml(hkFormatEur(realNet))}</div>
                    <div class="hk-card-sub">Margem ${realMargin.toFixed(1).replace(".", ",")}% · Média ${hkEscapeHtml(hkFormatEur(avgMonthlyNet))}/mês (${realMonthCount} meses)</div>
                </div>
                <div class="hk-card">
                    <div class="hk-card-label">Média Bruta / Noite (c/ taxas · por AL)</div>
                    <div class="hk-card-val">${weightedDailyPerAlWithFees != null ? hkEscapeHtml(hkFormatEur(weightedDailyPerAlWithFees)) : "-"}</div>
                    <div class="hk-card-sub">${sumAccruedNights} noites vendidas / ${sumActiveDays} noites-AL ativas (c/ 45% Vizinhos)</div>
                </div>
                <div class="hk-card">
                    <div class="hk-card-label">Média Bruta / Mês (por AL · s/ comissão)</div>
                    <div class="hk-card-val">${weightedMonthlyPerAl != null ? hkEscapeHtml(hkFormatEur(weightedMonthlyPerAl)) : "-"}</div>
                    <div class="hk-card-sub">Sem comissão Airbnb · desde a 1ª reserva até ${hkEscapeHtml(refDateStr)} (c/ 45% Vizinhos)</div>
                </div>
            </div>
            <div class="hk-panel">
                <h2>
                    <span>📈 Desempenho Mensal</span>
                    <span style="display:inline-flex; gap:6px; flex-wrap:wrap; align-items:center;">
                        <span class="hk-legend-badge"><span class="hk-legend-dot"></span>Pago</span>
                        <span class="hk-legend-badge"><span style="width:9px; height:9px; border-radius:50%; display:inline-block; background:#FAE6F5; border:1px solid #D32690;"></span>Por pagar (ch-in+3d)</span>
                        ${hasCurrentInChart ? `<span class="hk-legend-badge" style="background:#222; color:#fff;">Mês atual (${hkEscapeHtml(hkShortMonthAxisLabel(currentYm))})</span>` : ""}
                    </span>
                </h2>
                <div class="hk-al-filter-wrap">
                    <button id="hk-chart-filter-toggle" type="button" class="hk-tab-btn" style="padding: 6px 12px; font-size: 12.5px;"></button>
                    <div id="hk-chart-prop-drawer" class="hk-al-drawer" style="display: ${hostkitChartPropsOpen ? "block" : "none"};"></div>
                </div>
                <div id="hk-net-chart" class="hk-chart-wrap"></div>
                <div id="hk-net-chart-detail" class="hk-chart-detail"></div>
            </div>
            <div class="hk-panel">
                <h2>
                    <span>📅 Detalhe por Mês</span>
                    <button id="hk-toggle-all-months" type="button" class="hk-tab-btn" style="padding: 6px 12px; font-size: 12.5px;"></button>
                </h2>
                <div class="hk-table-wrap">
                    <table class="hk-table">
                        <thead>
                            <tr id="hk-net-thead-row">
                                <th data-sort-key="month"><button type="button" class="hk-sort-btn">Mês <span class="hk-sort-arrow">⇅</span></button></th>
                                <th class="num" data-sort-key="als"><button type="button" class="hk-sort-btn">ALs Ativos <span class="hk-sort-arrow">⇅</span></button></th>
                                <th class="num" data-sort-key="occupancy"><button type="button" class="hk-sort-btn">Ocupação <span class="hk-sort-arrow">⇅</span></button></th>
                                <th class="num" data-sort-key="nights"><button type="button" class="hk-sort-btn">Noites <span class="hk-sort-arrow">⇅</span></button></th>
                                <th class="num" data-sort-key="touches"><button type="button" class="hk-sort-btn">Reservas <span class="hk-sort-arrow">⇅</span></button></th>
                                <th class="num" data-sort-key="gross"><button type="button" class="hk-sort-btn">Ganho Bruto (s/ taxas) <span class="hk-sort-arrow">⇅</span></button></th>
                                <th class="num" data-sort-key="salary"><button type="button" class="hk-sort-btn">Salários Limpezas <span class="hk-sort-arrow">⇅</span></button></th>
                                <th class="num" data-sort-key="net"><button type="button" class="hk-sort-btn">Ganho Líquido <span class="hk-sort-arrow">⇅</span></button></th>
                                <th class="num" data-sort-key="net_al"><button type="button" class="hk-sort-btn">Líquido / AL <span class="hk-sort-arrow">⇅</span></button></th>
                                <th class="num" data-sort-key="avg_night"><button type="button" class="hk-sort-btn">Média / Noite <span class="hk-sort-arrow">⇅</span></button></th>
                                <th class="num" data-sort-key="margin"><button type="button" class="hk-sort-btn">Margem <span class="hk-sort-arrow">⇅</span></button></th>
                            </tr>
                        </thead>
                        <tbody id="hk-net-tbody"></tbody>
                        <tfoot id="hk-net-tfoot"></tfoot>
                    </table>
                </div>
                <div id="hk-monthly-totals-bar" class="hk-load-bar"></div>
            </div>
            <div class="hk-panel">
                <h2>
                    <span>🏡 Rentabilidade por Alojamento</span>
                    <span style="font-size: 12px; opacity: 0.78;">100% por quarto (sem taxas Airbnb)</span>
                </h2>
                <div class="hk-table-wrap">
                    <table class="hk-table">
                        <thead>
                            <tr id="hk-prop-thead-row">
                                <th data-sort-key="name"><button type="button" class="hk-sort-btn">Alojamento <span class="hk-sort-arrow">⇅</span></button></th>
                                <th data-sort-key="first_res"><button type="button" class="hk-sort-btn">1ª Reserva <span class="hk-sort-arrow">⇅</span></button></th>
                                <th class="num" data-sort-key="nights"><button type="button" class="hk-sort-btn">Noites <span class="hk-sort-arrow">⇅</span></button></th>
                                <th class="num" data-sort-key="occupancy"><button type="button" class="hk-sort-btn">Ocupação (até hoje) <span class="hk-sort-arrow">⇅</span></button></th>
                                <th class="num" data-sort-key="monthly_avg"><button type="button" class="hk-sort-btn">Média / Mês (desde 1ª res.) <span class="hk-sort-arrow">⇅</span></button></th>
                                <th class="num" data-sort-key="avg_night"><button type="button" class="hk-sort-btn">Média / Noite <span class="hk-sort-arrow">⇅</span></button></th>
                                <th class="num" data-sort-key="total_net"><button type="button" class="hk-sort-btn">Ganho Total (s/ taxas) <span class="hk-sort-arrow">⇅</span></button></th>
                                <th data-sort-key="share"><button type="button" class="hk-sort-btn">Quota <span class="hk-sort-arrow">⇅</span></button></th>
                            </tr>
                        </thead>
                        <tbody id="hk-prop-tbody"></tbody>
                    </table>
                </div>
            </div>
            <div class="hk-panel">
                <button id="hk-cross-toggle" type="button" class="hk-collapse-btn" aria-expanded="${hostkitCrossOpen ? "true" : "false"}">
                    <span style="font-size: 16px; font-weight: 800; display: inline-flex; align-items: center; gap: 8px;">
                        <span>🔀 Reservas Divididas Entre Meses</span>
                        <span class="hk-badge hk-badge-info">${crossExamples.length} reservas</span>
                    </span>
                    <span id="hk-cross-arrow" class="hk-tab-btn" style="padding: 5px 11px; font-size: 12px;">${hostkitCrossOpen ? "▴ Ocultar" : "▾ Ver tabela"}</span>
                </button>
                <div id="hk-cross-body" class="hk-table-wrap" style="margin-top: 12px; display: ${hostkitCrossOpen ? "block" : "none"};">
                    <table class="hk-table">
                        <thead>
                            <tr>
                                <th>Código</th>
                                <th>Alojamento</th>
                                <th>Check-in</th>
                                <th>Check-out</th>
                                <th class="num">Noites</th>
                                <th class="num">Bruto s/ Taxas</th>
                                <th>Repartição Exata por Mês</th>
                            </tr>
                        </thead>
                        <tbody id="hk-cross-tbody"></tbody>
                    </table>
                </div>
            </div>
        </div>
    `;

    const buildFilteredChartRows = () => {
        const allSel = allChartProps.length > 0 && hostkitChartSelectedProps.size === allChartProps.length;
        if (allSel) return { chartRows: rows, allSelected: true };

        const aggByYm = {};
        reservations.forEach(r => {
            if (!hostkitChartSelectedProps.has(r.property_name)) return;
            const share = hkPropertyRevenueShare(r.property_name);
            const payoutDate = hkAddDaysYmd(r.check_in, 3);
            const isPaidRes = Boolean(payoutDate && payoutDate <= todayLisbonYmd);
            const splits = r.month_splits && typeof r.month_splits === "object" ? r.month_splits : null;
            if (!splits) return;
            Object.keys(splits).forEach(ym => {
                const part = splits[ym] || {};
                const partAmt = hkRound2(Number(part.net || 0) * share);
                if (!aggByYm[ym]) aggByYm[ym] = { gross: 0, paidGross: 0, nights: 0, touches: 0 };
                aggByYm[ym].gross = hkRound2(aggByYm[ym].gross + partAmt);
                if (isPaidRes) aggByYm[ym].paidGross = hkRound2(aggByYm[ym].paidGross + partAmt);
                aggByYm[ym].nights += Number(part.nights || 0);
                aggByYm[ym].touches += 1;
            });
        });

        const chartRows = rows.map(r => {
            const agg = aggByYm[r.month] || { gross: 0, paidGross: 0, nights: 0, touches: 0 };
            const unpaidGross = Math.max(0, hkRound2(agg.gross - agg.paidGross));
            return {
                ...r,
                gross: agg.gross,
                paidGross: agg.paidGross,
                unpaidGross,
                nights: agg.nights,
                touches: agg.touches,
            };
        });
        return { chartRows, allSelected: false };
    };

    const renderSelectedMonthCard = (chartRows, allSelected) => {
        const box = document.getElementById("hk-net-chart-detail");
        if (!box) return;
        const sel = chartRows.find(r => r.month === hostkitSelectedChartMonth) || chartRows[chartRows.length - 1];
        if (!sel) {
            box.style.display = "none";
            return;
        }
        box.style.display = "flex";
        const isCur = sel.month === currentYm;
        const metaParts = [];
        if (sel.nights > 0) metaParts.push(`${sel.nights} noites`);
        if (allSelected && sel.occPct != null) metaParts.push(`${sel.occPct.toFixed(1).replace(".", ",")}% ocupação`);
        if (allSelected && sel.openedCount > 0) metaParts.push(`${sel.equivALs.toFixed(1).replace(".", ",")} ALs ativos`);
        if (!allSelected) metaParts.push(`${hostkitChartSelectedProps.size}/${allChartProps.length} ALs selecionados`);
        if (sel.unpaidGross > 0) metaParts.push(`Pago ${hkFormatEur(sel.paidGross)} · Falta ${hkFormatEur(sel.unpaidGross)}`);
        const marginText = sel.marginPct != null ? `Margem ${sel.marginPct.toFixed(1).replace(".", ",")}%` : "Sem receita bruta";
        const netAlText = sel.avgNetAl != null ? `${hkFormatEur(sel.avgNetAl)}/AL` : "-";

        box.innerHTML = allSelected ? `
            <div class="hk-chart-detail-head">
                <div>
                    <strong>📅 ${hkEscapeHtml(hkFormatMonthLabel(sel.month))}</strong>
                    ${isCur ? `<span class="hk-badge hk-badge-info" style="margin-left:6px;">Mês atual</span>` : ""}
                    ${sel.isFuture ? `<span class="hk-badge hk-badge-muted" style="margin-left:6px;">Futuro</span>` : ""}
                </div>
                <span style="font-size:12px; opacity:0.8;">${hkEscapeHtml(metaParts.join(" · ") || "Sem estadias registadas")}</span>
            </div>
            <div class="hk-chart-detail-grid">
                <div class="hk-chart-detail-item">
                    <div class="hk-chart-detail-lbl">Salários Limpezas</div>
                    <div class="hk-chart-detail-val">- ${hkEscapeHtml(hkFormatEur(sel.salary))}</div>
                    <div class="hk-chart-detail-sub">Pagos + pendentes no mês</div>
                </div>
                <div class="hk-chart-detail-item">
                    <div class="hk-chart-detail-lbl">Ganho Líquido</div>
                    <div class="hk-chart-detail-val">${hkEscapeHtml(hkFormatEur(sel.net))}</div>
                    <div class="hk-chart-detail-sub">${hkEscapeHtml(marginText)} · ${hkEscapeHtml(netAlText)}</div>
                </div>
            </div>
        ` : `
            <div class="hk-chart-detail-head">
                <div>
                    <strong>📅 ${hkEscapeHtml(hkFormatMonthLabel(sel.month))}</strong>
                    ${isCur ? `<span class="hk-badge hk-badge-info" style="margin-left:6px;">Mês atual</span>` : ""}
                    ${sel.isFuture ? `<span class="hk-badge hk-badge-muted" style="margin-left:6px;">Futuro</span>` : ""}
                </div>
                <span style="font-size:12px; opacity:0.8;">${hkEscapeHtml(metaParts.join(" · "))}</span>
            </div>
            <div class="hk-chart-detail-grid">
                <div class="hk-chart-detail-item">
                    <div class="hk-chart-detail-lbl">Selecionados (s/ comissão)</div>
                    <div class="hk-chart-detail-val">${hkEscapeHtml(hkFormatEur(sel.gross))}</div>
                    <div class="hk-chart-detail-sub">${sel.touches} reserva(s) nos ALs escolhidos</div>
                </div>
                <div class="hk-chart-detail-item">
                    <div class="hk-chart-detail-lbl">Salários Limpezas (global)</div>
                    <div class="hk-chart-detail-val">- ${hkEscapeHtml(hkFormatEur(sel.salary))}</div>
                    <div class="hk-chart-detail-sub">Total de todos os ALs no mês</div>
                </div>
            </div>
        `;
    };

    const drawChartAndDetail = (autoCenter) => {
        const { chartRows, allSelected } = buildFilteredChartRows();
        hkRenderMonthlyBarChart(
            "hk-net-chart",
            chartRows,
            currentYm,
            hostkitSelectedChartMonth,
            autoCenter,
            monthKey => {
                hostkitSelectedChartMonth = monthKey;
                drawChartAndDetail(false);
            },
            r => r.gross,
            (r, isCur) => {
                const splitNote = r.unpaidGross > 0 ? ` · Pago ${hkFormatEur(r.paidGross)} / Falta ${hkFormatEur(r.unpaidGross)}` : "";
                return allSelected
                    ? `${r.month}${isCur ? " (Mês atual)" : ""}: ${hkFormatEur(r.gross)}${splitNote} (Salários ${hkFormatEur(r.salary)} · Ganho Líquido ${hkFormatEur(r.net)})`
                    : `${r.month}${isCur ? " (Mês atual)" : ""}: ${hkFormatEur(r.gross)}${splitNote} (${hostkitChartSelectedProps.size}/${allChartProps.length} ALs)`;
            },
            "Gráfico de barras do desempenho mensal",
            r => r.paidGross
        );
        renderSelectedMonthCard(chartRows, allSelected);
    };

    const renderAlFilterUI = () => {
        const toggleBtn = document.getElementById("hk-chart-filter-toggle");
        const drawer = document.getElementById("hk-chart-prop-drawer");
        if (toggleBtn) {
            toggleBtn.textContent = `🏡 Filtrar ALs (${hostkitChartSelectedProps.size}/${allChartProps.length}) ${hostkitChartPropsOpen ? "▴" : "▾"}`;
            toggleBtn.setAttribute("aria-expanded", hostkitChartPropsOpen ? "true" : "false");
        }
        if (!drawer) return;
        drawer.style.display = hostkitChartPropsOpen ? "block" : "none";
        if (!hostkitChartPropsOpen) return;

        drawer.innerHTML = "";
        const actions = document.createElement("div");
        actions.className = "hk-al-actions";

        const btnAll = hkEl("button", "hk-tab-btn", "Selecionar todos");
        btnAll.type = "button";
        btnAll.style.padding = "5px 10px";
        btnAll.style.fontSize = "12px";
        btnAll.addEventListener("click", () => {
            hostkitChartSelectedProps = new Set(allChartProps);
            renderAlFilterUI();
            drawChartAndDetail(false);
        });

        const btnNone = hkEl("button", "hk-tab-btn", "Desselecionar todos");
        btnNone.type = "button";
        btnNone.style.padding = "5px 10px";
        btnNone.style.fontSize = "12px";
        btnNone.addEventListener("click", () => {
            hostkitChartSelectedProps = new Set();
            renderAlFilterUI();
            drawChartAndDetail(false);
        });

        actions.appendChild(btnAll);
        actions.appendChild(btnNone);
        drawer.appendChild(actions);

        const chipsWrap = document.createElement("div");
        chipsWrap.className = "hk-al-chips";
        allChartProps.forEach(propName => {
            const isOn = hostkitChartSelectedProps.has(propName);
            const chip = hkEl("button", `hk-al-chip${isOn ? " selected" : ""}`, `${isOn ? "✓ " : ""}${propName}`);
            chip.type = "button";
            chip.setAttribute("aria-pressed", isOn ? "true" : "false");
            chip.addEventListener("click", () => {
                if (hostkitChartSelectedProps.has(propName)) {
                    hostkitChartSelectedProps.delete(propName);
                } else {
                    hostkitChartSelectedProps.add(propName);
                }
                renderAlFilterUI();
                drawChartAndDetail(false);
            });
            chipsWrap.appendChild(chip);
        });
        drawer.appendChild(chipsWrap);
    };

    const filterToggleEl = document.getElementById("hk-chart-filter-toggle");
    if (filterToggleEl) {
        filterToggleEl.addEventListener("click", () => {
            hostkitChartPropsOpen = !hostkitChartPropsOpen;
            renderAlFilterUI();
        });
    }
    renderAlFilterUI();
    drawChartAndDetail(true);

    const getMonthSortVal = (r, key) => {
        if (key === "month") return r.month;
        if (key === "als") return r.equivALs || 0;
        if (key === "occupancy") return r.occPct ?? -1;
        if (key === "nights") return r.nights || 0;
        if (key === "touches") return r.touches || 0;
        if (key === "gross") return r.gross || 0;
        if (key === "salary") return r.salary || 0;
        if (key === "net") return r.net || 0;
        if (key === "net_al") return r.avgNetAl ?? -999999;
        if (key === "avg_night") return r.avgNight || 0;
        if (key === "margin") return r.marginPct ?? -999999;
        return r.month;
    };

    const renderMonthTable = () => {
        const toggleBtn = document.getElementById("hk-toggle-all-months");
        if (toggleBtn) {
            toggleBtn.textContent = hostkitShowAllMonths
                ? `📅 Mostrar ±12 meses (${windowRows.length})`
                : `📜 Mostrar todos (${rows.length} meses)`;
        }

        hkSyncSortHeaderUI("#hk-net-thead-row", hostkitMonthSortKey, hostkitMonthSortDir);
        const visibleRows = (hostkitShowAllMonths ? rows : windowRows).slice();
        const factor = hostkitMonthSortDir === "asc" ? 1 : -1;
        visibleRows.sort((a, b) => {
            const va = getMonthSortVal(a, hostkitMonthSortKey);
            const vb = getMonthSortVal(b, hostkitMonthSortKey);
            if (typeof va === "string" || typeof vb === "string") {
                return String(va).localeCompare(String(vb)) * factor;
            }
            return (va - vb) * factor;
        });

        const tbody = document.getElementById("hk-net-tbody");
        tbody.textContent = "";
        visibleRows.forEach(r => {
            const tr = document.createElement("tr");
            const isCur = r.month === currentYm;
            if (isCur) tr.className = "hk-row-current";
            const tdM = document.createElement("td");
            tdM.appendChild(document.createTextNode(hkFormatMonthLabel(r.month)));
            if (isCur) {
                tdM.appendChild(document.createTextNode(" "));
                tdM.appendChild(hkEl("span", "hk-badge hk-badge-info", "Atual"));
            } else if (r.isFuture) {
                tdM.appendChild(document.createTextNode(" "));
                tdM.appendChild(hkEl("span", "hk-badge hk-badge-muted", "Futuro"));
            }
            tr.appendChild(tdM);
            const alsText = r.openedCount > 0 ? `${r.equivALs.toFixed(1).replace(".", ",")} (${r.openedCount})` : "-";
            tr.appendChild(hkTd(alsText, "num"));
            tr.appendChild(hkTd(r.occPct != null ? `${r.occPct.toFixed(1).replace(".", ",")}%` : "-", "num"));
            tr.appendChild(hkTd(r.nights ?? 0, "num"));
            tr.appendChild(hkTd(r.touches ?? 0, "num"));
            tr.appendChild(hkTd(hkFormatEur(r.gross), "num"));
            tr.appendChild(hkTd(hkFormatEur(r.salary), "num"));

            const tdNet = document.createElement("td");
            tdNet.className = "num";
            tdNet.appendChild(hkEl("span", `hk-badge ${r.net >= 0 ? "hk-badge-ok" : "hk-badge-warn"}`, hkFormatEur(r.net)));
            tr.appendChild(tdNet);

            tr.appendChild(hkTd(r.avgNetAl != null ? hkFormatEur(r.avgNetAl) : "-", "num"));
            tr.appendChild(hkTd(r.nights > 0 ? hkFormatEur(r.avgNight) : "-", "num"));
            tr.appendChild(hkTd(r.marginPct != null ? `${r.marginPct.toFixed(1).replace(".", ",")}%` : "-", "num"));
            tr.style.cursor = "pointer";
            tr.title = "Clica para destacar este mês no gráfico";
            tr.addEventListener("click", () => {
                hostkitSelectedChartMonth = r.month;
                drawChartAndDetail(true);
            });
            tbody.appendChild(tr);
        });
    };

    document.querySelectorAll("#hk-net-thead-row th[data-sort-key] .hk-sort-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const key = btn.closest("th").getAttribute("data-sort-key");
            if (hostkitMonthSortKey === key) {
                hostkitMonthSortDir = hostkitMonthSortDir === "desc" ? "asc" : "desc";
            } else {
                hostkitMonthSortKey = key;
                hostkitMonthSortDir = key === "month" ? "asc" : "desc";
            }
            renderMonthTable();
        });
    });

    const toggleMonthsBtn = document.getElementById("hk-toggle-all-months");
    if (toggleMonthsBtn) {
        toggleMonthsBtn.addEventListener("click", () => {
            hostkitShowAllMonths = !hostkitShowAllMonths;
            renderMonthTable();
        });
    }
    renderMonthTable();

    const tfoot = document.getElementById("hk-net-tfoot");
    if (rows.length > 0) {
        const realNights = realizedRows.reduce((s, r) => s + r.nights, 0);
        const trReal = document.createElement("tr");
        trReal.appendChild(hkTd(`Total Realizado (até ${currentYm})`));
        trReal.appendChild(hkTd("-", "num"));
        trReal.appendChild(hkTd("-", "num"));
        trReal.appendChild(hkTd(realNights, "num"));
        trReal.appendChild(hkTd("-", "num"));
        trReal.appendChild(hkTd(hkFormatEur(realGross), "num"));
        trReal.appendChild(hkTd(hkFormatEur(realSalary), "num"));
        trReal.appendChild(hkTd(hkFormatEur(realNet), "num"));
        trReal.appendChild(hkTd("-", "num"));
        trReal.appendChild(hkTd(realNights > 0 ? hkFormatEur(realGross / realNights) : "-", "num"));
        trReal.appendChild(hkTd(`${realMargin.toFixed(1).replace(".", ",")}%`, "num"));
        tfoot.appendChild(trReal);

        const allMargin = allGross > 0 ? (allNet / allGross) * 100 : 0;
        const trAll = document.createElement("tr");
        trAll.appendChild(hkTd("Total Geral (incl. futuro)"));
        trAll.appendChild(hkTd("-", "num"));
        trAll.appendChild(hkTd("-", "num"));
        trAll.appendChild(hkTd(totalNights, "num"));
        trAll.appendChild(hkTd(totalUniqueReservations, "num"));
        trAll.appendChild(hkTd(hkFormatEur(allGross), "num"));
        trAll.appendChild(hkTd(hkFormatEur(allSalary), "num"));
        trAll.appendChild(hkTd(hkFormatEur(allNet), "num"));
        trAll.appendChild(hkTd("-", "num"));
        trAll.appendChild(hkTd(hkFormatEur(avgPerNight), "num"));
        trAll.appendChild(hkTd(`${allMargin.toFixed(1).replace(".", ",")}%`, "num"));
        tfoot.appendChild(trAll);
    }

    const totBar = document.getElementById("hk-monthly-totals-bar");
    if (totBar) {
        totBar.innerHTML = `
            <span><strong>Total de reservas na janela:</strong> ${totalUniqueReservations} reservas · ${totalNights} noites</span>
            <span><strong>Valor total (ganho bruto s/ taxas, c/ 45% Vizinho 1–3):</strong> ${hkEscapeHtml(hkFormatEur(totalAdjNet))} <span style="opacity:0.75;">(100% Hostkit: ${hkEscapeHtml(hkFormatEur(totalRawNet))})</span></span>
        `;
    }

    const getSortValue = (p, key) => {
        if (key === "name") return String(p.displayName || "");
        if (key === "first_res") return String(p.firstReservationDate || "9999-99-99");
        if (key === "nights") return Number(p.nights || 0);
        if (key === "occupancy") return p.occToRef ?? -1;
        if (key === "monthly_avg") return p.rawAvgMonthActive ?? -1;
        if (key === "avg_night") return Number(p.rawAvgPerNight || 0);
        if (key === "total_net" || key === "share") return Number(p.rawNetAmount || 0);
        return 0;
    };

    const renderPropRows = () => {
        hkSyncSortHeaderUI("#hk-prop-thead-row", hostkitPropSortKey, hostkitPropSortDir);
        const pTbody = document.getElementById("hk-prop-tbody");
        pTbody.textContent = "";
        const propTotalNet = propStats.reduce((acc, p) => acc + Math.max(0, Number(p.rawNetAmount || 0)), 0);
        const factor = hostkitPropSortDir === "asc" ? 1 : -1;
        const sortedProps = propStats.slice().sort((a, b) => {
            const va = getSortValue(a, hostkitPropSortKey);
            const vb = getSortValue(b, hostkitPropSortKey);
            if (typeof va === "string" || typeof vb === "string") {
                return String(va).localeCompare(String(vb), "pt") * factor;
            }
            return (va - vb) * factor;
        });
        sortedProps.forEach(p => {
            const tr = document.createElement("tr");
            const tdName = document.createElement("td");
            tdName.appendChild(document.createTextNode(p.displayName));
            if (p.sharePct && p.sharePct < 100) {
                tdName.appendChild(document.createTextNode(" "));
                tdName.appendChild(hkEl("span", "hk-badge hk-badge-danger", "100%"));
            }
            tr.appendChild(tdName);
            tr.appendChild(hkTd(p.firstReservationDate || "-"));
            tr.appendChild(hkTd(p.nights ?? 0, "num"));
            tr.appendChild(hkTd(p.occToRef != null ? `${p.occToRef.toFixed(1).replace(".", ",")}%` : "-", "num"));
            tr.appendChild(hkTd(p.rawAvgMonthActive != null ? hkFormatEur(p.rawAvgMonthActive) : "-", "num"));
            tr.appendChild(hkTd(hkFormatEur(p.rawAvgPerNight), "num"));
            tr.appendChild(hkTd(hkFormatEur(p.rawNetAmount), "num"));

            const pct = propTotalNet > 0 ? Math.round((Math.max(0, Number(p.rawNetAmount || 0)) / propTotalNet) * 1000) / 10 : 0;
            const tdShare = document.createElement("td");
            const bar = hkEl("span", "hk-share-bar");
            const fill = hkEl("span", "hk-share-fill");
            fill.style.width = `${Math.min(100, pct)}%`;
            bar.appendChild(fill);
            tdShare.appendChild(bar);
            tdShare.appendChild(document.createTextNode(`${pct.toFixed(1)}%`));
            tr.appendChild(tdShare);
            pTbody.appendChild(tr);
        });
    };

    document.querySelectorAll("#hk-prop-thead-row th[data-sort-key] .hk-sort-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const key = btn.closest("th").getAttribute("data-sort-key");
            if (hostkitPropSortKey === key) {
                hostkitPropSortDir = hostkitPropSortDir === "desc" ? "asc" : "desc";
            } else {
                hostkitPropSortKey = key;
                hostkitPropSortDir = (key === "name" || key === "first_res") ? "asc" : "desc";
            }
            renderPropRows();
        });
    });
    renderPropRows();

    const crossToggleEl = document.getElementById("hk-cross-toggle");
    const crossBodyEl = document.getElementById("hk-cross-body");
    const crossArrowEl = document.getElementById("hk-cross-arrow");
    if (crossToggleEl && crossBodyEl) {
        crossToggleEl.addEventListener("click", () => {
            hostkitCrossOpen = !hostkitCrossOpen;
            crossBodyEl.style.display = hostkitCrossOpen ? "block" : "none";
            crossToggleEl.setAttribute("aria-expanded", hostkitCrossOpen ? "true" : "false");
            if (crossArrowEl) crossArrowEl.textContent = hostkitCrossOpen ? "▴ Ocultar" : "▾ Ver tabela";
        });
    }

    const cTbody = document.getElementById("hk-cross-tbody");
    if (crossExamples.length === 0) {
        const tr = document.createElement("tr");
        const td = document.createElement("td");
        td.colSpan = 7;
        td.textContent = "Nenhuma reserva a cruzar múltiplos meses na janela atual.";
        tr.appendChild(td);
        cTbody.appendChild(tr);
    } else {
        crossExamples.forEach(ex => {
            const share = hkPropertyRevenueShare(ex.property_name);
            const tr = document.createElement("tr");
            tr.appendChild(hkTd(ex.rcode || "-"));
            const tdProp = document.createElement("td");
            tdProp.appendChild(document.createTextNode(ex.property_name || "-"));
            if (share < 1) {
                tdProp.appendChild(document.createTextNode(" "));
                tdProp.appendChild(hkEl("span", "hk-badge hk-badge-info", "45%"));
            }
            tr.appendChild(tdProp);
            tr.appendChild(hkTd(ex.check_in || "-"));
            tr.appendChild(hkTd(ex.check_out || "-"));
            tr.appendChild(hkTd(ex.total_nights ?? 0, "num"));
            tr.appendChild(hkTd(hkFormatEur(hkRound2(Number(ex.net_amount || 0) * share)), "num"));
            const parts = ex.parts || {};
            const splitStr = Object.keys(parts).sort()
                .map(k => `${k}: ${parts[k].nights}n (${hkFormatEur(hkRound2(Number(parts[k].net || 0) * share))})`)
                .join(" · ");
            tr.appendChild(hkTd(splitStr));
            cTbody.appendChild(tr);
        });
    }
}

function showHostkitView() {
    let html = renderNavigation();
    html += `<h1>🧾 Auto-Faturação & Ganho Líquido</h1>`;

    if (!hostkitSnapshot && !hostkitLoadError) {
        html += `
            <div class="hk-meta-bar">
                <span>⏳ A carregar snapshot mais recente do Hostkit...</span>
                <button id="hk-refresh-btn" onclick="window.refreshHostkitSnapshot()" class="hk-tab-btn" style="padding: 6px 12px; font-size: 13px;">🔄 Tentar novamente</button>
            </div>
        `;
        result.innerHTML = html;
        fetchHostkitData(true);
        return;
    }

    if (!hostkitSnapshot && hostkitLoadError) {
        html += `
            <div class="hk-panel">
                <p style="margin-top: 0;"><strong>⚠️ Ainda não foi possível ler <code>hostkit-data.json</code></strong> (${hkEscapeHtml(hostkitLoadError)}).</p>
                <p style="font-size: 13px; opacity: 0.85;">O repositório privado <code>hostkit-channel-manager</code> envia o ficheiro atualizado automaticamente para este site. Se acabaste de configurar, aguarda 1–2 minutos e clica abaixo:</p>
                <button id="hk-refresh-btn" onclick="window.refreshHostkitSnapshot()" class="hk-tab-btn">🔄 Tentar novamente</button>
            </div>
        `;
        result.innerHTML = html;
        return;
    }

    const d = hostkitSnapshot;
    const isNet = hostkitSubTab === "net_profit" || hostkitSubTab === "stats";
    const isInv = !isNet;
    html += `
        <div class="hk-wrap">
            <div class="hk-meta-bar">
                <span>🕒 Atualizado em: <strong>${hkEscapeHtml(d.generated_at_lisbon || "-")}</strong></span>
                <button id="hk-refresh-btn" onclick="window.refreshHostkitSnapshot()" class="hk-tab-btn" style="padding: 6px 12px; font-size: 13px;">🔄 Atualizar</button>
            </div>
            <div class="hk-tablist" role="tablist" aria-label="Secções Hostkit">
                <button id="hk-btn-invoicing" role="tab" aria-selected="${isInv ? "true" : "false"}" onclick="window.switchHostkitSubTab('invoicing')" class="hk-tab-btn">🧾 Auto-Faturação & Reservas</button>
                <button id="hk-btn-net" role="tab" aria-selected="${isNet ? "true" : "false"}" onclick="window.switchHostkitSubTab('net_profit')" class="hk-tab-btn">💶 Ganho Líquido</button>
            </div>
            <div id="hk-tab-content" role="tabpanel" aria-labelledby="${isNet ? "hk-btn-net" : "hk-btn-invoicing"}"></div>
        </div>
    `;
    result.innerHTML = html;

    const tabBtns = Array.from(document.querySelectorAll(".hk-tablist [role='tab']"));
    tabBtns.forEach((btn, idx) => {
        btn.addEventListener("keydown", e => {
            if (e.key === "ArrowRight") {
                const next = tabBtns[(idx + 1) % tabBtns.length];
                next.click();
                next.focus();
            } else if (e.key === "ArrowLeft") {
                const prev = tabBtns[(idx - 1 + tabBtns.length) % tabBtns.length];
                prev.click();
                prev.focus();
            }
        });
    });

    if (isNet) renderHostkitNetSalaryTab(d);
    else renderHostkitInvoicingTab(d);
}

loadCalendars();



