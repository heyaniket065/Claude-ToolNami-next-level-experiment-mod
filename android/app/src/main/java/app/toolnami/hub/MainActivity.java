package app.toolnami.hub;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.app.DownloadManager;
import android.content.ClipData;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Context;
import android.content.Intent;
import android.content.res.Configuration;
import android.graphics.Color;
import android.net.ConnectivityManager;
import android.net.NetworkCapabilities;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.os.Handler;
import android.os.Looper;
import android.provider.MediaStore;
import android.util.Base64;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.view.Window;
import android.view.WindowInsetsController;
import android.webkit.CookieManager;
import android.webkit.DownloadListener;
import android.webkit.JavascriptInterface;
import android.webkit.MimeTypeMap;
import android.webkit.URLUtil;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.ProgressBar;
import android.widget.Toast;

import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;
import java.util.Locale;

public class MainActivity extends Activity {

    private static final int FILE_CHOOSER_REQUEST = 1001;
    private static final String OFFLINE_ASSET = "file:///android_asset/offline.html";

    private String defaultUrl;
    private WebView webView;
    private ProgressBar progressBar;
    private ValueCallback<Uri[]> filePathCallback;
    private boolean backPressedOnce = false;
    private boolean isShowingOffline = false;
    private final Handler mainHandler = new Handler(Looper.getMainLooper());

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        // Switch from splash theme to normal app theme before inflating
        setTheme(R.style.Theme_ToolNami);
        super.onCreate(savedInstanceState);

        defaultUrl = getString(R.string.app_url);

        FrameLayout root = new FrameLayout(this);
        root.setLayoutParams(new ViewGroup.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
        ));

        webView = new WebView(this);
        webView.setLayoutParams(new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
        ));
        webView.setBackgroundColor(isNightMode() ? Color.parseColor("#0B172A") : Color.parseColor("#F4F9FF"));
        webView.setOverScrollMode(View.OVER_SCROLL_NEVER);
        webView.setLayerType(View.LAYER_TYPE_HARDWARE, null);

        progressBar = new ProgressBar(this, null, android.R.attr.progressBarStyleHorizontal);
        FrameLayout.LayoutParams pbParams = new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                dpToPx(3)
        );
        pbParams.gravity = Gravity.TOP;
        progressBar.setLayoutParams(pbParams);
        progressBar.setMax(100);
        progressBar.setVisibility(View.GONE);

        root.addView(webView);
        root.addView(progressBar);
        setContentView(root);

        applySystemBarAppearance(isNightMode());
        configureWebView();

        // Clear stale HTTP disk cache once when app updates so fresh web updates always show
        if (savedInstanceState == null && isNetworkAvailable()) {
            android.content.SharedPreferences prefs = getSharedPreferences("tn_app", MODE_PRIVATE);
            int lastVersion = prefs.getInt("last_ver", 0);
            int currentVersion = 2;
            if (lastVersion != currentVersion) {
                webView.clearCache(true);
                prefs.edit().putInt("last_ver", currentVersion).apply();
            }
        }

        // Handle deep link if launched from the flavor host
        Intent intent = getIntent();
        Uri launchData = intent != null ? intent.getData() : null;
        String startUrl = (launchData != null && isAllowedInternalHost(launchData.getHost()))
                ? launchData.toString()
                : defaultUrl;

        if (savedInstanceState != null) {
            webView.restoreState(savedInstanceState);
        } else if (isNetworkAvailable()) {
            webView.loadUrl(startUrl);
        } else {
            showOfflinePage();
        }
    }

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    private void configureWebView() {
        WebSettings s = webView.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(true);
        s.setAllowContentAccess(true);
        s.setLoadWithOverviewMode(true);
        s.setUseWideViewPort(true);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setDisplayZoomControls(false);
        s.setTextZoom(100);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setCacheMode(isNetworkAvailable() ? WebSettings.LOAD_DEFAULT : WebSettings.LOAD_CACHE_ELSE_NETWORK);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);

        String ua = s.getUserAgentString();
        if (ua != null && !ua.contains("ToolNamiApp")) {
            s.setUserAgentString(ua + " ToolNamiApp/1.1.0");
        }

        CookieManager.getInstance().setAcceptCookie(true);
        CookieManager.getInstance().setAcceptThirdPartyCookies(webView, true);

        // Native bridge for blob:/data: downloads, theme sync, and offline retry
        webView.addJavascriptInterface(new ToolNamiBridge(), "ToolNamiAndroid");

        // Handle direct HTTP/HTTPS downloads via Android DownloadManager
        webView.setDownloadListener(new DownloadListener() {
            @Override
            public void onDownloadStart(String url, String userAgent, String contentDisposition,
                                        String mimeType, long contentLength) {
                if (url == null) return;
                if (url.startsWith("blob:") || url.startsWith("data:")) {
                    String guessName = URLUtil.guessFileName(url, contentDisposition, mimeType);
                    triggerBlobBridge(url, guessName, mimeType != null ? mimeType : "application/octet-stream");
                    return;
                }
                enqueueHttpDownload(url, userAgent, contentDisposition, mimeType);
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onProgressChanged(WebView view, int newProgress) {
                if (newProgress < 100 && !isShowingOffline) {
                    progressBar.setVisibility(View.VISIBLE);
                    progressBar.setProgress(newProgress);
                } else {
                    progressBar.setVisibility(View.GONE);
                }
            }

            @Override
            public boolean onShowFileChooser(WebView webView,
                                             ValueCallback<Uri[]> callback,
                                             FileChooserParams params) {
                if (filePathCallback != null) {
                    filePathCallback.onReceiveValue(null);
                }
                filePathCallback = callback;

                try {
                    Intent chooserIntent = params.createIntent();
                    chooserIntent.addCategory(Intent.CATEGORY_OPENABLE);
                    if (params.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE) {
                        chooserIntent.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
                    }
                    startActivityForResult(Intent.createChooser(chooserIntent, "Select file"), FILE_CHOOSER_REQUEST);
                } catch (Exception e) {
                    Intent fallback = new Intent(Intent.ACTION_GET_CONTENT);
                    fallback.addCategory(Intent.CATEGORY_OPENABLE);
                    fallback.setType("*/*");
                    fallback.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
                    try {
                        startActivityForResult(Intent.createChooser(fallback, "Select file"), FILE_CHOOSER_REQUEST);
                    } catch (Exception inner) {
                        filePathCallback = null;
                        Toast.makeText(MainActivity.this, "No file picker found", Toast.LENGTH_SHORT).show();
                        return false;
                    }
                }
                return true;
            }
        });

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if (uri == null) return false;

                String scheme = uri.getScheme() != null ? uri.getScheme().toLowerCase(Locale.ROOT) : "";
                if (scheme.equals("blob") || scheme.equals("data")) {
                    return false;
                }
                if (scheme.equals("file") && uri.toString().equals(OFFLINE_ASSET)) {
                    return false;
                }
                if (scheme.equals("http") || scheme.equals("https")) {
                    String host = uri.getHost();
                    if (isAllowedInternalHost(host)) {
                        return false;
                    }
                    openExternal(uri);
                    return true;
                }
                // mailto:, tel:, whatsapp:, intent:, etc.
                openExternal(uri);
                return true;
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                super.onPageFinished(view, url);
                if (url != null && !url.equals(OFFLINE_ASSET)) {
                    isShowingOffline = false;
                    injectNativeShims(view);
                }
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                if (request.isForMainFrame() && !isNetworkAvailable()) {
                    showOfflinePage();
                }
            }
        });
    }

    /**
     * Injects two lightweight shims:
     * 1) Intercepts <a download> clicks pointing at blob:/data: URLs so PDF/Image/QR exports save to Downloads/
     * 2) Observes ToolNami's dark/light class toggle so Android system bars match seamlessly.
     */
    private void injectNativeShims(WebView view) {
        String js = "(function(){"
                + "if(window.__tnAndroidShimmed)return;window.__tnAndroidShimmed=true;"
                + "document.addEventListener('click',function(e){"
                + "  var a=e.target&&e.target.closest?e.target.closest('a[download],a[href^=\"blob:\"],a[href^=\"data:\"]'):null;"
                + "  if(!a)return;"
                + "  var href=a.getAttribute('href')||'';"
                + "  if(href.indexOf('blob:')===0||href.indexOf('data:')===0){"
                + "    e.preventDefault();e.stopPropagation();"
                + "    var name=a.getAttribute('download')||('toolnami-'+Date.now());"
                + "    window.__tnSaveUrl(href,name);"
                + "  }"
                + "},true);"
                + "window.__tnSaveUrl=function(url,name,mime){"
                + "  if(url.indexOf('data:')===0){"
                + "    if(window.ToolNamiAndroid)window.ToolNamiAndroid.saveBase64File(url,name,mime||'application/octet-stream');"
                + "    return;"
                + "  }"
                + "  fetch(url).then(function(r){return r.blob();}).then(function(b){"
                + "    var fr=new FileReader();"
                + "    fr.onloadend=function(){"
                + "      if(window.ToolNamiAndroid)window.ToolNamiAndroid.saveBase64File(fr.result,name,b.type||mime||'application/octet-stream');"
                + "    };"
                + "    fr.readAsDataURL(b);"
                + "  }).catch(function(){});"
                + "};"
                + "function syncTheme(){"
                + "  try{if(window.ToolNamiAndroid)window.ToolNamiAndroid.onThemeChanged(document.documentElement.classList.contains('dark'));}catch(e){}"
                + "}"
                + "syncTheme();"
                + "new MutationObserver(syncTheme).observe(document.documentElement,{attributes:true,attributeFilter:['class']});"
                + "})();";
        view.evaluateJavascript(js, null);
    }

    private void triggerBlobBridge(String url, String fileName, String mimeType) {
        String safeUrl = url.replace("\\", "\\\\").replace("'", "\\'");
        String safeName = fileName.replace("\\", "\\\\").replace("'", "\\'");
        String safeMime = mimeType.replace("\\", "\\\\").replace("'", "\\'");
        webView.evaluateJavascript(
                "if(window.__tnSaveUrl) window.__tnSaveUrl('" + safeUrl + "','" + safeName + "','" + safeMime + "');",
                null
        );
    }

    private void enqueueHttpDownload(String url, String userAgent, String contentDisposition, String mimeType) {
        try {
            DownloadManager.Request req = new DownloadManager.Request(Uri.parse(url));
            String fileName = URLUtil.guessFileName(url, contentDisposition, mimeType);
            if (mimeType != null) req.setMimeType(mimeType);
            req.addRequestHeader("User-Agent", userAgent);
            req.setTitle(fileName);
            req.setDescription("Downloading via ToolNami");
            req.setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED);
            req.setDestinationInExternalPublicDir(Environment.DIRECTORY_DOWNLOADS, fileName);

            DownloadManager dm = (DownloadManager) getSystemService(Context.DOWNLOAD_SERVICE);
            if (dm != null) {
                dm.enqueue(req);
                Toast.makeText(this, "Downloading " + fileName, Toast.LENGTH_SHORT).show();
            }
        } catch (Exception e) {
            openExternal(Uri.parse(url));
        }
    }

    private void showOfflinePage() {
        isShowingOffline = true;
        webView.loadUrl(OFFLINE_ASSET);
    }

    private boolean isAllowedInternalHost(String host) {
        if (host == null) return false;
        String h = host.toLowerCase(Locale.ROOT);
        return h.equals("toolnami.lovable.app")
                || h.equals("toolnami.ai.studio")
                || h.endsWith(".toolnami.lovable.app")
                || h.endsWith(".supabase.co")
                || h.endsWith(".firebaseapp.com")
                || h.endsWith("accounts.google.com");
    }

    private void openExternal(Uri uri) {
        try {
            Intent intent = new Intent(Intent.ACTION_VIEW, uri);
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            startActivity(intent);
        } catch (Exception e) {
            Toast.makeText(this, "Unable to open link", Toast.LENGTH_SHORT).show();
        }
    }

    private boolean isNetworkAvailable() {
        ConnectivityManager cm = (ConnectivityManager) getSystemService(Context.CONNECTIVITY_SERVICE);
        if (cm == null) return false;
        NetworkCapabilities nc = cm.getNetworkCapabilities(cm.getActiveNetwork());
        return nc != null && (nc.hasTransport(NetworkCapabilities.TRANSPORT_WIFI)
                || nc.hasTransport(NetworkCapabilities.TRANSPORT_CELLULAR)
                || nc.hasTransport(NetworkCapabilities.TRANSPORT_ETHERNET));
    }

    private boolean isNightMode() {
        int mask = getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK;
        return mask == Configuration.UI_MODE_NIGHT_YES;
    }

    private void applySystemBarAppearance(boolean dark) {
        Window window = getWindow();
        int barColor = Color.parseColor(dark ? "#0B172A" : "#F4F9FF");
        window.setStatusBarColor(barColor);
        window.setNavigationBarColor(barColor);

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            WindowInsetsController ctrl = window.getInsetsController();
            if (ctrl != null) {
                int mask = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS
                        | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
                ctrl.setSystemBarsAppearance(dark ? 0 : mask, mask);
            }
        } else {
            int flags = window.getDecorView().getSystemUiVisibility();
            if (dark) {
                flags &= ~View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                    flags &= ~View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
                }
            } else {
                flags |= View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                    flags |= View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
                }
            }
            window.getDecorView().setSystemUiVisibility(flags);
        }
    }

    private int dpToPx(int dp) {
        return Math.round(dp * getResources().getDisplayMetrics().density);
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        if (requestCode == FILE_CHOOSER_REQUEST) {
            if (filePathCallback == null) return;
            Uri[] results = null;
            if (resultCode == RESULT_OK && data != null) {
                ClipData clipData = data.getClipData();
                if (clipData != null && clipData.getItemCount() > 0) {
                    results = new Uri[clipData.getItemCount()];
                    for (int i = 0; i < clipData.getItemCount(); i++) {
                        results[i] = clipData.getItemAt(i).getUri();
                    }
                } else if (data.getData() != null) {
                    results = new Uri[]{data.getData()};
                }
            }
            filePathCallback.onReceiveValue(results);
            filePathCallback = null;
            return;
        }
        super.onActivityResult(requestCode, resultCode, data);
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        Uri data = intent != null ? intent.getData() : null;
        if (data != null && isAllowedInternalHost(data.getHost())) {
            webView.loadUrl(data.toString());
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        webView.saveState(outState);
    }

    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack() && !isShowingOffline) {
            webView.goBack();
            return;
        }
        if (backPressedOnce) {
            super.onBackPressed();
            return;
        }
        backPressedOnce = true;
        Toast.makeText(this, "Press back again to exit ToolNami", Toast.LENGTH_SHORT).show();
        mainHandler.postDelayed(() -> backPressedOnce = false, 2000);
    }

    @Override
    protected void onDestroy() {
        if (webView != null) {
            webView.destroy();
        }
        super.onDestroy();
    }

    private class ToolNamiBridge {
        @JavascriptInterface
        public void retryLoad() {
            mainHandler.post(() -> {
                if (isNetworkAvailable()) {
                    isShowingOffline = false;
                    webView.getSettings().setCacheMode(WebSettings.LOAD_DEFAULT);
                    webView.loadUrl(defaultUrl);
                } else {
                    Toast.makeText(MainActivity.this, "Still offline. Check your connection.", Toast.LENGTH_SHORT).show();
                }
            });
        }

        @JavascriptInterface
        public void onThemeChanged(boolean isDark) {
            mainHandler.post(() -> applySystemBarAppearance(isDark));
        }

        @JavascriptInterface
        public void saveBase64File(String dataUrl, String rawFileName, String mimeType) {
            if (dataUrl == null || dataUrl.isEmpty()) return;
            new Thread(() -> {
                try {
                    String payload = dataUrl;
                    String resolvedMime = (mimeType != null && !mimeType.isEmpty())
                            ? mimeType
                            : "application/octet-stream";

                    int commaIdx = dataUrl.indexOf(',');
                    if (commaIdx != -1) {
                        String meta = dataUrl.substring(0, commaIdx);
                        payload = dataUrl.substring(commaIdx + 1);
                        if (meta.startsWith("data:") && meta.contains(";")) {
                            String extracted = meta.substring(5, meta.indexOf(';'));
                            if (!extracted.isEmpty()) resolvedMime = extracted;
                        }
                    }

                    byte[] bytes = Base64.decode(payload, Base64.DEFAULT);
                    String safeName = sanitizeFileName(rawFileName, resolvedMime);

                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                        ContentValues values = new ContentValues();
                        values.put(MediaStore.Downloads.DISPLAY_NAME, safeName);
                        values.put(MediaStore.Downloads.MIME_TYPE, resolvedMime);
                        values.put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS + "/ToolNami");
                        values.put(MediaStore.Downloads.IS_PENDING, 1);

                        ContentResolver cr = getContentResolver();
                        Uri itemUri = cr.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values);
                        if (itemUri != null) {
                            try (OutputStream os = cr.openOutputStream(itemUri)) {
                                if (os != null) os.write(bytes);
                            }
                            values.clear();
                            values.put(MediaStore.Downloads.IS_PENDING, 0);
                            cr.update(itemUri, values, null, null);
                        }
                    } else {
                        File dir = new File(
                                Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_DOWNLOADS),
                                "ToolNami"
                        );
                        if (!dir.exists()) //noinspection ResultOfMethodCallIgnored
                            dir.mkdirs();
                        File target = new File(dir, safeName);
                        try (FileOutputStream fos = new FileOutputStream(target)) {
                            fos.write(bytes);
                        }
                    }

                    mainHandler.post(() -> Toast.makeText(
                            MainActivity.this,
                            "Saved to Downloads/ToolNami/" + safeName,
                            Toast.LENGTH_LONG
                    ).show());
                } catch (Exception e) {
                    mainHandler.post(() -> Toast.makeText(
                            MainActivity.this,
                            "Could not save file: " + e.getMessage(),
                            Toast.LENGTH_SHORT
                    ).show());
                }
            }).start();
        }

        private String sanitizeFileName(String raw, String mime) {
            String name = (raw == null || raw.trim().isEmpty())
                    ? "toolnami-" + System.currentTimeMillis()
                    : raw.trim().replaceAll("[^a-zA-Z0-9._-]", "_");
            if (!name.contains(".")) {
                String ext = MimeTypeMap.getSingleton().getExtensionFromMimeType(mime);
                if (ext != null && !ext.isEmpty()) {
                    name = name + "." + ext;
                }
            }
            return name;
        }
    }
}
