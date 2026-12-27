package study.haruv.psych;
import android.app.Activity;
import android.os.Bundle;
import android.webkit.*;
public class Main extends Activity {
 WebView page;
 public void onCreate(Bundle b){
  super.onCreate(b);
  page=new WebView(this);
  setContentView(page);
  page.setOnApplyWindowInsetsListener((v,i)->{
   v.setPadding(i.getSystemWindowInsetLeft(),i.getSystemWindowInsetTop(),i.getSystemWindowInsetRight(),i.getSystemWindowInsetBottom());
   return i.consumeSystemWindowInsets();
  });
  page.getSettings().setJavaScriptEnabled(true);
  page.getSettings().setDomStorageEnabled(true);
  page.getSettings().setAllowFileAccess(false);
  page.getSettings().setAllowContentAccess(false);
  page.setWebChromeClient(new WebChromeClient());
  page.setWebViewClient(new WebViewClient(){
   public boolean shouldOverrideUrlLoading(WebView w,WebResourceRequest r){return true;}
  });
  page.addJavascriptInterface(new StudyStore(getApplicationContext()),"StudyDB");
  page.addJavascriptInterface(new Object(){
   @JavascriptInterface public void copy(String text){
    runOnUiThread(()->{
     android.content.ClipboardManager clipboard=getSystemService(android.content.ClipboardManager.class);
     clipboard.setPrimaryClip(android.content.ClipData.newPlainText("Study mistakes",text));
     android.widget.Toast.makeText(Main.this,"Copied for AI",android.widget.Toast.LENGTH_SHORT).show();
    });
   }
  },"StudyClipboard");
  page.loadUrl("file:///android_asset/index.html");
 }
 public void onBackPressed(){
  page.evaluateJavascript("window.goBack && goBack()",r->{if(!"true".equals(r)) moveTaskToBack(true);});
 }
}
