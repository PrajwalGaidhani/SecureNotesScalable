// <!DOCTYPE html>
// <html lang="en">
// <head>
// <meta charset="UTF-8" />
// <meta name="viewport" content="width=device-width, initial-scale=1.0" />
// <title>Leafnotes – Auth Preview</title>
// <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=Lato:wght@300;400;700&display=swap" rel="stylesheet">
// <style>
// *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
// body{font-family:'Lato',sans-serif;background:#f5ede0;overflow:hidden}
// .auth-root{min-height:100vh;display:flex}

// /* Left */
// .auth-left{flex:1;display:flex;flex-direction:column;justify-content:center;padding:60px 72px;background:#3b2f24;position:relative;overflow:hidden}
// .auth-left::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 20% 80%,rgba(197,142,90,.18) 0%,transparent 60%),radial-gradient(ellipse at 80% 20%,rgba(197,142,90,.10) 0%,transparent 50%);pointer-events:none}
// .auth-left-texture{position:absolute;inset:0;background-image:url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23c58e5a' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");pointer-events:none}
// .auth-brand{position:relative;z-index:1;margin-bottom:56px}
// .auth-brand-icon{width:48px;height:48px;background:linear-gradient(135deg,#c58e5a,#e8b07a);border-radius:12px;display:flex;align-items:center;justify-content:center;margin-bottom:20px;box-shadow:0 4px 20px rgba(197,142,90,.35)}
// .auth-brand-icon svg{width:26px;height:26px;fill:#3b2f24}
// .auth-brand-name{font-family:'Playfair Display',serif;font-size:26px;font-weight:600;color:#f5ede0;letter-spacing:.3px}
// .auth-tagline{position:relative;z-index:1}
// .auth-tagline h1{font-family:'Playfair Display',serif;font-size:42px;line-height:1.25;color:#f5ede0;font-weight:400;margin-bottom:20px}
// .auth-tagline h1 em{color:#c58e5a;font-style:italic}
// .auth-tagline p{font-size:15px;color:rgba(245,237,224,.6);line-height:1.7;font-weight:300;max-width:340px}
// .auth-dots{position:relative;z-index:1;display:flex;gap:8px;margin-top:56px}
// .auth-dot{width:6px;height:6px;border-radius:50%;background:rgba(245,237,224,.2)}
// .auth-dot.active{background:#c58e5a;width:22px;border-radius:3px}

// /* Right */
// .auth-right{width:480px;display:flex;flex-direction:column;justify-content:center;align-items:center;padding:48px 56px;background:#f5ede0;position:relative}
// .auth-right::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#c58e5a,#e8b07a,#c58e5a)}
// .auth-card{width:100%;max-width:370px}

// /* Tabs */
// .auth-tabs{display:flex;background:#ede0ce;border-radius:12px;padding:4px;margin-bottom:36px}
// .auth-tab{flex:1;padding:10px;border:none;background:transparent;border-radius:9px;font-family:'Lato',sans-serif;font-size:14px;font-weight:700;letter-spacing:.5px;cursor:pointer;transition:all .25s ease;color:#9e7d60}
// .auth-tab.active{background:#3b2f24;color:#f5ede0;box-shadow:0 2px 10px rgba(59,47,36,.25)}

// /* Heading */
// .auth-heading{margin-bottom:28px}
// .auth-heading h2{font-family:'Playfair Display',serif;font-size:28px;color:#3b2f24;font-weight:600;margin-bottom:6px}
// .auth-heading p{font-size:14px;color:#9e7d60;font-weight:300}

// /* Fields */
// .auth-form{display:flex;flex-direction:column;gap:18px}
// .field-group{display:flex;flex-direction:column;gap:6px}
// .field-group label{font-size:12px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:#7a5f48}
// .field-wrapper{position:relative}
// .field-icon{position:absolute;left:14px;top:50%;transform:translateY(-50%);color:#c58e5a;pointer-events:none;display:flex}
// .field-wrapper input{width:100%;padding:13px 14px 13px 42px;background:#fff9f2;border:1.5px solid #ddd0bc;border-radius:10px;font-family:'Lato',sans-serif;font-size:14px;color:#3b2f24;outline:none;transition:border-color .2s,box-shadow .2s,background .2s}
// .field-wrapper input::placeholder{color:#c4ac95}
// .field-wrapper input:focus{border-color:#c58e5a;background:#fffaf5;box-shadow:0 0 0 3px rgba(197,142,90,.12)}
// .field-wrapper input.error{border-color:#c0614a;background:#fff5f3}
// .field-error{font-size:12px;color:#c0614a;font-weight:400;padding-left:2px;animation:fadeInDown .2s ease}
// @keyframes fadeInDown{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:translateY(0)}}

// /* Submit */
// .auth-submit{margin-top:8px;width:100%;padding:14px;background:linear-gradient(135deg,#3b2f24,#5c4033);color:#f5ede0;border:none;border-radius:10px;font-family:'Lato',sans-serif;font-size:15px;font-weight:700;letter-spacing:.5px;cursor:pointer;transition:transform .15s,box-shadow .15s;box-shadow:0 4px 16px rgba(59,47,36,.3)}
// .auth-submit:hover{transform:translateY(-1px);box-shadow:0 6px 20px rgba(59,47,36,.4);background:linear-gradient(135deg,#4a3a2d,#6b4e3d)}
// .auth-submit:active{transform:translateY(0)}

// /* Footer */
// .auth-footer{text-align:center;margin-top:20px;font-size:13px;color:#9e7d60}
// .auth-footer button{background:none;border:none;color:#c58e5a;font-weight:700;cursor:pointer;font-size:13px;font-family:'Lato',sans-serif;text-decoration:underline;text-underline-offset:2px}

// /* Slide */
// .form-panel{animation:slideIn .3s ease forwards}
// .form-panel.hidden{display:none}
// @keyframes slideIn{from{opacity:0;transform:translateX(12px)}to{opacity:1;transform:translateX(0)}}

// @media(max-width:820px){.auth-left{display:none}.auth-right{width:100%;padding:40px 28px}}
// </style>
// </head>
// <body>
// <div class="auth-root">
//   <!-- Left -->
//   <div class="auth-left">
//     <div class="auth-left-texture"></div>
//     <div class="auth-brand">
//       <div class="auth-brand-icon">
//         <svg viewBox="0 0 24 24"><path d="M19 3H5C3.9 3 3 3.9 3 5v14c0 1.1.9 2 2 2h10l6-6V5c0-1.1-.9-2-2-2zm-8 12H7v-2h4v2zm6-4H7V9h10v2z"/></svg>
//       </div>
//       <div class="auth-brand-name">Leafnotes</div>
//     </div>
//     <div class="auth-tagline">
//       <h1>Your thoughts,<br><em>beautifully</em><br>preserved.</h1>
//       <p>A quiet space for ideas, journal entries, and everything worth remembering.</p>
//     </div>
//     <div class="auth-dots">
//       <div class="auth-dot active"></div>
//       <div class="auth-dot"></div>
//       <div class="auth-dot"></div>
//     </div>
//   </div>

//   <!-- Right -->
//   <div class="auth-right">
//     <div class="auth-card">
//       <!-- Tabs -->
//       <div class="auth-tabs">
//         <button class="auth-tab active" id="tab-login" onclick="switchMode('login')">Sign In</button>
//         <button class="auth-tab" id="tab-signup" onclick="switchMode('signup')">Create Account</button>
//       </div>

//       <!-- Login Panel -->
//       <div class="form-panel" id="panel-login">
//         <div class="auth-heading">
//           <h2>Welcome back</h2>
//           <p>Sign in to continue to your notes</p>
//         </div>
//         <form class="auth-form" onsubmit="handleLogin(event)" novalidate>
//           <div class="field-group">
//             <label for="login-email">Email</label>
//             <div class="field-wrapper">
//               <span class="field-icon">
//                 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
//               </span>
//               <input id="login-email" type="email" placeholder="you@example.com" />
//             </div>
//             <span class="field-error" id="login-email-err" style="display:none"></span>
//           </div>
//           <div class="field-group">
//             <label for="login-pass">Password</label>
//             <div class="field-wrapper">
//               <span class="field-icon">
//                 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
//               </span>
//               <input id="login-pass" type="password" placeholder="Enter your password" />
//             </div>
//             <span class="field-error" id="login-pass-err" style="display:none"></span>
//           </div>
//           <button type="submit" class="auth-submit">Sign In</button>
//         </form>
//         <div class="auth-footer">Don't have an account? <button onclick="switchMode('signup')">Create one</button></div>
//       </div>

//       <!-- Signup Panel -->
//       <div class="form-panel hidden" id="panel-signup">
//         <div class="auth-heading">
//           <h2>Create account</h2>
//           <p>Start capturing your thoughts today</p>
//         </div>
//         <form class="auth-form" onsubmit="handleSignup(event)" novalidate>
//           <div class="field-group">
//             <label for="signup-user">Username</label>
//             <div class="field-wrapper">
//               <span class="field-icon">
//                 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
//               </span>
//               <input id="signup-user" type="text" placeholder="Your display name" />
//             </div>
//             <span class="field-error" id="signup-user-err" style="display:none"></span>
//           </div>
//           <div class="field-group">
//             <label for="signup-email">Email</label>
//             <div class="field-wrapper">
//               <span class="field-icon">
//                 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
//               </span>
//               <input id="signup-email" type="email" placeholder="you@example.com" />
//             </div>
//             <span class="field-error" id="signup-email-err" style="display:none"></span>
//           </div>
//           <div class="field-group">
//             <label for="signup-pass">Password</label>
//             <div class="field-wrapper">
//               <span class="field-icon">
//                 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
//               </span>
//               <input id="signup-pass" type="password" placeholder="Min. 6 characters" />
//             </div>
//             <span class="field-error" id="signup-pass-err" style="display:none"></span>
//           </div>
//           <button type="submit" class="auth-submit">Create Account</button>
//         </form>
//         <div class="auth-footer">Already have an account? <button onclick="switchMode('login')">Sign in</button></div>
//       </div>
//     </div>
//   </div>
// </div>

// <script>
// function switchMode(mode) {
//   const loginPanel = document.getElementById('panel-login');
//   const signupPanel = document.getElementById('panel-signup');
//   const loginTab = document.getElementById('tab-login');
//   const signupTab = document.getElementById('tab-signup');

//   if (mode === 'login') {
//     loginPanel.classList.remove('hidden');
//     signupPanel.classList.add('hidden');
//     loginTab.classList.add('active');
//     signupTab.classList.remove('active');
//     loginPanel.style.animation = 'none';
//     requestAnimationFrame(() => { loginPanel.style.animation = ''; loginPanel.classList.add('form-panel'); });
//   } else {
//     signupPanel.classList.remove('hidden');
//     loginPanel.classList.add('hidden');
//     signupTab.classList.add('active');
//     loginTab.classList.remove('active');
//     signupPanel.style.animation = 'none';
//     requestAnimationFrame(() => { signupPanel.style.animation = ''; });
//   }
// }

// function showErr(id, msg) {
//   const el = document.getElementById(id);
//   el.textContent = msg; el.style.display = 'block';
//   el.previousElementSibling.querySelector('input').classList.add('error');
// }
// function clearErr(id) {
//   const el = document.getElementById(id);
//   el.style.display = 'none';
//   if(el.previousElementSibling) el.previousElementSibling.querySelector('input')?.classList.remove('error');
// }

// function handleLogin(e) {
//   e.preventDefault();
//   let valid = true;
//   const email = document.getElementById('login-email').value.trim();
//   const pass = document.getElementById('login-pass').value;
//   clearErr('login-email-err'); clearErr('login-pass-err');
//   if (!email) { showErr('login-email-err','Email is required.'); valid=false; }
//   else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showErr('login-email-err','Enter a valid email address.'); valid=false; }
//   if (!pass) { showErr('login-pass-err','Password is required.'); valid=false; }
//   else if (pass.length < 6) { showErr('login-pass-err','Password must be at least 6 characters.'); valid=false; }
//   if (valid) alert('Signed in as ' + email + ' ✓');
// }

// function handleSignup(e) {
//   e.preventDefault();
//   let valid = true;
//   const user = document.getElementById('signup-user').value.trim();
//   const email = document.getElementById('signup-email').value.trim();
//   const pass = document.getElementById('signup-pass').value;
//   clearErr('signup-user-err'); clearErr('signup-email-err'); clearErr('signup-pass-err');
//   if (!user) { showErr('signup-user-err','Username is required.'); valid=false; }
//   else if (user.length < 2) { showErr('signup-user-err','Username must be at least 2 characters.'); valid=false; }
//   if (!email) { showErr('signup-email-err','Email is required.'); valid=false; }
//   else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showErr('signup-email-err','Enter a valid email address.'); valid=false; }
//   if (!pass) { showErr('signup-pass-err','Password is required.'); valid=false; }
//   else if (pass.length < 6) { showErr('signup-pass-err','Password must be at least 6 characters.'); valid=false; }
//   if (valid) alert('Account created for ' + user + ' ✓');
// }
// </script>
// </body>
// </html>