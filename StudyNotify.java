package study.haruv.psych;

import android.app.*;
import android.content.*;
import android.os.Build;
import java.util.Calendar;

public class StudyNotify extends BroadcastReceiver {
  private static final String CHANNEL = "study_daily";

  public static void schedule(Context ctx, boolean enabled, int hour, int minute, int due) {
    AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
    if (am == null) return;
    Intent i = new Intent(ctx, StudyNotify.class);
    i.putExtra("due", due);
    PendingIntent pi = PendingIntent.getBroadcast(
        ctx, 101, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    am.cancel(pi);
    if (!enabled) return;
    Calendar cal = Calendar.getInstance();
    cal.set(Calendar.HOUR_OF_DAY, Math.max(0, Math.min(23, hour)));
    cal.set(Calendar.MINUTE, Math.max(0, Math.min(59, minute)));
    cal.set(Calendar.SECOND, 0);
    if (cal.getTimeInMillis() <= System.currentTimeMillis()) cal.add(Calendar.DAY_OF_YEAR, 1);
    am.setInexactRepeating(AlarmManager.RTC_WAKEUP, cal.getTimeInMillis(), AlarmManager.INTERVAL_DAY, pi);
  }

  @Override
  public void onReceive(Context ctx, Intent intent) {
    NotificationManager nm = (NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE);
    if (nm == null) return;
    if (Build.VERSION.SDK_INT >= 26) {
      NotificationChannel ch = new NotificationChannel(CHANNEL, "Daily study reminders", NotificationManager.IMPORTANCE_DEFAULT);
      nm.createNotificationChannel(ch);
    }
    int due = intent.getIntExtra("due", 0);
    String body = due > 0
        ? due + " review" + (due == 1 ? "" : "s") + " waiting — try a 5-question sprint."
        : "Time for a quick 5-question study sprint.";
    PendingIntent open = PendingIntent.getActivity(
        ctx, 102, new Intent(ctx, Main.class), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    Notification.Builder b = Build.VERSION.SDK_INT >= 26
        ? new Notification.Builder(ctx, CHANNEL)
        : new Notification.Builder(ctx);
    b.setSmallIcon(android.R.drawable.ic_dialog_info)
        .setContentTitle("Study Quiz")
        .setContentText(body)
        .setContentIntent(open)
        .setAutoCancel(true);
    try {
      nm.notify(101, b.build());
    } catch (SecurityException ignored) {}
  }
}
