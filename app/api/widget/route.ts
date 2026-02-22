import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const projectId = searchParams.get("project_id") || "";
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "https://henry-notify.vercel.app";

  const script = `
(function() {
  'use strict';

  var projectId = '${projectId || "UNKNOWN"}';
  var apiBase = '${appUrl}';
  var unreadCount = 0;
  var panelOpen = false;
  var announcements = [];

  // Styles
  var style = document.createElement('style');
  style.textContent = \`
    #hn-bell-container {
      position: fixed;
      bottom: 24px;
      right: 24px;
      z-index: 99999;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    }
    #hn-bell-btn {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      background: #161b22;
      border: 1px solid #30363d;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.4);
      transition: transform 0.15s;
      position: relative;
    }
    #hn-bell-btn:hover { transform: scale(1.1); }
    #hn-badge {
      position: absolute;
      top: -4px;
      right: -4px;
      background: #f85149;
      color: white;
      font-size: 10px;
      font-weight: bold;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      display: none;
    }
    #hn-panel {
      position: fixed;
      bottom: 84px;
      right: 24px;
      width: 340px;
      max-height: 480px;
      background: #161b22;
      border: 1px solid #30363d;
      border-radius: 12px;
      box-shadow: 0 16px 40px rgba(0,0,0,0.6);
      overflow: hidden;
      display: none;
      flex-direction: column;
      z-index: 99998;
    }
    #hn-panel.open { display: flex; }
    #hn-panel-header {
      padding: 14px 16px;
      border-bottom: 1px solid #30363d;
      font-weight: 600;
      font-size: 14px;
      color: #e6edf3;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    #hn-panel-body {
      overflow-y: auto;
      flex: 1;
    }
    .hn-item {
      padding: 14px 16px;
      border-bottom: 1px solid #21262d;
      cursor: pointer;
    }
    .hn-item:hover { background: #1c2128; }
    .hn-item-tag {
      font-size: 10px;
      font-weight: bold;
      padding: 2px 6px;
      border-radius: 4px;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin-bottom: 6px;
      display: inline-block;
    }
    .hn-tag-feature { background: #1f3d2e; color: #3fb950; }
    .hn-tag-fix { background: #2d1b1b; color: #f85149; }
    .hn-tag-info { background: #1b2035; color: #58a6ff; }
    .hn-item-title {
      font-size: 13px;
      font-weight: 600;
      color: #e6edf3;
      margin-bottom: 4px;
    }
    .hn-item-date {
      font-size: 11px;
      color: #8b949e;
    }
    #hn-empty {
      padding: 32px 16px;
      text-align: center;
      color: #8b949e;
      font-size: 13px;
    }
    #hn-powered {
      padding: 8px 16px;
      border-top: 1px solid #30363d;
      font-size: 10px;
      color: #8b949e;
      text-align: center;
    }
    #hn-powered a { color: #58a6ff; text-decoration: none; }
  \`;
  document.head.appendChild(style);

  // Create widget HTML
  var container = document.createElement('div');
  container.id = 'hn-bell-container';
  container.innerHTML = \`
    <div id="hn-bell-btn">
      🔔
      <div id="hn-badge"></div>
    </div>
    <div id="hn-panel">
      <div id="hn-panel-header">
        <span>What&apos;s new</span>
        <span id="hn-close" style="cursor:pointer;color:#8b949e;font-size:18px;">×</span>
      </div>
      <div id="hn-panel-body">
        <div id="hn-empty">Loading...</div>
      </div>
      <div id="hn-powered">Powered by <a href="https://henry-notify.vercel.app" target="_blank">henry-notify</a></div>
    </div>
  \`;
  document.body.appendChild(container);

  var bellBtn = document.getElementById('hn-bell-btn');
  var panel = document.getElementById('hn-panel');
  var badge = document.getElementById('hn-badge');
  var closeBtn = document.getElementById('hn-close');
  var panelBody = document.getElementById('hn-panel-body');

  function formatDate(d) {
    return new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  function renderAnnouncements() {
    if (!announcements.length) {
      panelBody.innerHTML = '<div id="hn-empty">No announcements yet.</div>';
      return;
    }
    panelBody.innerHTML = announcements.map(function(a) {
      return \`<div class="hn-item">
        <div class="hn-item-tag hn-tag-\${a.tag || 'info'}">\${a.tag || 'info'}</div>
        <div class="hn-item-title">\${a.title}</div>
        <div class="hn-item-date">\${formatDate(a.published_at)}</div>
      </div>\`;
    }).join('');
  }

  function updateBadge() {
    if (unreadCount > 0) {
      badge.textContent = unreadCount > 9 ? '9+' : unreadCount;
      badge.style.display = 'flex';
    } else {
      badge.style.display = 'none';
    }
  }

  function fetchAnnouncements() {
    fetch(apiBase + '/api/v1/announcements?project_id=' + projectId)
      .then(function(r) { return r.json(); })
      .then(function(data) {
        announcements = data.announcements || [];
        unreadCount = announcements.length;
        updateBadge();
        renderAnnouncements();
      })
      .catch(function() {
        panelBody.innerHTML = '<div id="hn-empty">Could not load announcements.</div>';
      });
  }

  bellBtn.addEventListener('click', function() {
    panelOpen = !panelOpen;
    if (panelOpen) {
      panel.classList.add('open');
      unreadCount = 0;
      updateBadge();
    } else {
      panel.classList.remove('open');
    }
  });

  closeBtn.addEventListener('click', function() {
    panelOpen = false;
    panel.classList.remove('open');
  });

  // Close on outside click
  document.addEventListener('click', function(e) {
    if (panelOpen && !container.contains(e.target)) {
      panelOpen = false;
      panel.classList.remove('open');
    }
  });

  // Init
  if (projectId && projectId !== 'UNKNOWN') {
    fetchAnnouncements();
  } else {
    panelBody.innerHTML = '<div id="hn-empty">Set data-project on the script tag.</div>';
  }
})();
`;

  return new NextResponse(script, {
    headers: {
      "Content-Type": "application/javascript",
      "Cache-Control": "public, max-age=60",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
