package study.haruv.psych;

import android.app.Activity;
import android.content.Intent;
import android.content.SharedPreferences;
import android.net.Uri;
import android.provider.DocumentsContract;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import java.io.*;
import java.nio.charset.StandardCharsets;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

// Access is limited to documents or a backup folder chosen in the system picker.
public final class StudyFiles {
    private final Activity activity;
    private final WebView view;
    private final SharedPreferences prefs;
    private final ExecutorService io = Executors.newSingleThreadExecutor();
    private volatile String outgoing, incoming;
    private static final int SAVE=31, READ=32, FOLDER=33;

    StudyFiles(Activity activity, WebView view) {
        this.activity=activity;
        this.view=view;
        prefs=activity.getSharedPreferences("backup",0);
    }
    private void pick(Intent intent, int code) {
        activity.runOnUiThread(()->{
            try { activity.startActivityForResult(intent,code); }
            catch (Exception ex) { signal("failed"); }
        });
    }
    private void signal(String value) {
        view.post(()->view.evaluateJavascript("backupResult('"+value+"')",null));
    }
    private String filename() { return "Study-"+System.currentTimeMillis()+".json"; }
    @JavascriptInterface public void save(String data) {
        outgoing=data;
        pick(new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
            .setType("application/json").putExtra(Intent.EXTRA_TITLE,filename()),SAVE);
    }
    @JavascriptInterface public void open() {
        pick(new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*"),READ);
    }
    @JavascriptInterface public String read() { String text=incoming; incoming=null; return text; }
    @JavascriptInterface public boolean enabled() { return prefs.contains("tree"); }
    @JavascriptInterface public void choose() { pick(new Intent(Intent.ACTION_OPEN_DOCUMENT_TREE),FOLDER); }
    @JavascriptInterface public void disable() {
        String uri=prefs.getString("tree",null);
        prefs.edit().remove("tree").apply();
        if(uri!=null) try {
            activity.getContentResolver().releasePersistableUriPermission(Uri.parse(uri),Intent.FLAG_GRANT_WRITE_URI_PERMISSION);
        } catch(SecurityException ignored) {}
    }
    @JavascriptInterface public void weekly(String data) {
        if(enabled()) write(Uri.parse(prefs.getString("tree","")),data,true);
    }
    private void write(Uri dest,String data,boolean tree) {
        io.execute(()->{
            try {
                Uri file=dest;
                if(tree){
                    Uri root=DocumentsContract.buildDocumentUriUsingTree(dest,DocumentsContract.getTreeDocumentId(dest));
                    file=DocumentsContract.createDocument(activity.getContentResolver(),root,"application/json",filename());
                }
                try(OutputStream out=activity.getContentResolver().openOutputStream(file,"wt")){
                    out.write(data.getBytes(StandardCharsets.UTF_8));
                }
                signal(tree?"weekly":"saved");
            } catch(Exception ex){ signal("failed"); }
        });
    }
    void result(int code,int result,Intent response){
        if(result!=Activity.RESULT_OK||response==null||response.getData()==null){outgoing=null;signal("cancelled");return;}
        Uri uri=response.getData();
        if(code==SAVE){
            if(outgoing!=null)write(uri,outgoing,false);else signal("failed");
            outgoing=null;
        } else if(code==FOLDER){
            try {
                activity.getContentResolver().takePersistableUriPermission(uri,Intent.FLAG_GRANT_WRITE_URI_PERMISSION);
                prefs.edit().putString("tree",uri.toString()).apply();
                signal("folder");
            }catch(Exception ex){signal("failed");}
        } else if(code==READ)io.execute(()->{
            try(InputStream input=activity.getContentResolver().openInputStream(uri);
                ByteArrayOutputStream bytes=new ByteArrayOutputStream()){
                byte[] chunk=new byte[16384];
                int n;
                while((n=input.read(chunk))!=-1){
                    if(bytes.size()+n>32*1024*1024)throw new IOException();
                    bytes.write(chunk,0,n);
                }
                incoming=bytes.toString("UTF-8");
                signal("loaded");
            }catch(Exception ex){signal("failed");}
        });
    }
    void close(){io.shutdown();}
}
