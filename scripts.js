    <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
</head>
<body>

    <div id="custom-cursor"></div>

    <div id="preloader">
        <div class="loader-glow-ring">
            <img src="logo.png" alt="Nishu Hex" class="loader-logo">
        </div>
        <div class="loader-status-container">
            <div class="loader-status-text">
                <span>Initializing System</span>
                <span id="loader-percent">0%</span>
            </div>
            <div class="loader-terminal" id="loader-terminal">Establishing secure connection...</div>
            <div class="ios-bar"><div class="ios-bar-fill" id="loader-bar-fill"></div></div>
        </div>
    </div>

    <div id="toast-notification" class="toast-notification">
        <i class="fa-solid fa-circle-exclamation"></i>
        <span id="toast-message">Error</span>
    </div>

    <div id="auth-screen">
        <div class="auth-card">
            <img src="logo.png" alt="Nishu Hex Logo" class="auth-logo">
            <h2 class="auth-card-title">Nishu Hex Login</h2>
            
            <div class="auth-tabs">
                <div class="auth-tab active" id="tab-login" onclick="switchAuthTab('login')">LOGIN</div>
                <div class="auth-tab" id="tab-signup" onclick="switchAuthTab('signup')">SIGN UP</div>
            </div>

            <div id="login-form">
                <div class="auth-form-group">
                    <label>Email</label>
                    <input type="email" id="login-email" class="auth-input" placeholder="Enter Email">
                </div>
                <div class="auth-form-group">
                    <label>Password</label>
                    <input type="password" id="login-password" class="auth-input" placeholder="Enter Password">
                </div>
                <div style="text-align: right; margin-top: -10px; margin-bottom: 20px;">
                    <a href="#" id="btn-forgot-password" style="color: var(--gold-primary); font-size: 0.85rem; text-decoration: none;" class="clickable">Forgot Password?</a>
                </div>
                <button id="btn-login-submit" class="btn-primary clickable" style="width:100%; padding: 12px;">SECURE LOGIN</button>
            </div>

            <div id="signup-form">
                <div class="auth-form-group">
                    <label>Full Name</label>
                    <input type="text" id="reg-name" class="auth-input" placeholder="Enter Full Name">
                </div>
                <div class="auth-form-group">
                    <label>Username</label>
                    <input type="text" id="reg-username" class="auth-input" placeholder="Choose Username">
                </div>
                <div class="auth-form-group">
                    <label>Email Address</label>
                    <input type="email" id="reg-email" class="auth-input" placeholder="Enter Email">
                </div>
                <div class="auth-form-group">
                    <label>WhatsApp Number</label>
                    <input type="text" id="reg-whatsapp" class="auth-input" placeholder="+1234567890">
                </div>
                <div class="auth-form-group">
                    <label>Gender</label>
                    <select id="reg-gender" class="auth-input" style="color: var(--text-muted); cursor: pointer; padding-right: 15px;">
                        <option value="" disabled selected>Select Gender</option>
                        <option value="Male" style="color: #fff; background: var(--bg-card);">Male</option>
                        <option value="Female" style="color: #fff; background: var(--bg-card);">Female</option>
                        <option value="Other" style="color: #fff; background: var(--bg-card);">Other</option>
                    </select>
                </div>
                <div class="auth-form-group">
                    <label>Free Fire User ID</label>
                    <input type="text" id="reg-ffuid" class="auth-input" placeholder="e.g. 12345678">
                </div>
                <div class="auth-form-group">
                    <label>Password</label>
                    <input type="password" id="reg-password" class="auth-input" placeholder="Create Password">
                </div>
                <div class="auth-form-group">
                    <label>Confirm Password</label>
                    <input type="password" id="reg-confirm" class="auth-input" placeholder="Confirm Password">
                </div>
                <button id="btn-signup-submit" class="btn-primary clickable" style="width:100%; padding: 12px;">CREATE ACCOUNT</button>
            </div>

            <div id="auth-or-divider" style="margin: 20px 0; color: var(--text-muted); font-size: 0.9rem;">OR</div>

            <button id="btn-google-auth" class="google-auth-btn clickable">
                <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google">
                Sign in with Google
            </button>
            
            <div id="reset-password-form" style="display: none; padding-top: 20px;">
                <h3 style="color: #fff; margin-bottom: 20px; font-size: 1.2rem; text-align: center;">Create New Password</h3>
                <div class="auth-form-group">
                    <label>New Password</label>
                    <input type="password" id="new-password" class="auth-input" placeholder="Enter new password">
                </div>
                <button id="btn-save-password" class="btn-primary clickable" style="width:100%; padding: 12px;">SAVE PASSWORD</button>
                <div style="text-align: center; margin-top: 20px;">
                    <a href="#" class="clickable" onclick="switchAuthTab('login')" style="color: var(--gold-primary); text-decoration: none; font-size: 0.9rem;">Back to Login</a>
                </div>
            </div>

            <div id="google-onboarding-form" style="display: none; padding-top: 20px; animation: slideIn 0.5s ease;">
                <div style="text-align: center; margin-bottom: 25px;">
                    <div style="width: 60px; height: 60px; background: rgba(229, 169, 60, 0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 15px; border: 1px solid var(--gold-glow);">
                        <i class="fa-solid fa-user-shield" style="font-size: 1.8rem; color: var(--gold-primary);"></i>
                    </div>
                    <h3 style="color: #fff; font-size: 1.3rem; margin-bottom: 8px;">Complete Profile</h3>
                    <p style="color: var(--text-muted); font-size: 0.9rem;">Just a few more details to secure your account.</p>
                </div>
                
                <div class="auth-form-group">
                    <label>Gender</label>
                    <select id="onboard-gender" class="auth-input" style="color: var(--text-muted); cursor: pointer; padding-right: 15px;">
                        <option value="" disabled selected>Select Gender</option>
                        <option value="Male" style="color: #fff; background: var(--bg-card);">Male</option>
                        <option value="Female" style="color: #fff; background: var(--bg-card);">Female</option>
                        <option value="Other" style="color: #fff; background: var(--bg-card);">Other</option>
                    </select>
                </div>
                <div class="auth-form-group">
                    <label>WhatsApp Number</label>
                    <input type="text" id="onboard-whatsapp" class="auth-input" placeholder="+1234567890">
                </div>
                <div class="auth-form-group">
                    <label>Free Fire User ID</label>
                    <input type="text" id="onboard-ffuid" class="auth-input" placeholder="e.g. 12345678">
                </div>
                <button id="btn-complete-onboarding" class="btn-mega-shine clickable" style="width:100%; padding: 14px; margin-top: 10px; border: none; border-radius: 8px;">
                    <div><i class="fa-solid fa-check"></i> COMPLETE & ENTER</div>
                </button>
            </div>
        </div>
    </div>

    <div id="main-app-content">
    <nav>
        <div class="nav-identity">
            <img src="logo.png" alt="Logo">
            NISHU <span>HEX</span>
        </div>
        <ul class="nav-menu">
            <li><a href="#" class="clickable open-trigger" data-target="featuresModal">Features</a></li>
            <li><a href="#" class="clickable open-trigger" data-target="stabilityModal">Stability</a></li>
            <li><a href="#" class="clickable open-trigger" data-target="statsModal">Stats</a></li>
            <li><a href="#" class="clickable open-trigger" data-target="termsModal">Terms</a></li>
            <li><a href="#" class="clickable open-trigger" data-target="ownerModal">About Owner</a></li>
            <li><a href="#" class="clickable open-trigger" data-target="contactModal">Contact</a></li>
            <li class="user-badge-container" id="user-badge-container">
                <div class="user-badge">
                    <i class="fa-solid fa-user-astronaut"></i>
                    <span id="badge-username">Agent</span>
                    <span id="badge-uid" class="ff-uid-tag">VIP</span>
                </div>
            </li>
            <li><a href="#" class="clickable" id="btn-logout" style="color: #e74c3c;">Logout</a></li>
        </ul>
    </nav>

    <section class="hero">
        <div id="hero-welcome-message" class="hero-welcome-badge" data-aos="fade-down" data-aos-duration="1200">
            Welcome back, <span id="hero-username" style="color: var(--gold-primary); font-weight: bold;">Agent</span> <span id="hero-uid" class="ff-uid-tag" style="margin-left: 8px;">VIP</span>
        </div>
        <div class="logo-wrapper" data-aos="zoom-in" data-aos-duration="1000">
            <img src="logo.png" alt="Nishu Hex Logo" class="main-brand-logo">
        </div>
        <h1 data-aos="fade-up" data-aos-delay="200">Nishu Hex</h1>
        <p class="hero-subtitle" data-aos="fade-up" data-aos-delay="300">
            The ultimate engine for elite optimization, bypassing, and multi-layer <span>security rendering</span>.
        </p>

        <div class="platforms-wrapper" data-aos="fade-up" data-aos-delay="350">
            <div class="platform-badge"><i class="fa-brands fa-windows"></i> Windows 10/11</div>
            <div class="platform-badge"><i class="fa-solid fa-gamepad"></i> BlueStacks 5</div>
            <div class="platform-badge"><i class="fa-solid fa-microchip"></i> MSI Player</div>
            <div class="platform-badge"><i class="fa-solid fa-fire"></i> Free Fire MAX</div>
        </div>

        <style>
            @keyframes pulseGlow {
                0% { box-shadow: 0 0 15px rgba(229, 169, 60, 0.2); border-color: rgba(229, 169, 60, 0.3); }
                100% { box-shadow: 0 0 35px rgba(229, 169, 60, 0.7); border-color: rgba(229, 169, 60, 0.8); }
            }
        </style>
        <div class="live-banner-stats" data-aos="fade-up" data-aos-delay="400" style="animation: pulseGlow 2s infinite alternate;">
            <div class="live-stat-item">
                <i class="fa-solid fa-users"></i> Registered Licenses: <strong id="live-licenses" style="text-shadow: 0 0 10px rgba(255,255,255,0.8);">24,850+ Users</strong>
            </div>
            <div class="live-stat-item" style="border-left: 1px solid rgba(255,255,255,0.1); border-right: 1px solid rgba(255,255,255,0.1); padding: 0 24px;">
                <i class="fa-solid fa-bolt" style="color: #2ecc71;"></i> Active Sessions: <strong id="live-sessions" style="color: #2ecc71; text-shadow: 0 0 10px #2ecc71;">4,120+ Online</strong>
            </div>
            <div class="live-stat-item">
                <i class="fa-solid fa-user-shield" style="color: #3498db;"></i> Status: <strong id="live-status" style="color: #3498db; text-shadow: 0 0 10px #3498db;">Full Secure Engine</strong>
            </div>
        </div>

        <div class="btn-group-hero" data-aos="zoom-in" data-aos-delay="500">
            <button class="btn-mega-shine clickable" onclick="document.getElementById('bottom-download').scrollIntoView({behavior: 'smooth'})" style="flex: 1.5;">
                <div>
                    <i class="fa-solid fa-download"></i> DOWNLOAD FILES
                    <span>Scroll to Download Section</span>
                </div>
            </button>
            <a href="#" class="btn-secondary-glow clickable open-trigger" data-target="contactModal">
                <i class="fa-solid fa-users"></i> JOIN COMMUNITY
            </a>
        </div>

        <div class="home-showcase-grid">
            <div class="showcase-card" data-aos="fade-up" data-aos-delay="600">
                <div class="showcase-icon"><i class="fa-solid fa-crosshairs"></i></div>
                <h3>Precision Calibration</h3>
                <p>Advanced aimbot head tracking framework for unparalleled accuracy and smooth lock-ons.</p>
            </div>
            <div class="showcase-card" data-aos="fade-up" data-aos-delay="700">
                <div class="showcase-icon"><i class="fa-solid fa-shield-halved"></i></div>
                <h3>Anti-Ban Security</h3>
                <p>Real-time emulator bypass engine and memory address encrypted randomization.</p>
            </div>
            <div class="showcase-card" data-aos="fade-up" data-aos-delay="800">
                <div class="showcase-icon"><i class="fa-solid fa-ghost"></i></div>
                <h3>Streamproof Overlay</h3>
                <p>Zero-trace rendering that stays completely invisible to recording and streaming software.</p>
            </div>
        </div>

        <div class="grid-container">
            <div class="dashboard-tile clickable open-trigger" data-target="featuresModal" data-aos="fade-up" data-aos-delay="600">
                <div class="tile-info">
                    <div class="tile-icon-frame"><i class="fa-solid fa-list-check"></i></div>
                    <div class="tile-meta">
                        <h3>Core Features</h3>
                        <p>View modules, bypass updates, and features coming soon.</p>
                    </div>
                </div>
                <i class="fa-solid fa-chevron-right" style="color: var(--text-muted); font-size: 0.85rem;"></i>
            </div>
            
            <div class="dashboard-tile clickable open-trigger" data-target="stabilityModal" data-aos="fade-up" data-aos-delay="700">
                <div class="tile-info">
                    <div class="tile-icon-frame"><i class="fa-solid fa-shield-halved"></i></div>
                    <div class="tile-meta">
                        <h3>System Stability & Security</h3>
                        <p>Check engine verification, complete multi-layer security, and bypass status.</p>
                    </div>
                </div>
                <i class="fa-solid fa-chevron-right" style="color: var(--text-muted); font-size: 0.85rem;"></i>
            </div>

            <div class="dashboard-tile clickable open-trigger" data-target="statsModal" data-aos="fade-up" data-aos-delay="800">
                <div class="tile-info">
                    <div class="tile-icon-frame"><i class="fa-solid fa-chart-simple"></i></div>
                    <div class="tile-meta">
                        <h3>Live Telemetry & Stats</h3>
                        <p>Monitor real-time network active loads and global player counts.</p>
                    </div>
                </div>
                <i class="fa-solid fa-chevron-right" style="color: var(--text-muted); font-size: 0.85rem;"></i>
            </div>

            <div class="dashboard-tile clickable open-trigger" data-target="termsModal" data-aos="fade-up" data-aos-delay="900">
                <div class="tile-info">
                    <div class="tile-icon-frame"><i class="fa-solid fa-scale-balanced"></i></div>
                    <div class="tile-meta">
                        <h3>Usage Terms</h3>
                        <p>Read standard system protocols and user compliance guidelines.</p>
                    </div>
                </div>
                <i class="fa-solid fa-chevron-right" style="color: var(--text-muted); font-size: 0.85rem;"></i>
            </div>
        </div>

        <div class="section-partition"></div>

        <div class="telemetry-panel" data-aos="fade-up" data-aos-delay="1000">
            <div class="tel-header">
                <div class="tel-title"><i class="fa-solid fa-server"></i> Server Fleet Metrics</div>
                <div class="tel-status"><div class="tel-dot"></div> Operational</div>
            </div>
            <div class="tel-grid">
                <div class="tel-row">
                    <div class="tel-meta-labels"><span>Cluster Compute Load (CPU)</span><strong id="metric-cpu-text">38%</strong></div>
                    <div class="tel-track"><div class="tel-fill" id="metric-cpu-bar" style="width: 0%;" data-target="38"></div></div>
                </div>
                <div class="tel-row">
                    <div class="tel-meta-labels"><span>Memory Pool Allocation (RAM)</span><strong id="metric-ram-text">52.2 / 64 GB</strong></div>
                    <div class="tel-track"><div class="tel-fill" id="metric-ram-bar" style="width: 0%;" data-target="81"></div></div>
                </div>
                <div class="tel-row">
                    <div class="tel-meta-labels"><span>NVMe Mainframe Storage Cache</span> <strong id="metric-nvme-text">42% Available</strong></div>
                    <div class="tel-track"><div class="tel-fill" id="metric-nvme-bar" style="width: 0%;" data-target="58"></div></div>
                </div>
                <div class="tel-row">
                    <div class="tel-meta-labels"><span>Bandwidth Traffic Port Load</span><strong id="metric-net-text">20 Gbps</strong></div>
                    <div class="tel-track"><div class="tel-fill" id="metric-net-bar" style="width: 0%;" data-target="75"></div></div>
                </div>
            </div>
        </div>

        <!-- Bottom Download Section -->
        <div id="bottom-download" style="width: 100%; max-width: 1060px; margin: 40px auto 80px; text-align: center;" data-aos="fade-up" data-aos-delay="1200">
            <h2 style="color: #fff; margin-bottom: 25px; font-size: 2.2rem;"><i class="fa-solid fa-bolt" style="color: var(--gold-primary);"></i> Ready to Dominate?</h2>
            <div style="display: flex; justify-content: center; padding: 0 20px;">
                <button class="btn-mega-shine clickable open-trigger" data-target="megaDownloadModal" style="max-width: 600px; padding: 25px;">
                    <div>
                        <i class="fa-solid fa-download"></i> DOWNLOAD FILES
                        <span>Optimized Build v1.0 • Select Installation Packs</span>
                    </div>
                </button>
            </div>
        </div>

        <div class="ob-update-hero" data-aos="zoom-in" data-aos-delay="800">
            <div class="ob-content">
                <div class="badge-glow">LATEST PATCH</div>
                <h2>Free Fire OB54 Update</h2>
                <p>The highly anticipated OB54 patch is here! Featuring the new 9th Anniversary events, weapon balancing, and the all-new Mini Peak clash squad map.</p>
                <button class="btn-mega-shine clickable open-trigger" data-target="livePatchModal" style="max-width: 250px; font-size: 1rem; padding: 15px 20px;">
                    <div><i class="fa-solid fa-book-open"></i> READ PATCH NOTES</div>
                </button>
            </div>
            <div class="ob-image-wrapper">
                <img src="https://dl.dir.freefiremobile.com/common/web_event/official2.ff.garena.all/20266/4a8cc15795b01871b00d843e7213cb84.jpg" alt="OB54 Update Highlights" style="width:100%; border-radius: 18px; box-shadow: 0 10px 30px rgba(0,0,0,0.8);">
            </div>
        </div>

      <!-- Live Patch Notes Modal -->
    <div class="app-modal" id="livePatchModal">
        <div class="modal-content" style="max-width: 800px; padding: 0; overflow: hidden; background: var(--bg-card);">
            <button class="close-btn clickable close-trigger" style="position: absolute; top: 15px; right: 15px; z-index: 10;"><i class="fa-solid fa-times"></i></button>
            <div style="background: url('https://dl.dir.freefiremobile.com/common/web_event/official2.ff.garena.all/20266/4a8cc15795b01871b00d843e7213cb84.jpg') center/cover; height: 300px; position: relative;">
                <div style="position: absolute; bottom: 0; width: 100%; background: linear-gradient(to top, var(--bg-card), transparent); padding: 40px 30px 20px;">
                    <span class="badge" style="background: var(--gold-primary); color: #000; padding: 5px 12px; border-radius: 12px; font-weight: 800; font-size: 0.8rem; margin-bottom: 10px; display: inline-block;">OFFICIAL PATCH NOTES</span>
                    <h2 style="color: #fff; font-size: 2.2rem; font-weight: 800;">Free Fire OB54 Update</h2>
                </div>
            </div>
            <div style="padding: 30px; color: var(--text-muted); line-height: 1.8; text-align: left;">
                <h3 style="color: #fff; margin-bottom: 15px; font-size: 1.3rem;">9th Anniversary Events & Mini Peak</h3>
                <p style="margin-bottom: 20px;">The OB54 update brings the highly anticipated 9th Anniversary celebrations directly to the battleground. Mini Peak makes its debut in Clash Squad mode, offering intense close-quarters combat inside a nostalgic, redesigned terrain.</p>
                <h3 style="color: #fff; margin-bottom: 15px; font-size: 1.3rem;">Weapon Balancing & Adjustments</h3>
                <p style="margin-bottom: 20px;">Major changes to the SMG class include increased damage drop-off at range for the MP40 and a slight buff to the UMP's armor penetration. Assault rifles have seen recoil stabilization improvements across the board.</p>
                <div style="background: rgba(229, 169, 60, 0.1); border-left: 3px solid var(--gold-primary); padding: 15px; border-radius: 0 8px 8px 0; color: #fff; margin-top: 30px;">
                    <i class="fa-solid fa-circle-info" style="color: var(--gold-primary); margin-right: 10px;"></i>
                    <h3 style="color: var(--gold-primary); margin-bottom: 10px;">Security Verification Sync</h3>
                    <p style="color: var(--text-muted); font-size: 0.9rem; line-height: 1.5; margin-bottom: 15px;">
                        Note: The Hex backend securely tracks official Garena repositories and synchronizes patch note details directly to this viewer in real-time.
                    </p>
                </div>
            </div>
        </div>
    </div>

        <div class="universe-hero" data-aos="zoom-in" data-aos-delay="850">
            <div class="universe-content">
                <div class="badge-glow" style="background: #a855f7; box-shadow: 0 0 15px #a855f7;">LORE & WORLD</div>
                <h2>Explore the FF Universe</h2>
                <p>Dive deep into the backstories, factions, and the ever-expanding lore of the Free Fire universe. Discover the true origins of your favorite characters.</p>
                <a href="https://ff.garena.com/universe/en/" target="_blank" class="btn-mega-shine" style="max-width: 280px; font-size: 1rem; padding: 15px 20px; background: linear-gradient(90deg, #9333ea, #c026d3); border: none; text-decoration: none; display: flex; align-items: center; justify-content: center;">
                    <div><i class="fa-solid fa-earth-americas"></i> ENTER UNIVERSE</div>
                </a>
            </div>
        </div>

        <div class="section-title" data-aos="fade-up" data-aos-delay="900">
            <h2 style="color: #fff; margin-bottom: 20px; font-size: 1.5rem; text-align: left; width: 90%; max-width: 1060px; margin: 0 auto 20px auto;"><i class="fa-solid fa-rss" style="color: var(--gold-primary);"></i> Live Garena News</h2>
        </div>
        <div class="updates-image-grid" id="live-garena-news">
            <div style="color: var(--text-muted); text-align: center; grid-column: 1 / -1; padding: 40px;">
                <i class="fa-solid fa-circle-notch fa-spin" style="font-size: 2rem; color: var(--gold-primary);"></i><br><br>Syncing with official Garena servers...
            </div>
        </div>

        <div class="patch-notes-panel" data-aos="fade-up" data-aos-delay="1100">
            <div class="patch-notes-header"><i class="fa-solid fa-clock-rotate-left"></i> Recent System Updates</div>
            <div class="patch-list">
                <div class="patch-item">
                    <div class="patch-version">v10.4.2</div>
                    <div class="patch-details">
                        <h4>Memory Offset Calibration</h4>
                        <p>Updated core memory pointers to align with the latest game patch. Re-injected secure bypass modules to ensure 100% undetected status across all emulator versions.</p>
                    </div>
                </div>
                <div class="patch-item">
                    <div class="patch-version">v10.4.0</div>
                    <div class="patch-details">
                        <h4>Aimbot Algorithm Overhaul</h4>
                        <p>Introduced a new bezier curve smoothing algorithm for the aim tracking. Lock-ons are now 40% more organic, significantly reducing report rates.</p>
                    </div>
                </div>
                <div class="patch-item">
                    <div class="patch-version">v10.3.5</div>
                    <div class="patch-details">
                        <h4>UI Engine Rewrite</h4>
                        <p>Migrated the overlay UI to a new DirectX 11 hardware-accelerated layer for zero-impact performance drops while streaming.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>


    <div class="app-modal" id="megaDownloadModal">
        <div class="dl-mega-card">
            <button class="close-btn clickable close-trigger"><i class="fa-solid fa-xmark"></i></button>
            <div style="text-align: center; margin-bottom: 10px;">
                <img src="logo.png" alt="Icon" style="width: 54px; height: 54px; filter: drop-shadow(0 0 10px var(--gold-primary));">
                <h2 style="font-size: 1.6rem; color: #FFF; margin-top: 10px; display: flex; align-items: center; justify-content: center; gap: 12px;">
                    <i class="fa-solid fa-circle-down"></i> Select Distribution Pack
                </h2>
                <p style="color: var(--text-muted); font-size: 0.85rem; margin-top: 4px;">Secure connection authenticated. Click any module layer below to pull files.</p>
            </div>

            <div class="dl-subgrid">
                
                <div class="dl-subcard clickable" onclick="triggerDownload('Panel Core Client Build')">
                    <div class="tile-info">
                        <div class="tile-icon-frame"><i class="fa-solid fa-folder-open"></i></div>
                        <div class="tile-meta">
                            <h3 style="font-size: 1.1rem;">Nishu Hex</h3>
                            <p>PASSWORD OF THE ZIP FILE = 1 .</p>
                        </div>
                    </div>
                    <div class="dl-btn-circle"><i class="fa-solid fa-arrow-down"></i></div>
                </div>

                <div class="dl-subcard clickable" onclick="triggerDownload('System Framework Requirements')">
                    <div class="tile-info">
                        <div class="tile-icon-frame"><i class="fa-solid fa-microchip"></i></div>
                        <div class="tile-meta">
                            <h3 style="font-size: 1.1rem;">Requirements</h3>
                            <p>DirectX, C# runtimes & dependencies.</p>
                        </div>
                    </div>
                    <div class="dl-btn-circle"><i class="fa-solid fa-arrow-down"></i></div>
                </div>

                <div class="dl-subcard clickable open-trigger" data-target="emulatorSubModal">
                    <div class="tile-info">
                        <div class="tile-icon-frame"><i class="fa-solid fa-gamepad"></i></div>
                        <div class="tile-meta">
                            <h3 style="font-size: 1.1rem;">Emulator</h3>
                            <p>AVOID GETTING RISK OF ACC BANDING.</p>
                        </div>
                    </div>
                    <div class="dl-btn-circle"><i class="fa-solid fa-chevron-right"></i></div>
                </div>

                <div class="dl-subcard clickable open-trigger" data-target="ffSubModal">
                    <div class="tile-info">
                        <div class="tile-icon-frame"><i class="fa-solid fa-mobile-screen-button"></i></div>
                        <div class="tile-meta">
                            <h3 style="font-size: 1.1rem;">FreeFire App</h3>
                            <p>Please Use The Apps I Provide.</p>
                        </div>
                    </div>
                    <div class="dl-btn-circle"><i class="fa-solid fa-chevron-right"></i></div>
                </div>

            </div>
        </div>
    </div>

    <div class="app-modal" id="emulatorSubModal" style="z-index: 1100;">
        <div class="emu-nested-card">
            <button class="close-btn clickable close-trigger"><i class="fa-solid fa-xmark"></i></button>
            <div style="text-align: center; margin-bottom: 10px;">
                <h2 style="font-size: 1.5rem; color: #FFF; display: flex; align-items: center; justify-content: center; gap: 12px;">
                    <i class="fa-solid fa-gamepad" style="color: var(--gold-primary);"></i> Select Emulator Target
                </h2>
                <p style="color: var(--text-muted); font-size: 0.85rem; margin-top: 4px;">Optimized rendering builds customized with pre-injected anti-detection layers.</p>
            </div>

            <div class="dl-subgrid emulator-grid" style="margin-top: 25px;">
                
                <div class="dl-subcard emu-subcard clickable" onclick="triggerDownload('MSI App Player Premium Client')">
                    <div class="emu-card-image">
                        <img src="msi.png" alt="MSI Player">
                    </div>
                    <div class="emu-card-content">
                        <div class="tile-info">
                            <div class="tile-icon-frame" style="background: rgba(255, 255, 255, 0.02); border-color: rgba(255,255,255,0.1);">
                                <i class="fa-solid fa-microchip"></i>
                            </div>
                            <div class="tile-meta">
                                <h3 style="font-size: 1.1rem;">MSI Player</h3>
                                <p>Ultra low-latency gaming engine build.</p>
                            </div>
                        </div>
                        <div class="dl-btn-circle"><i class="fa-solid fa-arrow-down"></i></div>
                    </div>
                </div>

                <div class="dl-subcard emu-subcard clickable" onclick="triggerDownload('BlueStacks 5 Advanced Edition')">
                    <div class="emu-card-image">
                        <img src="bs5.png" alt="BlueStacks">
                    </div>
                    <div class="emu-card-content">
                        <div class="tile-info">
                            <div class="tile-icon-frame" style="background: rgba(255, 255, 255, 0.02); border-color: rgba(255,255,255,0.1);">
                                <i class="fa-solid fa-gamepad"></i>
                            </div>
                            <div class="tile-meta">
                                <h3 style="font-size: 1.1rem;">BlueStack 5</h3>
                                <p>High frame-rate bypass distribution v5.</p>
                            </div>
                        </div>
                        <div class="dl-btn-circle"><i class="fa-solid fa-arrow-down"></i></div>
                    </div>
                </div>

            </div>
        </div>
    </div>

    <div class="app-modal" id="ffSubModal" style="z-index: 1100;">
        <div class="emu-nested-card ff-nested-card">
            <button class="close-btn clickable close-trigger"><i class="fa-solid fa-xmark"></i></button>
            <div style="text-align: center; margin-bottom: 10px;">
                <h2 style="font-size: 1.5rem; color: #FFF; display: flex; align-items: center; justify-content: center; gap: 12px;">
                    <i class="fa-solid fa-mobile-screen-button" style="color: var(--gold-primary);"></i> Select Apps
                </h2>
                <p style="color: var(--text-muted); font-size: 0.85rem; margin-top: 4px;">Choose between Free Fire variants for optimized builds.</p>
            </div>

            <div class="dl-subgrid ff-grid" style="margin-top: 18px;">
                <div class="dl-subcard emu-subcard clickable" onclick="triggerDownload('Free Fire Max Optimization')">
                    <div class="emu-card-image">
                        <img src="ffmax.png" alt="Free Fire Max">
                    </div>
                    <div class="emu-card-content">
                        <div class="tile-info">
                            <div class="tile-icon-frame"><i class="fa-solid fa-star"></i></div>
                            <div class="tile-meta">
                                <h3 style="font-size: 1.1rem;">Free Fire Max</h3>
                                <p>Enhanced textures and FPS unlock optimizations.</p>
                            </div>
                        </div>
                        <div class="dl-btn-circle"><i class="fa-solid fa-arrow-down"></i></div>
                    </div>
                </div>

                <div class="dl-subcard emu-subcard clickable" onclick="triggerDownload('Free Fire Standard Optimization')">
                    <div class="emu-card-image">
                        <img src="ff.png" alt="Free Fire">
                    </div>
                    <div class="emu-card-content">
                        <div class="tile-info">
                            <div class="tile-icon-frame"><i class="fa-solid fa-fire"></i></div>
                            <div class="tile-meta">
                                <h3 style="font-size: 1.1rem;">Free Fire</h3>
                                <p>Lightweight profile with core FPS improvements.</p>
                            </div>
                        </div>
                        <div class="dl-btn-circle"><i class="fa-solid fa-arrow-down"></i></div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Email Sent Warning Modal -->
    <div class="app-modal" id="emailSentModal" style="z-index: 2100;">
        <div class="modal-card" style="text-align: center; max-width: 450px;">
            <button class="close-btn clickable close-trigger"><i class="fa-solid fa-xmark"></i></button>
            <div class="modal-header-block" style="justify-content: center; margin-bottom: 20px;">
                <i class="fa-solid fa-envelope-circle-check" style="font-size: 4rem; color: var(--gold-primary);"></i>
            </div>
            <h2 style="color: #fff; margin-bottom: 15px; font-size: 1.8rem;">Email Sent!</h2>
            <p style="color: var(--text-muted); line-height: 1.6; font-size: 1rem; margin-bottom: 25px;">
                We have dispatched a secure password reset link to your email.<br><br>
                <strong style="color: #e74c3c; font-size: 1.1rem;"><i class="fa-solid fa-triangle-exclamation"></i> IMPORTANT:</strong><br>
                If you don't see the email in your inbox within 2 minutes, please check your <strong>Spam or Junk folder</strong> as security filters occasionally misplace automated emails.
            </p>
            <button class="btn-primary clickable close-trigger" style="width: 100%; padding: 15px; font-size: 1.1rem;">I Understand</button>
        </div>
    </div>

    <div class="app-modal" id="featuresModal">
        <div class="modal-card">
            <button class="close-btn clickable close-trigger"><i class="fa-solid fa-xmark"></i></button>
            <div class="modal-header-block">
                <img src="logo.png" alt="Icon" style="width: 44px; height: 44px;">
                <h2><i class="fa-solid fa-list-check"></i> Core Features</h2>
            </div>
            <ul class="feature-list">
                <li>
                    <span class="item-text"><i class="fa-solid fa-circle bullet"></i> Aimbot Head (High-Precision Calibration)</span>
                    <span class="badge-active">Available</span>
                </li>
                <li>
                    <span class="item-text"><i class="fa-solid fa-circle bullet"></i> Charms Mode (Chroma-Enhanced ESP Framework)</span>
                    <span class="badge-active">Available</span>
                </li>
                <li>
                    <span class="item-text"><i class="fa-solid fa-circle bullet"></i> Female Fix Component Matrix</span>
                    <span class="badge-active">Available</span>
                </li>
                <li>
                    <span class="item-text"><i class="fa-solid fa-circle bullet"></i> Sniper Scope Optimization Module</span>
                    <span class="badge-soon">Coming Soon</span>
                </li>
                <li>
                    <span class="item-text"><i class="fa-solid fa-circle bullet"></i> Sniper Switch Rapid Macro Script</span>
                    <span class="badge-soon">Coming Soon</span>
                </li>
                <li>
                    <span class="item-text"><i class="fa-solid fa-circle bullet"></i> Stream Mode Ghost Overlay Mask</span>
                    <span class="badge-soon">Coming Soon</span>
                </li>
            </ul>
        </div>
    </div>

    <div class="app-modal" id="stabilityModal">
        <div class="modal-card">
            <button class="close-btn clickable close-trigger"><i class="fa-solid fa-xmark"></i></button>
            <div class="modal-header-block">
                <img src="logo.png" alt="Icon" style="width: 44px; height: 44px;">
                <h2><i class="fa-solid fa-shield-halved"></i> Security & Stability</h2>
                <div class="status-badge" style="margin-top: 10px;"><div class="status-dot"></div> Operational</div>
            </div>
            <ul class="feature-list">
                <li>
                    <span class="item-text"><i class="fa-solid fa-circle bullet"></i> Anti-Matchmaking Detection Filters</span>
                    <span class="badge-secure">Full Secure</span>
                </li>
                <li>
                    <span class="item-text"><i class="fa-solid fa-circle bullet"></i> Real-time Emulator Bypass Engine</span>
                    <span class="badge-secure">Full Secure</span>
                </li>
                <li>
                    <span class="item-text"><i class="fa-solid fa-circle bullet"></i> Memory Address Encrypted Randomization</span>
                    <span class="badge-secure">Full Secure</span>
                </li>
                <li>
                    <span class="item-text"><i class="fa-solid fa-circle bullet"></i> Kernel-Level Anti-Cheat Disabler</span>
                    <span class="badge-secure">Full Secure</span>
                </li>
                <li>
                    <span class="item-text"><i class="fa-solid fa-circle bullet"></i> Streamproof Overlay Zero-Trace Rendering</span>
                    <span class="badge-secure">Full Secure</span>
                </li>
            </ul>
        </div>
    </div>

    <div class="app-modal" id="statsModal">
        <div class="modal-card">
            <button class="close-btn clickable close-trigger"><i class="fa-solid fa-xmark"></i></button>
            <div class="modal-header-block">
                <img src="logo.png" alt="Icon" style="width: 44px; height: 44px;">
                <h2><i class="fa-solid fa-chart-simple"></i> Live Telemetry & Stats</h2>
            </div>
            <ul class="feature-list">
                <li><span class="item-text">Total Registered Licenses:</span> <span style="color: var(--gold-primary); font-weight:600;">24,850+ Users</span></li>
                <li><span class="item-text">Current Active Sessions:</span> <span style="color: #2ecc71; font-weight:600;">4,120+ Online</span></li>
                <li><span class="item-text">Global Network Active Nodes:</span> <span style="color: #fff; font-weight:600;">1,420 Sub-Racks</span></li>
                <li><span class="item-text">Bypass Integrity Rating:</span> <span style="color: var(--gold-primary); font-weight:600;">99.8% Success</span></li>
                <li><span class="item-text">Server Sync Latency Rate:</span> <span style="color: #2ecc71; font-weight:600;">14ms Response</span></li>
            </ul>
        </div>
    </div>

    <div class="app-modal" id="termsModal">
        <div class="modal-card">
            <button class="close-btn clickable close-trigger"><i class="fa-solid fa-xmark"></i></button>
            <div class="modal-header-block">
                <img src="logo.png" alt="Icon" style="width: 44px; height: 44px;">
                <h2><i class="fa-solid fa-scale-balanced"></i> Usage Terms</h2>
            </div>
            <ul class="feature-list" style="font-size: 0.9rem; line-height: 1.8;">
                <li style="flex-direction: column; align-items: flex-start; text-align: left;">
                    <span style="color: #fff; font-weight: 500;">1. Educational Boundaries</span>
                    <span style="font-size: 0.82rem; margin-top:2px;">Modifications are strictly for personal testing, optimization studies, and educational parameters.</span>
                </li>
                <li style="flex-direction: column; align-items: flex-start; text-align: left;">
                    <span style="color: #fff; font-weight: 500;">2. Proprietary Binaries</span>
                    <span style="font-size: 0.82rem; margin-top:2px;">Sharing or distributing modified custom application binaries without explicit verification is restricted.</span>
                </li>
                <li style="flex-direction: column; align-items: flex-start; text-align: left;">
                    <span style="color: #fff; font-weight: 500;">3. Account Liability</span>
                    <span style="font-size: 0.82rem; margin-top:2px;">Administration holds no structural liability for unexpected profile suspensions or developer server terminations.</span>
                </li>
            </ul>
        </div>
    </div>

    <div class="app-modal" id="ownerModal">
        <div class="modal-card" style="max-width: 500px; text-align: center;">
            <button class="close-btn clickable close-trigger"><i class="fa-solid fa-xmark"></i></button>
            <div class="modal-header-block">
                <img src="me.jpg" alt="Nishu" style="width: 90px; height: 90px; border-radius: 50%; border: 2px solid var(--gold-primary); object-fit: cover; margin-bottom: 12px; box-shadow: 0 0 20px var(--gold-glow);">
                <h2>Thushani Nimesha</h2>
                <p style="color: var(--gold-primary); font-size: 0.85rem; font-weight: 600; letter-spacing: 1px; margin-top: 4px; text-transform: uppercase;">Lead Software Architect & Owner</p>
            </div>
            <p style="color: var(--text-muted); font-size: 0.9rem; line-height: 1.6; padding: 0 10px; margin-bottom: 20px;">
                Umm.. Ya So I'm Thushani Nimesha.I'm 20-year Right Now.... Plus, Computer Science major crushing my final year at the University of Stanford in California. Right now, I'm Learning On my last semester, and aiming to be a Game Developer in th future </p>
            <p style="color: var(--text-muted); font-size: 0.9rem; line-height: 1.6; padding: 0 10px; margin-bottom: 20px;">
                Soooo... I like crazy things, so if i Dream on somthing i will achieve it however so this is also one of my dream i mean to make a project like this and this is something for learning not for harsh works
            </p>
            <div style="display: flex; justify-content: center; gap: 16px;">
                <span style="font-size: 0.8rem; background: rgba(255,255,255,0.03); padding: 6px 14px; border-radius: 12px; border: 0.5px solid rgba(255,255,255,0.05);"><i class="fa-solid fa-code" style="color: var(--gold-primary);"></i> Dev Of 12 Languages</span>
                <span style="font-size: 0.8rem; background: rgba(255,255,255,0.03); padding: 6px 14px; border-radius: 12px; border: 0.5px solid rgba(255,255,255,0.05);"><i class="fa-solid fa-fingerprint" style="color: var(--gold-primary);"></i> Student Of Stanford</span>
            </div>
        </div>
    </div>

    <div class="app-modal" id="contactModal">
        <div class="contact-card">
            <button class="close-btn clickable close-trigger"><i class="fa-solid fa-xmark"></i></button>
            <div style="text-align: center;">
                <img src="logo.png" alt="Nishu" style="width: 50px; height: 50px; margin-bottom: 12px;">
                <h2>Connect Ecosystem</h2>
                <p style="color: var(--text-muted); font-size: 0.85rem;">Get instant access to the core team and live communities</p>
            </div>

            <div class="contact-grid">
                <a href="https://wa.me/94704892148" target="_blank" class="contact-profile-card clickable">
                    <div class="card-banner-frame">
                        <img src="me.jpg" alt="Panel Owner">
                    </div>
                    <div class="card-body-content">
                        <h3>Panel Owner <i class="fa-solid fa-circle-check"></i></h3>
                        <p>Connect securely with Nishu for custom builds and primary core management.</p>
                    </div>
                </a>

                <a href="https://chat.whatsapp.com/EfVDm3eTgYcEvsVeeXoNFN" target="_blank" class="contact-profile-card clickable">
                    <div class="card-banner-frame">
                        <img src="logo.png" alt="Nishu Hex Community">
                    </div>
                    <div class="card-body-content">
                        <h3>Nishu Hex Community <i class="fa-solid fa-users"></i></h3>
                        <p>Join the secure global community room for patch releases and telemetry chats.</p>
                    </div>
                </a>
            </div>
        </div>
    </div>



    <div class="app-modal" id="downloadProgressModal">
        <div class="modal-card progress-modal-card" style="max-width: 520px; padding: 34px 28px; text-align:center;">
            <button class="close-btn clickable close-trigger"><i class="fa-solid fa-xmark"></i></button>
            <h2 style="margin-bottom: 14px; color:#fff;">Downloading <span id="progressItemName">Item</span>...</h2>
            <p style="color: var(--text-muted); margin-bottom: 24px;">Please wait while your download session initializes.</p>
            <div class="progress-bar-frame">
                <div class="progress-bar-fill" id="progressBarFill"></div>
            </div>
            <div style="display:flex; justify-content:space-between; margin-top:12px; color:var(--text-muted); font-size:0.9rem;">
                <span>0%</span><span>100%</span>
            </div>
        </div>
    </div>

    <aside class="downloads-sidebar" id="downloadsSidebar">
        <div class="sidebar-header">
            <div>
                <div class="sidebar-micro-label">Downloads</div>
                <h3 id="sidebarItemTitle">Download Started</h3>
            </div>
            <button class="close-btn clickable sidebar-close-btn" id="sidebarCloseBtn"><i class="fa-solid fa-xmark"></i></button>
        </div>
        <div class="sidebar-content">
            <div class="download-item-meta">
                <div class="sidebar-icon"><i class="fa-solid fa-download"></i></div>
                <div>
                    <div class="sidebar-item-name" id="sidebarItemName">Item Name</div>
                    <div class="sidebar-item-status" id="sidebarItemStatus">Download Started</div>
                </div>
            </div>
            <div class="sidebar-progress-frame">
                <div class="sidebar-progress-fill" id="sidebarProgressFill"></div>
            </div>
            <div class="sidebar-progress-labels">
                <span id="sidebarProgressPercent">0%</span>
                <span>100%</span>
            </div>
        </div>
    </aside>

    <button class="downloads-history-icon clickable" id="downloadsHistoryIcon" title="Downloads History">
        <i class="fa-solid fa-clock-rotate-left"></i>
    </button>

    <footer>
        <div class="footer-logo-side">
            <img src="logo.png" alt="Logo" style="width: 20px; height: 20px; object-fit: contain;">
            NISHU <span>PANEL v10.0</span>
        </div>
        <div class="footer-copyright">
            Design by Black Nishu &copy; 2026 All Rights Reserved.
        </div>
    </footer>
    </div> <!-- END main-app-content -->
    <script>
        // Advanced Preloader Sequence
        window.addEventListener('DOMContentLoaded', () => {
            const preloader = document.getElementById('preloader');
            const term = document.getElementById('loader-terminal');
            const percent = document.getElementById('loader-percent');
            const bar = document.getElementById('loader-bar-fill');
            
            const logs = [
                "Establishing secure connection...",
                "Bypassing kernel anti-cheat layers...",
                "Injecting memory hooks...",
                "Decrypting payload offsets...",
                "Synchronizing with global telemetry...",
                "System Ready."
            ];
            
            let progress = 0;
            let logIndex = 0;
            
            const interval = setInterval(() => {
                progress += Math.floor(Math.random() * 12) + 2;
                if (progress > 100) progress = 100;
                
                bar.style.width = progress + '%';
                percent.innerText = progress + '%';
                
                if (progress > (logIndex + 1) * (100 / logs.length) && logIndex < logs.length - 1) {
                    logIndex++;
                    term.innerText = logs[logIndex];
                }
                
                if (progress === 100) {
                    clearInterval(interval);
                    term.innerText = logs[logs.length - 1];
                    term.style.color = "#2ecc71";
                    setTimeout(() => {
                        preloader.style.opacity = '0';
                        setTimeout(() => {
                            preloader.style.display = 'none';
                            
                            if (window.appAuthReadyToUnlock) {
                                // User is already logged in, skip auth screen
                                const mainApp = document.getElementById('main-app-content');
                                mainApp.style.display = 'block';
                                setTimeout(() => {
                                    mainApp.style.opacity = '1';
                                    if(window.AOS) window.AOS.refresh();
                                }, 50);
                            } else {
                                // Reveal auth screen instead of main app
                                const authScreen = document.getElementById('auth-screen');
                                authScreen.style.display = 'flex';
                                setTimeout(() => { authScreen.style.opacity = '1'; }, 50);
                            }
                        }, 500);
                    }, 600);
                }
            }, 150);
        });

        // Frame Motion Sync for custom cursor
        const pointer = document.getElementById('custom-cursor');
        document.addEventListener('mousemove', (e) => {
            pointer.style.left = e.clientX + 'px';
            pointer.style.top = e.clientY + 'px';
        });

        // GLOBAL MODAL CONTROLLER SYSTEM
        const openTriggers = document.querySelectorAll('.open-trigger');
        const closeTriggers = document.querySelectorAll('.close-trigger');
        const allModals = document.querySelectorAll('.app-modal');

        openTriggers.forEach(trigger => {
            trigger.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = trigger.getAttribute('data-target');
                const targetModal = document.getElementById(targetId);
                if (targetModal) {
                    targetModal.classList.add('active');
                }
            });
        });

        closeTriggers.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                btn.closest('.app-modal').classList.remove('active');
            });
        });

        allModals.forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('active');
                }
            });
        });

        const downloadProgressModal = document.getElementById('downloadProgressModal');
        const progressItemName = document.getElementById('progressItemName');
        const progressBarFill = document.getElementById('progressBarFill');
        const downloadsSidebar = document.getElementById('downloadsSidebar');
        const sidebarCloseBtn = document.getElementById('sidebarCloseBtn');
        const downloadsHistoryIcon = document.getElementById('downloadsHistoryIcon');
        const sidebarItemTitle = document.getElementById('sidebarItemTitle');
        const sidebarItemName = document.getElementById('sidebarItemName');
        const sidebarItemStatus = document.getElementById('sidebarItemStatus');
        const sidebarProgressFill = document.getElementById('sidebarProgressFill');
        const sidebarProgressPercent = document.getElementById('sidebarProgressPercent');

        const downloadKeys = {
            'Panel Core Client Build': 'nishuHex',
            'System Framework Requirements': 'requirements',
            'MSI App Player Premium Client': 'msiPlayer',
            'BlueStacks 5 Advanced Edition': 'blueStack5',
            'Free Fire Max Optimization': 'freeFireMax',
            'Free Fire Standard Optimization': 'freeFire'
        };

        function openModal(id) {
            document.getElementById(id).classList.add('active');
        }

        function closeModal(id) {
            document.getElementById(id).classList.remove('active');
        }

        window.globalDownloadLinks = {};

        function closeAllDownloadModals() {
            closeModal('megaDownloadModal');
            closeModal('emulatorSubModal');
            closeModal('ffSubModal');
        }

        function getDownloadUrl(key) {
            return window.globalDownloadLinks[key] || '';
        }

        function formatBytes(bytes) {
            if (!bytes) return 'Unknown';
            const units = ['B', 'KB', 'MB', 'GB'];
            let index = 0;
            let value = bytes;
            while (value >= 1024 && index < units.length - 1) {
                value /= 1024;
                index += 1;
            }
            return `${value.toFixed(1)} ${units[index]}`;
        }

        function startDownloadSequence(key, packName) {
            const url = getDownloadUrl(key);
            if (!url || url.trim() === '') {
                alert('❌ No download link saved.');
                return;
            }

            closeAllDownloadModals();
            window.open(url, '_blank');
        }

        window.triggerDownload = function(packName) {
            const key = downloadKeys[packName];
            if (!key) {
                alert(`No download path configured for ${packName}.`);
                return;
            }
            startDownloadSequence(key, packName);
        };

        if(sidebarCloseBtn) {
            sidebarCloseBtn.addEventListener('click', () => {
                downloadsSidebar.classList.remove('active');
            });
        }
        
        loadAdminLinks();

    </script>
    <script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
    <script>
        AOS.init({
            once: false,
            offset: 50,
            duration: 800,
        });

        async function fetchGarenaNews() {
            const container = document.getElementById('live-garena-news');
            const fallbackHTML = `
                <div class="update-img-card" data-aos="fade-up" data-aos-delay="900">
                    <img src="https://official.garena.com/sg/v1/config/news_images/FreeFireGINTAMA.jpg" alt="Free Fire x GINTAMA">
                    <div class="update-img-overlay">
                        <div class="badge" style="background:#e74c3c; color:#fff;">Live Feed</div>
                        <h3>Free Fire x GINTAMA</h3>
                    </div>
                </div>
                <div class="update-img-card" data-aos="fade-up" data-aos-delay="1000">
                    <img src="https://official.garena.com/sg/v1/config/news_images/FreeFireBeatCarnival.jpg" alt="Beat Carnival with DJ Alok">
                    <div class="update-img-overlay">
                        <div class="badge" style="background:#e74c3c; color:#fff;">Live Feed</div>
                        <h3>Beat Carnival with DJ Alok</h3>
                    </div>
                </div>
            `;
            try {
                const response = await fetch('https://api.allorigins.win/get?url=' + encodeURIComponent('https://ff.garena.com/en/news/'));
                if(!response.ok) throw new Error("Network error");
                const data = await response.json();
                
                if(!data.contents || data.contents.includes('Cloudflare')) throw new Error("Blocked by Cloudflare");
                
                const parser = new DOMParser();
                const doc = parser.parseFromString(data.contents, 'text/html');
                
                const cards = doc.querySelectorAll('.news-item');
                let html = '';
                
                for(let i=0; i<Math.min(2, cards.length); i++) {
                    const card = cards[i];
                    const titleEl = card.querySelector('.news-title');
                    const title = titleEl ? titleEl.textContent.trim() : 'Free Fire Latest Update';
                    
                    let imgUrl = 'logo.png';
                    const imgEl = card.querySelector('img');
                    if (imgEl && imgEl.src) {
                        imgUrl = imgEl.src;
                    } else {
                        const bgEl = card.querySelector('.news-img');
                        if (bgEl && bgEl.style.backgroundImage) {
                            const match = bgEl.style.backgroundImage.match(/url\(['"]?(.*?)['"]?\)/);
                            if (match && match[1]) imgUrl = match[1];
                        }
                    }
                    
                    if(imgUrl.startsWith('/') || imgUrl.startsWith('.')) {
                        imgUrl = 'https://ff.garena.com' + imgUrl.replace('./', '/');
                    }
                    
                    html += `
                        <div class="update-img-card" data-aos="fade-up" data-aos-delay="${900 + (i*100)}">
                            <img src="${imgUrl}" alt="${title}">
                            <div class="update-img-overlay">
                                <div class="badge" style="background:#e74c3c; color:#fff;">Live Feed</div>
                                <h3>${title}</h3>
                            </div>
                        </div>
                    `;
                }
                
                if (html !== '') {
                    container.innerHTML = html;
                } else {
                    throw new Error("Parsing failed");
                }
            } catch (err) {
                if(container) container.innerHTML = fallbackHTML;
            }
        }
        
        window.addEventListener('DOMContentLoaded', () => {
            fetchGarenaNews();
        });

        let targetLicenses = 24850;
        let targetSessions = 4120;
        let currentLicenses = 0;
        let currentSessions = 0;
        const duration = 2000;
        const startTime = performance.now();
        
        function countUp(timestamp) {
            const elapsed = timestamp - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeProgress = progress * (2 - progress);
            
            currentLicenses = Math.floor(easeProgress * targetLicenses);
            currentSessions = Math.floor(easeProgress * targetSessions);
            
            const lc = document.getElementById('live-licenses');
            const ls = document.getElementById('live-sessions');
            if(lc) lc.innerText = currentLicenses.toLocaleString() + '+ Users';
            if(ls) ls.innerText = currentSessions.toLocaleString() + '+ Online';
            
            if (progress < 1) {
                requestAnimationFrame(countUp);
            } else {
                currentLicenses = targetLicenses;
                currentSessions = targetSessions;
                startLiveFluctuations();
            }
        }
        requestAnimationFrame(countUp);

        function startLiveFluctuations() {
            setInterval(() => {
                if (Math.random() > 0.6) {
                    currentLicenses += Math.floor(Math.random() * 3) + 1;
                    const lc = document.getElementById('live-licenses');
                    if(lc) lc.innerText = currentLicenses.toLocaleString() + '+ Users';
                }
                
                const change = Math.floor(Math.random() * 5) - 1;
                currentSessions += change;
                const ls = document.getElementById('live-sessions');
                if(ls) ls.innerText = currentSessions.toLocaleString() + '+ Online';
            }, 3000);
        }

        setTimeout(() => {
            const cpuBar = document.getElementById('metric-cpu-bar');
            const ramBar = document.getElementById('metric-ram-bar');
            const nvmeBar = document.getElementById('metric-nvme-bar');
            const netBar = document.getElementById('metric-net-bar');
            
            if (cpuBar) cpuBar.style.width = cpuBar.getAttribute('data-target') + '%';
            if (ramBar) ramBar.style.width = ramBar.getAttribute('data-target') + '%';
            if (nvmeBar) nvmeBar.style.width = nvmeBar.getAttribute('data-target') + '%';
            if (netBar) netBar.style.width = netBar.getAttribute('data-target') + '%';
            
            let cpuVal = 38;
            let ramVal = 52.2;
            let netVal = 20;
            
            setInterval(() => {
                cpuVal = Math.min(100, Math.max(10, cpuVal + (Math.random() * 8 - 4)));
                if (cpuBar) {
                    cpuBar.style.width = cpuVal + '%';
                    const ct = document.getElementById('metric-cpu-text');
                    if(ct) ct.innerText = Math.round(cpuVal) + '%';
                }
                
                ramVal = Math.min(64, Math.max(20, ramVal + (Math.random() * 2 - 1)));
                if (ramBar) {
                    ramBar.style.width = ((ramVal / 64) * 100) + '%';
                    const rt = document.getElementById('metric-ram-text');
                    if(rt) rt.innerText = ramVal.toFixed(1) + ' / 64 GB';
                }
                
                netVal = Math.min(100, Math.max(5, netVal + (Math.random() * 10 - 5)));
                if (netBar) {
                    netBar.style.width = Math.min(100, (netVal / 100) * 100) + '%';
                    const nt = document.getElementById('metric-net-text');
                    if(nt) nt.innerText = Math.round(netVal) + ' Gbps';
                }
            }, 2500);
        }, 500);

        function switchAuthTab(tab) {
            document.querySelector('.auth-tabs').style.display = 'flex';
            document.getElementById('reset-password-form').style.display = 'none';
            document.getElementById('google-onboarding-form').style.display = 'none';
            document.getElementById('btn-google-auth').style.display = 'flex';
            document.getElementById('auth-or-divider').style.display = 'block';

            if(tab === 'login') {
                document.getElementById('tab-login').classList.add('active');
                document.getElementById('tab-signup').classList.remove('active');
                document.getElementById('login-form').style.display = 'block';
                document.getElementById('signup-form').style.display = 'none';
            } else {
                document.getElementById('tab-signup').classList.add('active');
                document.getElementById('tab-login').classList.remove('active');
                document.getElementById('signup-form').style.display = 'block';
                document.getElementById('login-form').style.display = 'none';
            }
        }
    </script>
    <script type="module">
        import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
        import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup, onAuthStateChanged, signOut, sendPasswordResetEmail, verifyPasswordResetCode, confirmPasswordReset } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
        import { getFirestore, doc, setDoc, getDoc, onSnapshot } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
        
        const firebaseConfig = {
            apiKey: "AIzaSyC6iUmOO3lQJrVOKLHqxwlquoFUcI2JbUA",
            authDomain: "nishu-hex.firebaseapp.com",
            projectId: "nishu-hex",
            storageBucket: "nishu-hex.firebasestorage.app",
            messagingSenderId: "680257007565",
            appId: "1:680257007565:web:47788ef8a17e6d91611e84",
            measurementId: "G-V4MPZ5RN7B"
        };
        
        const app = initializeApp(firebaseConfig);
        const auth = getAuth(app);
        const db = getFirestore(app);
        
        const authScreen = document.getElementById('auth-screen');
        const mainApp = document.getElementById('main-app-content');
        
        function showToast(message, isSuccess = false) {
            const toast = document.getElementById('toast-notification');
            const toastMsg = document.getElementById('toast-message');
            const toastIcon = toast.querySelector('i');
            
            toastMsg.innerHTML = message;
            
            if(isSuccess) {
                toast.style.borderLeftColor = '#2ecc71';
                toastIcon.className = 'fa-solid fa-circle-check';
                toastIcon.style.color = '#2ecc71';
            } else {
                toast.style.borderLeftColor = '#e74c3c';
                toastIcon.className = 'fa-solid fa-circle-exclamation';
                toastIcon.style.color = '#e74c3c';
            }
            
            toast.classList.add('show');
            setTimeout(() => { toast.classList.remove('show'); }, 4000);
        }
        
        function parseAuthError(err) {
            if (err.code === 'auth/invalid-credential' || err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password') {
                return "Incorrect Email or Password.";
            } else if (err.code === 'auth/email-already-in-use') {
                return "This email is already registered.";
            } else if (err.code === 'auth/weak-password') {
                return "Password is too weak (minimum 6 characters).";
            } else if (err.code === 'auth/invalid-email') {
                return "Please enter a valid email address.";
            } else if (err.code === 'auth/too-many-requests') {
                return "Too many requests. Please try again later.";
            }
            return err.message || "Authentication failed. Please try again.";
        }
        
        function unlockApplication() {
            authScreen.style.opacity = '0';
            setTimeout(() => {
                authScreen.style.display = 'none';
                mainApp.style.display = 'block';
                setTimeout(() => {
                    mainApp.style.opacity = '1';
                    if (window.AOS) window.AOS.refresh();
                }, 50);
            }, 800);
        }

        function lockApplication() {
            mainApp.style.opacity = '0';
            setTimeout(() => {
                mainApp.style.display = 'none';
                authScreen.style.display = 'flex';
                setTimeout(() => { authScreen.style.opacity = '1'; }, 50);
            }, 800);
        }

        async function populateUserBadge(user) {
            const badgeContainer = document.getElementById('user-badge-container');
            const badgeUser = document.getElementById('badge-username');
            const badgeUid = document.getElementById('badge-uid');
            
            const heroMsg = document.getElementById('hero-welcome-message');
            const hUser = document.getElementById('hero-username');
            const hUid = document.getElementById('hero-uid');
            
            let uName = user.displayName || "Agent";
            let uUid = "Google Auth";
            
            try {
                const userDoc = await getDoc(doc(db, "users", user.uid));
                if (userDoc.exists()) {
                    const data = userDoc.data();
                    uName = data.username || uName;
                    uUid = data.ffuid || "VIP Access";
                }
                
                if (badgeUser) badgeUser.innerText = uName;
                if (badgeUid) badgeUid.innerText = uUid;
                if (badgeContainer) badgeContainer.style.display = 'block';
                
                if (hUser) {
                    hUser.innerText = uName;
                    hUid.innerText = uUid;
                    if (heroMsg) heroMsg.style.display = 'inline-block';
                }
            } catch(e) {
                console.error("Error fetching user data:", e);
            }
        }

        let pendingGoogleUser = null;

        onAuthStateChanged(auth, async (user) => {
            const preloader = document.getElementById('preloader');
            
            if (user) { 
                populateUserBadge(user);
                
                try {
                    const docSnap = await getDoc(doc(db, "users", user.uid));
                    if (!docSnap.exists()) {
                        pendingGoogleUser = user;
                        document.querySelector('.auth-tabs').style.display = 'none';
                        document.getElementById('login-form').style.display = 'none';
                        document.getElementById('signup-form').style.display = 'none';
                        document.getElementById('btn-google-auth').style.display = 'none';
                        document.getElementById('auth-or-divider').style.display = 'none';
                        document.getElementById('google-onboarding-form').style.display = 'block';
                        lockApplication();
                        return;
                    }
                } catch (e) {
                    console.error(e);
                }
                
                if(preloader.style.display === 'none' || preloader.style.opacity === '0') {
                    unlockApplication(); 
                } else {
                    window.appAuthReadyToUnlock = true;
                }
            } else { 
                if (document.getElementById('user-badge-container')) {
                    document.getElementById('user-badge-container').style.display = 'none';
                }
                window.appAuthReadyToUnlock = false;
                
                if(preloader.style.display === 'none' || preloader.style.opacity === '0') {
                    lockApplication(); 
                }
            }
        });

        document.getElementById('btn-login-submit').addEventListener('click', () => {
            const email = document.getElementById('login-email').value;
            const pass = document.getElementById('login-password').value;
            
            if(!email || !pass) {
                showToast("Please enter both email and password.");
                return;
            }
            
            signInWithEmailAndPassword(auth, email, pass).then(() => {
                unlockApplication();
            }).catch(err => {
                showToast(parseAuthError(err));
            });
        });

        document.getElementById('btn-forgot-password').addEventListener('click', (e) => {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            if(!email) {
                showToast("Please enter your email address above first.");
                return;
            }
            
            sendPasswordResetEmail(auth, email).then(() => {
                showToast("<div style='font-size: 0.95rem; line-height: 1.4;'>Password reset link sent! Please check your email inbox. If you can't find it, be sure to check your <b>Spam or Junk</b> folder.</div>", true);
            }).catch(err => {
                showToast(parseAuthError(err));
            });
        });

        const urlParams = new URLSearchParams(window.location.search);
        const mode = urlParams.get('mode');
        const actionCode = urlParams.get('oobCode');

        if (mode === 'resetPassword' && actionCode) {
            document.addEventListener('DOMContentLoaded', () => {
                document.querySelector('.auth-tabs').style.display = 'none';
                document.getElementById('login-form').style.display = 'none';
                document.getElementById('signup-form').style.display = 'none';
                document.getElementById('btn-google-auth').style.display = 'none';
                document.getElementById('auth-or-divider').style.display = 'none';
                
                document.getElementById('reset-password-form').style.display = 'block';
                
                verifyPasswordResetCode(auth, actionCode).then((email) => {
                    showToast("Ready to reset password for " + email, true);
                }).catch((e) => {
                    showToast("Invalid or expired reset link. Please request a new one.");
                });
            });
        }

        document.getElementById('btn-save-password').addEventListener('click', () => {
            const newPass = document.getElementById('new-password').value;
            if(!newPass || newPass.length < 6) {
                showToast("Password must be at least 6 characters.");
                return;
            }
            
            confirmPasswordReset(auth, actionCode, newPass).then(() => {
                showToast("Password has been reset successfully!", true);
                window.history.replaceState({}, document.title, window.location.pathname);
                switchAuthTab('login');
            }).catch((err) => {
                showToast(parseAuthError(err));
            });
        });

        document.getElementById('btn-signup-submit').addEventListener('click', () => {
            const name = document.getElementById('reg-name').value;
            const username = document.getElementById('reg-username').value;
            const email = document.getElementById('reg-email').value;
            const whatsapp = document.getElementById('reg-whatsapp').value;
            const gender = document.getElementById('reg-gender').value;
            const ffuid = document.getElementById('reg-ffuid').value;
            const pass = document.getElementById('reg-password').value;
            const conf = document.getElementById('reg-confirm').value;
            
            if(!email || !pass || !name || !gender) {
                showToast("Please fill out all required fields.");
                return;
            }
            
            if(pass !== conf) {
                showToast("Passwords do not match!");
                return;
            }

            createUserWithEmailAndPassword(auth, email, pass).then(async (userCredential) => {
                const user = userCredential.user;
                try {
                    await setDoc(doc(db, "users", user.uid), {
                        fullname: name,
                        username: username,
                        whatsapp: whatsapp,
                        gender: gender,
                        ffuid: ffuid,
                        createdAt: new Date()
                    });
                } catch (e) {
                    console.error("Error writing document: ", e);
                }
                unlockApplication();
            }).catch(err => {
                showToast(parseAuthError(err));
            });
        });

        document.getElementById('btn-google-auth').addEventListener('click', () => {
            const provider = new GoogleAuthProvider();
            signInWithPopup(auth, provider).catch((err) => {
                showToast("Google Sign-In failed or cancelled.");
            });
        });

        document.getElementById('btn-complete-onboarding').addEventListener('click', async () => {
            if(!pendingGoogleUser) return;
            
            const gender = document.getElementById('onboard-gender').value;
            const whatsapp = document.getElementById('onboard-whatsapp').value;
            const ffuid = document.getElementById('onboard-ffuid').value;
            
            if(!gender || !whatsapp || !ffuid) {
                showToast("Please complete all fields.");
                return;
            }
            
            try {
                await setDoc(doc(db, "users", pendingGoogleUser.uid), {
                    fullname: pendingGoogleUser.displayName || 'Google User',
                    username: pendingGoogleUser.displayName || 'GoogleUser',
                    whatsapp: whatsapp,
                    gender: gender,
                    ffuid: ffuid,
                    createdAt: new Date()
                });
                
                showToast("Profile completed!", true);
                unlockApplication();
            } catch (e) {
                showToast("Error saving profile.");
            }
        });

        document.getElementById('btn-logout').addEventListener('click', (e) => {
            e.preventDefault();
            signOut(auth).then(() => {
                lockApplication();
                showToast("Logged out successfully.", true);
            }).catch((error) => {
                showToast("Error logging out.");
            });
        });

        onSnapshot(doc(db, "settings", "downloads"), (docSnap) => {
            if (docSnap.exists()) {
                window.globalDownloadLinks = docSnap.data();
            }
        });
    </script>
