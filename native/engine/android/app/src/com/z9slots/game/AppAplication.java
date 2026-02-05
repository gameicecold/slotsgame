package com.z9slots.game;

import android.app.Activity;
import android.app.Application;
import android.content.ClipboardManager;
import android.content.Context;
import android.net.Uri;
import android.net.wifi.WifiInfo;
import android.net.wifi.WifiManager;
import android.os.Bundle;
import android.text.TextUtils;
import android.text.format.Formatter;
import android.util.Log;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.adjust.sdk.Adjust;
import com.adjust.sdk.AdjustAttribution;
import com.adjust.sdk.AdjustConfig;
import com.adjust.sdk.AdjustEvent;
import com.adjust.sdk.AdjustSessionFailure;
import com.adjust.sdk.AdjustSessionSuccess;
import com.adjust.sdk.LogLevel;
import com.adjust.sdk.OnAttributionChangedListener;

//import com.adjust.sdk.Adjust;
//import com.adjust.sdk.AdjustAttribution;
//import com.adjust.sdk.AdjustConfig;
//import com.adjust.sdk.LogLevel;
//import com.adjust.sdk.OnAttributionChangedListener;
//import com.adjust.sdk.OnDeviceIdsRead;
import com.adjust.sdk.OnGoogleAdIdReadListener;
import com.adjust.sdk.OnSessionTrackingFailedListener;
import com.adjust.sdk.OnSessionTrackingSucceededListener;

import XAICoUxMas.CLoveLILIgoKeyPP;

public class AppAplication extends Application {
    public static String ADID="";
    public static String adjust_channelid = "";

    public  static String ClipboardContent = "";
    public static AppAplication mInstance;

    public static AppAplication getInstance(){
        return mInstance;
    }
    @Override
    public void onCreate() {
        super.onCreate();

        mInstance = this;
        this.saveClipBoardContent();


        onCreateAdid();
//        onCreateAdjust();
//        onCreateAjNew();
    }

    public void saveClipBoardContent(){
        Log.d("saveClipBoardContent", "saveClipBoardContent: enter");
        getInstance().ClipboardContent = "";
        ClipboardManager clipboard = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
        // 检查剪切板是否有内容
        if (clipboard.hasPrimaryClip() && clipboard.getPrimaryClip().getItemCount() > 0) {
            // 获取剪切板内容
            CharSequence clipText = clipboard.getPrimaryClip().getItemAt(0).getText();
            if (clipText != null) {
                getInstance().ClipboardContent = clipText.toString();
                Log.d("saveClipBoardContent", "onCreate: 剪切板内容" + clipText);
            } else {
                Log.d("saveClipBoardContent", "onCreate: 剪切板内容为空");
            }
        } else {
            Log.d("saveClipBoardContent", "onCreate: 剪切板没有内容");
        }
    }

    private void onCreateAdid(){
//        Adjust.getGoogleAdId(getApplicationContext(), new OnGoogleAdIdReadListener() {
//            @Override
//            public void onGoogleAdIdRead(String googleAdId) {
//                Log.d("[tangligen]","onGoogleAdIdRead" + googleAdId);
//                getInstance().ADID = googleAdId;
//            }
//        });


        // 调用获取 GPS ADID
        CLoveLILIgoKeyPP.getAdvertisingId(getApplicationContext(), new CLoveLILIgoKeyPP.AdIdCallback() {
            @Override
            public void onSuccess(String adId, boolean isLimitAdTrackingEnabled) {
                if (!isLimitAdTrackingEnabled) {
                    // 用户没有限制广告跟踪，可以使用 adId
                    Log.d("AdID", "GPS ADID: " + adId);
                    getInstance().ADID = adId;
                    // 发送到服务器等操作
                } else {
                    // 用户限制了广告跟踪
                    Log.d("AdID", "用户限制了广告跟踪");
                    getInstance().ADID = "noadid";
                }
            }

            @Override
            public void onError(String errorMessage) {
                Log.e("AdID", "获取失败: " + errorMessage);
                getInstance().ADID = "adidfailed";
            }
        });
    }
    public void onCreateAjNew(){
        String appToken = "6etl3pwpmk5c";//应用识别码ad获取
        AdjustConfig config = new AdjustConfig(this, appToken, AdjustConfig.ENVIRONMENT_PRODUCTION);
        Log.d("onCreateAjNew", "onCreateAjNew: " + CLoveLILIgoKeyPP.gebdgansid());
        config.setExternalDeviceId(CLoveLILIgoKeyPP.gebdgansid());
//        config.setLogLevel(LogLevel.VERBOSE);
        config.setLogLevel(LogLevel.WARN);
        config.setOnAttributionChangedListener(new OnAttributionChangedListener() {

            @Override
            public void onAttributionChanged(AdjustAttribution attribution) {
                String clickable = attribution.clickLabel;
                if (!TextUtils.isEmpty(clickable)) {
                    getInstance().adjust_channelid+="af_status(=)New-organic";
                    getInstance().adjust_channelid += "(*)media_source(=)" + clickable;
                }else if (attribution.network=="Organic"){
                    getInstance().adjust_channelid+="af_status(=)Organic";
                }else {
                    getInstance().adjust_channelid+="af_status(=)Non-organic";
                }
            }
        });

        // 设置深度链接回调


        Adjust.initSdk(config);
    }



    //    向aj 发送登录事件 注册事件
    public  void sendLoginMsgToAj(String ycd){
        AdjustEvent adjustEvent = new AdjustEvent("yalumz");
        adjustEvent.setCallbackId(ycd);
        Adjust.trackEvent(adjustEvent);
    }

    public  void sendGoGameMsgToAj(String ycd){
        AdjustEvent adjustEvent = new AdjustEvent("wdgfae");
        adjustEvent.setCallbackId(ycd);
        Adjust.trackEvent(adjustEvent);
    }


}
