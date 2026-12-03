/* Home-screen app support (Nov 25, 2026). No service worker on purpose: scores and ratings must never be served from a stale cache.
   1. Opened from the Home Screen icon (standalone): a signed-in member who lands on the free page goes to the member site.
   2. On a phone browser: one small dismissible bar that says how to add the site to the Home Screen
      (member page: always; free page: returning visitors only). Dismissed or installed = never shown again. */
(function(){try{
var L=localStorage,p=location.pathname,sa=(window.matchMedia&&matchMedia("(display-mode: standalone)").matches)||navigator.standalone===true;
if(sa){try{L.setItem("mpd_app","1")}catch(e){}if(/^\/live\/?$/.test(p)&&L.getItem("mpd_m")&&!/[?&]stay=1/.test(location.search)){location.replace("/members/");return}
/* owner Dec 2 2026 10:27 PM: the home-screen app of a visitor who is not a member should open on the landing page (the door), like the bare address does.
   New installs start there (manifest start_url). Icons added before today still start on /live/?utm_source=app, so that launch is sent to the door once per app session. */
try{if(/^\/live\/?$/.test(p)&&/[?&]utm_source=app(&|$)/.test(location.search)&&!L.getItem("mpd_m")&&!sessionStorage.getItem("mpd_app_door")){sessionStorage.setItem("mpd_app_door","1");location.replace("/?utm_source=app")}}catch(e){}
return}
var ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua),and=/Android/.test(ua);
/* Nov 30 2026 (owner 1:20 PM: "people need to know they can turn it into an app from their browser"). The one-time bar below is easy to miss and is never shown
   inside Instagram or Facebook, where most visitors arrive. ADDED (the bar is unchanged): a "Get the app" link at the end of the tab row on every phone browser,
   always there until the app is installed; it opens a short how-to. Inside Instagram/Facebook the how-to first says to open the page in the phone's own browser. */
(function(){if(!(ios||and))return;var inapp=/FBAN|FBAV|Instagram/.test(ua);
function how(){try{if(typeof mpdLog==="function")mpdLog("a2hs_how",inapp?"inapp":ios?"ios":"android")}catch(e){}
 var o=document.createElement("div");o.style.cssText="position:fixed;inset:0;background:rgba(8,18,26,.62);z-index:70;display:flex;align-items:flex-end;justify-content:center";
 var s=[];if(inapp)s.push("Tap the <b>three dots</b> at the top right of this screen, then <b>Open in "+(ios?"Safari":"Chrome")+"</b> (it may say Open in external browser).");
 if(ios){s.push("Look at <b>Safari's bar at the bottom of the screen</b>, where the web address is. Tap the <b>small icon just left of the web address</b>. If you see <b>\u2022\u2022\u2022</b> or a Share arrow in that bar instead, tap that.");s.push("Tap <b>Share</b>. (Do not use the paper-plane icon at the top of this page. That one only sends a link to a friend and has no Add to Home Screen.)");s.push("Scroll <b>down</b> the list, past the row of apps, and tap <b>Add to Home Screen</b>. Not in the list? Tap <b>Edit Actions</b> at the very bottom and turn it on.");s.push("Tap <b>Add</b>. The My Player Data icon is now on your phone.")}
 else{s.push("In Chrome, tap the <b>three dots</b> at the top right.");s.push("Tap <b>Add to Home screen</b> (it may say Install app).");s.push("Tap <b>Add</b>. The My Player Data icon is now on your phone.")}
 o.innerHTML='<div style="background:#fff;color:#14212b;width:100%;max-width:460px;border-radius:18px 18px 0 0;padding:20px 20px 24px;box-sizing:border-box;font:15px/1.45 -apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif"><div style="font-size:12px;font-weight:800;letter-spacing:.08em;color:#236c96">FREE</div><h2 style="margin:4px 0 6px;font-size:21px">Put My Player Data on your phone</h2><p style="margin:0 0 10px;color:#5b6b78">One tap to live scores and ratings, like any other app. Nothing to download.</p><ol style="margin:0 0 16px;padding-left:20px">'+s.map(function(x){return '<li style="margin:0 0 8px">'+x+"</li>"}).join("")+'</ol><button type="button" style="display:block;width:100%;background:#f4cf58;color:#0e1c26;font:800 16px inherit;border:0;border-radius:10px;padding:13px;cursor:pointer">Got it</button></div>';
 o.addEventListener("click",function(e){if(e.target===o||e.target.tagName==="BUTTON")o.remove()});document.body.appendChild(o)}
window.mpdAppHow=how;
/* Dec 2 2026 (owner 4:28 PM, screen recording): the page's own share icon looked exactly like the iPhone Share icon, so he tapped it to add the app and
   Add to Home Screen is not in that sheet (a page cannot put it there; only the browser's own Share has it). The page's icon is now a paper plane = send a link. */
function plane(){try{["shr2","b-share"].forEach(function(id){var b=document.getElementById(id);if(!b||b.__pl)return;var v=b.querySelector("svg");if(!v)return;b.__pl=1;v.innerHTML='<path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/>';b.setAttribute("aria-label","Send this page to a friend");b.title="Send this page to a friend"})}catch(e){}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",plane);else plane();
function link(){try{var t=document.querySelector(".top .tabs");if(!t||document.getElementById("getapp"))return;var a=document.createElement("a");a.id="getapp";a.href="#";a.textContent="Get the app";
 a.style.cssText="margin-left:auto;color:#78c4ea;border-bottom:3px solid transparent;padding:8px 4px 8px 10px;font-size:14px;font-weight:700;text-decoration:none;white-space:nowrap";
 a.addEventListener("click",function(e){e.preventDefault();how()});t.appendChild(a)}catch(e){}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",link);else link()})();
if(!(ios||and)||L.getItem("mpd_a2hs"))return;
var mem=/^\/members\/?$/.test(p),live=/^\/live\/?$/.test(p);
if(!(mem&&L.getItem("mpd_m"))&&!(live&&L.getItem("mpd_app_seen")))  {try{if(live)L.setItem("mpd_app_seen","1")}catch(e){}return}
if(/FBAN|FBAV|Instagram/.test(ua))return; /* in-app browsers cannot add to the Home Screen */
var dp=null;window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();dp=e});
function show(){var b=document.createElement("div");b.id="a2hs";
b.style.cssText="position:fixed;left:8px;right:8px;bottom:8px;z-index:40;background:#f4cf58;color:#0e1c26;border-radius:12px;padding:10px 12px;display:flex;align-items:center;gap:10px;font:600 13.5px/1.35 -apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.3)";
var t=document.createElement("div");t.style.cssText="flex:1;min-width:0";
t.innerHTML='<b>Get the app.</b> '+(ios?'In Safari\'s bar at the bottom, tap the icon left of the web address, then Share, then "Add to Home Screen". <a href="#" id="a2hs-how" style="color:#0e1c26;font-weight:800">Show me</a>':'Tap the menu (three dots), then "Add to Home screen".');
var go=null;if(and){go=document.createElement("button");go.textContent="Add";go.style.cssText="background:#0e1c26;color:#fff;border:0;border-radius:8px;padding:8px 12px;font:800 13px inherit;cursor:pointer;display:none";
 go.onclick=function(){if(dp){dp.prompt();dp=null}done()};setTimeout(function(){if(dp)go.style.display=""},1500)}
var x=document.createElement("button");x.setAttribute("aria-label","Close");x.textContent="×";x.style.cssText="background:none;border:0;color:#0e1c26;font-size:22px;line-height:1;padding:2px 6px;cursor:pointer";
function done(){try{L.setItem("mpd_a2hs","1")}catch(e){}b.remove()}x.onclick=done;
b.appendChild(t);try{var hw=t.querySelector("#a2hs-how");if(hw)hw.addEventListener("click",function(e){e.preventDefault();if(window.mpdAppHow)window.mpdAppHow()})}catch(e){}if(go)b.appendChild(go);b.appendChild(x);document.body.appendChild(b);
try{if(typeof mpdLog==="function")mpdLog("a2hs_shown",mem?"members":"live")}catch(e){}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(show,2500)});else setTimeout(show,2500);
window.addEventListener("appinstalled",function(){try{L.setItem("mpd_a2hs","1")}catch(e){}});
}catch(e){}})();
