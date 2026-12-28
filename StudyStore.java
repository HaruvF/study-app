package study.haruv.psych;

import android.content.Context;
import org.json.*;
import android.database.Cursor;
import android.database.sqlite.SQLiteDatabase;
import android.database.sqlite.SQLiteOpenHelper;
import android.webkit.JavascriptInterface;

// Only bundled app scripts can access this bridge. No SQL comes from JavaScript.
public final class StudyStore extends SQLiteOpenHelper {
    StudyStore(Context context) { super(context, "learning.db", null, 1); }

    public void onCreate(SQLiteDatabase db) {
        db.execSQL("CREATE TABLE profiles (id TEXT PRIMARY KEY, revision INTEGER, data TEXT)");
        db.execSQL("CREATE TABLE attempts (profile TEXT, seq INTEGER, token TEXT, question TEXT, stamp INTEGER, data TEXT, PRIMARY KEY(profile,seq), UNIQUE(profile,token))");
        db.execSQL("CREATE INDEX by_question ON attempts(profile,question,stamp)");
    }
    public void onUpgrade(SQLiteDatabase db, int from, int to) {
        throw new IllegalStateException("Unsupported migration");
    }

    @JavascriptInterface public synchronized String profile(String id) {
        // Imported variations can make a profile larger than one CursorWindow.
        StringBuilder data = new StringBuilder();
        for (int offset=1; ; offset+=65536) {
            try (Cursor c = getReadableDatabase().rawQuery(
                    "SELECT substr(data,?,65536) FROM profiles WHERE id=?",
                    new String[]{String.valueOf(offset),id})) {
                if (!c.moveToFirst()) return "null";
                String part=c.getString(0);
                data.append(part);
                if (part.codePointCount(0,part.length())<65536) return data.toString();
            }
        }
    }
    @JavascriptInterface public String page(String id, int after, int through) {
        StringBuilder rows = new StringBuilder("[");
        try (Cursor c = getReadableDatabase().rawQuery(
                "SELECT data FROM attempts WHERE profile=? AND seq>? AND seq<=? ORDER BY seq LIMIT 250",
                new String[]{id, String.valueOf(after), String.valueOf(through)})) {
            while (c.moveToNext()) {
                if (rows.length()>1) rows.append(',');
                rows.append(c.getString(0));
            }
        }
        return rows.append(']').toString();
    }
    @JavascriptInterface public synchronized boolean commit(String id, int revision, String data,
            String token, String question, long stamp, String event) {
        SQLiteDatabase db = getWritableDatabase();
        db.beginTransaction();
        try {
            db.execSQL("INSERT OR IGNORE INTO profiles VALUES (?,0,'null')", new Object[]{id});
            try (Cursor c = db.rawQuery("SELECT revision FROM profiles WHERE id=?", new String[]{id})) {
                if (!c.moveToFirst() || c.getInt(0)!=revision) return false;
            }
            if (!token.isEmpty()) db.execSQL("INSERT INTO attempts VALUES (?,?,?,?,?,?)",
                    new Object[]{id, revision+1, token, question, stamp, event});
            db.execSQL("UPDATE profiles SET revision=?, data=? WHERE id=?", new Object[]{revision+1,data,id});
            db.setTransactionSuccessful();
            return true;
        } finally { db.endTransaction(); }
    }

    // Write an entire exam in one transaction. A stale session cannot submit twice.
    @JavascriptInterface public synchronized boolean batch(String id, int revision, String data, String raw) {
        SQLiteDatabase db = getWritableDatabase();
        db.beginTransaction();
        try {
            JSONArray events = new JSONArray(raw);
            db.execSQL("INSERT OR IGNORE INTO profiles VALUES (?,0,'null')", new Object[]{id});
            try (Cursor c = db.rawQuery("SELECT revision FROM profiles WHERE id=?", new String[]{id})) {
                if (!c.moveToFirst() || c.getInt(0)!=revision) return false;
            }
            for (int i=0; i<events.length(); i++) {
                JSONObject e = events.getJSONObject(i);
                db.execSQL("INSERT INTO attempts VALUES (?,?,?,?,?,?)", new Object[]{id,revision+i+1,
                    e.getString("token"),e.getString("id"),e.getLong("time"),e.toString()});
            }
            db.execSQL("UPDATE profiles SET revision=?, data=? WHERE id=?",
                new Object[]{revision+Math.max(1,events.length()),data,id});
            db.setTransactionSuccessful();
            return true;
        } catch (JSONException e) { return false; }
        finally { db.endTransaction(); }
    }
}
