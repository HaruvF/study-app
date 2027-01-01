package study.haruv.psych;
import android.app.Activity;
import android.os.Build;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.webkit.*;
import java.util.Locale;
public class Main extends Activity {
 WebView page;
 StudyFiles files;
 TextToSpeech tts;
 boolean ttsReady;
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
  files=new StudyFiles(this,page);
  page.addJavascriptInterface(files,"StudyFiles");
  page.addJavascriptInterface(new StudyStore(getApplicationContext()),"StudyDB");
  page.addJavascriptInterface(new Object(){
   @JavascriptInterface public void copy(String text){
    runOnUiThread(()->{
     android.content.ClipboardManager clipboard=getSystemService(android.content.ClipboardManager.class);
     clipboard.setPrimaryClip(android.content.ClipData.newPlainText("Study prompt",text));
     android.widget.Toast.makeText(Main.this,"Copied for AI",android.widget.Toast.LENGTH_SHORT).show();
    });
   }
  },"StudyClipboard");
  tts=new TextToSpeech(this,status->{
   if(status==TextToSpeech.SUCCESS){
    tts.setLanguage(Locale.US);
    ttsReady=true;
   }
  });
  page.addJavascriptInterface(new Object(){
   @JavascriptInterface public void speak(String text){
    runOnUiThread(()->{
     if(tts!=null&&ttsReady&&text!=null) tts.speak(text,TextToSpeech.QUEUE_FLUSH,null,"study");
    });
   }
   @JavascriptInterface public void stop(){
    runOnUiThread(()->{if(tts!=null) tts.stop();});
   }
  },"StudySpeech");
  page.addJavascriptInterface(new Object(){
   @JavascriptInterface public void schedule(boolean enabled,int hour,int minute,int due){
    runOnUiThread(()->{
     if(enabled&&Build.VERSION.SDK_INT>=33&&checkSelfPermission("android.permission.POST_NOTIFICATIONS")!=android.content.pm.PackageManager.PERMISSION_GRANTED){
      requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"},201);
     }
     StudyNotify.schedule(getApplicationContext(),enabled,hour,minute,due);
    });
   }
  },"StudyNotify");
  page.addJavascriptInterface(new Object(){
   @JavascriptInterface public void tick(){
    runOnUiThread(()->{
     android.os.Vibrator v=(android.os.Vibrator)getSystemService(VIBRATOR_SERVICE);
     if(v!=null&&v.hasVibrator()){
      if(Build.VERSION.SDK_INT>=26) v.vibrate(android.os.VibrationEffect.createOneShot(14,80));
      else v.vibrate(14);
     } else page.performHapticFeedback(android.view.HapticFeedbackConstants.KEYBOARD_TAP);
    });
   }
   @JavascriptInterface public void error(){
    runOnUiThread(()->{
     android.os.Vibrator v=(android.os.Vibrator)getSystemService(VIBRATOR_SERVICE);
     if(v!=null&&v.hasVibrator()){
      if(Build.VERSION.SDK_INT>=26) v.vibrate(android.os.VibrationEffect.createWaveform(new long[]{0,24,42,24},-1));
      else v.vibrate(new long[]{0,24,42,24},-1);
     } else page.performHapticFeedback(android.view.HapticFeedbackConstants.LONG_PRESS);
    });
   }
  },"StudyHaptics");
  page.addJavascriptInterface(new Object(){
   @JavascriptInterface public String version(){
    try{return getPackageManager().getPackageInfo(getPackageName(),0).versionName;}catch(Exception e){return "1.12";}
   }
   @JavascriptInterface public void openUrl(String url){
    if(url==null||!url.startsWith("https://github.com/HaruvF/study-app/")) return;
    runOnUiThread(()->{
     try{startActivity(new android.content.Intent(android.content.Intent.ACTION_VIEW,android.net.Uri.parse(url)));}catch(Exception ignored){}
    });
   }
  },"StudyApp");
  page.loadUrl("file:///android_asset/index.html");
 }
 protected void onActivityResult(int code,int result,android.content.Intent intent){
  super.onActivityResult(code,result,intent);
  if(files!=null)files.result(code,result,intent);
 }
 protected void onDestroy(){if(tts!=null){tts.stop();tts.shutdown();}if(files!=null)files.close();super.onDestroy();}
 public void onBackPressed(){
  page.evaluateJavascript("window.goBack && goBack()",r->{if(!"true".equals(r)) moveTaskToBack(true);});
 }
}
