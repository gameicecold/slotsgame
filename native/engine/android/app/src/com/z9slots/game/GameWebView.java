package com.z9slots.game;

import static android.content.pm.PackageManager.MATCH_ALL;

import android.annotation.TargetApi;
import android.app.Activity;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ActivityInfo;
import android.content.pm.ResolveInfo;
import android.content.res.Configuration;
import android.net.Uri;
import android.nfc.Tag;
import android.os.Build;
import android.os.Bundle;
import android.os.Parcelable;
import android.util.Log;
import android.view.View;
import android.view.WindowManager;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import com.z9slots.game.R;

import java.util.ArrayList;
import java.util.List;



//AppCompatActivity
public class GameWebView extends Activity
{
    protected WebView webview;

    public static Activity activity;
    public static Context context;
//    private static String PAYTM = "net.one97.paytm";
//    private static String BHIM_UPI = "in.org.npci.upiapp";
//    private static String PHONE_PE = "com.phonepe.app";
//    private static String WHATSAPP = "com.whatsapp";
//    private static String AMAZON = "in.amazon.mShop.android.shopping";
//    private static String GOOGLEPHY = "com.google.android.apps.nbu.paisa.user";


    public static int UPI_REQUEST_CODE = 1260;


    @Override
    protected void onCreate(Bundle savedInstanceState)
    {
        super.onCreate(savedInstanceState);
        activity = this;
        context= this;
        getWindow().setFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON,WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        setContentView(R.layout.new_webview);
        webview =  findViewById(R.id.webview);

//        findViewById(R.id.Ejcit2).setOnClickListener(new View.OnClickListener()
//        {
//            @Override
//            public void onClick(View v)
//            {
//                finish();
//            }
//        });

        Intent intent = getIntent();
        ZSksu7rl(intent.getStringExtra("url"));
        if(intent.getIntExtra("screenType",2) == 2){
            this.setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_LANDSCAPE);
        }else{
            this.setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_PORTRAIT);
        }

    }

    @Override
    public void onConfigurationChanged(Configuration newConfig) {
        super.onConfigurationChanged(newConfig);
        int orientation = newConfig.orientation;
        if (orientation == Configuration.ORIENTATION_LANDSCAPE){
            Log.i("", "-------------横屏-------------");
        }else {
            Log.i("", "-------------竖屏-------------");
        }
        Log.i("", "onConfigurationChanged: "+orientation);
    }
    @TargetApi(Build.VERSION_CODES.HONEYCOMB)
    private void ZSksu7rl(String url)
    {
//        this.clearWebViewCache();
        WebSettings settings = webview.getSettings();
        settings.setJavaScriptCanOpenWindowsAutomatically(true);
        settings.setJavaScriptEnabled(true);//issuse
        settings.setAllowFileAccess(true);//issuse
        //settings.setSupportZoom(true);
        //settings.setBuiltInZoomControls(true);
        settings.setUseWideViewPort(true);//
        settings.setLoadWithOverviewMode(true);//auto scale
        //settings.setAppCacheEnabled(true);
        settings.setDomStorageEnabled(true);
        //settings.setLoadsImagesAutomatically(true);
        settings.setDisplayZoomControls(true); //隐藏原生的缩放控件
        settings.setBlockNetworkImage(false);//解决图片不显示
        settings.setDefaultTextEncodingName("utf-8");//设置编码格式


        webview.clearCache(true);

        webview.setWebViewClient(new WebViewClient()
        {
            //@Override
            //        public void onPageStarted(WebView view, String url, Bitmap favicon) {
            //            //do you  work
            //        }
            private String descript = "";
            private int errcode = 1;
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                Log.e("ACTION_VIEW1",url);
                if (url == null) return false;

                try{
                    if(url.equals("https://game.dopagame.com/tp666lol")){
                        finish();
                        return true;
                    }
//                    to upi
//                    if(!url.startsWith("http://") && !url.startsWith("https://")){
//                        Log.e("ACTION_VIEW2",url);
////                        String payType = "";
////                        if (url.startsWith("phonepe://")){
////                            payType = PHONE_PE;
////                        } else if (url.startsWith("paytmmp://")){
////
////                            payType = PAYTM;
////                        }else if (url.startsWith("upi://") ){
////                            payType = BHIM_UPI;
////                        }
//
//
////                        Intent intent = new Intent();
////                        intent.setAction(Intent.ACTION_VIEW);
////                        intent.setData(Uri.parse(url));
////                        Intent chooser = Intent.createChooser(intent, "Pay with...");
////                        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.JELLY_BEAN) {
////                            startActivityForResult(chooser, UPI_REQUEST_CODE, null);
////                        }
//
//                        return true;
//                    }
                }catch (Exception e){//防止crash (如果手机上没有安装处理某个scheme开头的url的APP, 会导致crash)
                    return true;//没有安装该app时，返回true，表示拦截自定义链接，但不跳转，避免弹出上面的错误页面
                }

                //下面的两种方式选择使用其中一种即可
                // TODO Auto-generated method stub
                //1：返回值是true的时候控制去WebView打开，为false调用系统浏览器或第三方浏览器
                view.loadUrl(url);
                return true;
                //2：或者使用如下的加载方式：
//                return super.shouldOverrideUrlLoading(view, url);
            }


        });

        webview.loadUrl(url);
    }

    @TargetApi(Build.VERSION_CODES.DONUT)
    public  void shareOnOtherSocialMedia(String url) {


        List<Intent> shareIntentsLists = new ArrayList<Intent>();
        Intent shareIntent = new Intent(Intent.ACTION_VIEW, Uri.parse(url));
        shareIntent.putExtra("data", Uri.parse(url));
//        shareIntent.setAction(Intent.ACTION_VIEW);

        String ceshi = "CheckResult=";
        List<ResolveInfo> resInfos = getPackageManager().queryIntentActivities(shareIntent, MATCH_ALL);

        if (!resInfos.isEmpty()) {
            for (ResolveInfo resInfo : resInfos) {

                String packageName = resInfo.activityInfo.packageName;
                ceshi = ceshi + "++++" +packageName;

//                Log.e("chooserintnet", String.valueOf(packageName));
//                if (packageName.toLowerCase().contains("amazon")|| packageName.toLowerCase().contains("whatsapp")
//                        || packageName.toLowerCase().contains("uniapp")
//                        || packageName.toLowerCase().contains("google")
//                        || packageName.toLowerCase().contains("paytm")
//                        || packageName.toLowerCase().contains("phonepe")

//                ) {
                Intent intent = new Intent(Intent.ACTION_VIEW, Uri.parse(url));
                intent.setComponent(new ComponentName(packageName, resInfo.activityInfo.name));
                intent.setAction(Intent.ACTION_VIEW);
                intent.setPackage(packageName);
                intent.putExtra("data", Uri.parse(url));
                shareIntentsLists.add(intent);
//                }
            }

            if (!shareIntentsLists.isEmpty()) {
//                Log.e("shareIntentsLists", String.valueOf(shareIntentsLists));
                Intent chooserIntent = Intent.createChooser(shareIntentsLists.remove(0), "Choose app to pay");
                chooserIntent.putExtra(Intent.EXTRA_INITIAL_INTENTS, shareIntentsLists.toArray(new Parcelable[]{}));
                chooserIntent.putExtra("data", Uri.parse(url));
                activity.startActivityForResult(chooserIntent,UPI_REQUEST_CODE);
            } else
                Log.e("Error", "No Apps can perform your task");
        }
        Toast.makeText(this, ceshi, Toast.LENGTH_LONG).show();
    }
    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data)
    {
        super.onActivityResult(requestCode, resultCode, data);
//        SDKWrapper.getInstance().onActivityResult(requestCode, resultCode, data);
        if (requestCode == UPI_REQUEST_CODE){
            //UPI支付

//            String code = data.getStringExtra("Status");

            Log.e("onActivityResult", String.valueOf(UPI_REQUEST_CODE));
//            finish();
        }
    }
//    private static final String APP_CACAHE_DIRNAME = "/webcache";
//    public void clearWebViewCache(){
//
//        //清理Webview缓存数据库
//        try {
//            deleteDatabase("webview.db");
//            deleteDatabase("webviewCache.db");
//        } catch (Exception e) {
//            e.printStackTrace();
//        }
//
//        //WebView 缓存文件
//        File appCacheDir = new File(getFilesDir().getAbsolutePath()+APP_CACAHE_DIRNAME);
//        Log.e(ated, "appCacheDir path="+appCacheDir.getAbsolutePath());
//
//        File webviewCacheDir = new File(getCacheDir().getAbsolutePath()+"/webviewCache");
//        Log.e(ated, "webviewCacheDir path="+webviewCacheDir.getAbsolutePath());
//
//        //删除webview 缓存目录
//        if(webviewCacheDir.exists()){
//            deleteFile(String.valueOf(webviewCacheDir));
//        }
//        //删除webview 缓存 缓存目录
//        if(appCacheDir.exists()){
//            deleteFile(String.valueOf(webviewCacheDir));
//        }
//    }

    @Override
    public void onResume() {
        super.onResume();
    }

    @Override
    public void onPause() {
        super.onPause();
    }

    @Override
    public void onDestroy() {
        super.onDestroy();
    }
}
