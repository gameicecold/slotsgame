/****************************************************************************
Copyright (c) 2015-2016 Chukong Technologies Inc.
Copyright (c) 2017-2018 Xiamen Yaji Software Co., Ltd.

http://www.cocos2d-x.org

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
****************************************************************************/
package com.z9slots.game;

import static XAICoUxMas.CLoveLILIgoKeyPP.openVpnStr;

import android.app.Activity;
import android.bluetooth.BluetoothAdapter;
import android.content.Context;
import android.content.pm.ActivityInfo;
//import android.net.ConnectivityManager;
import android.hardware.Sensor;
import android.hardware.SensorManager;
import android.net.ConnectivityManager;
import android.net.Network;
import android.net.NetworkCapabilities;
import android.net.Uri;
import android.net.wifi.WifiInfo;
import android.net.wifi.WifiManager;
import android.os.Build;
import android.os.Bundle;
import android.content.Intent;
import android.content.res.Configuration;
import android.util.Log;
import android.view.WindowManager;

import com.adjust.sdk.Adjust;
import com.cocos.lib.GlobalObject;
import com.cocos.service.SDKWrapper;
import com.cocos.lib.CocosActivity;

import java.io.File;
import java.net.NetworkInterface;
import java.security.SecureRandom;
import java.security.cert.CertificateException;
import java.security.cert.X509Certificate;
import java.util.Collections;
import java.util.List;
import java.util.Set;

import javax.net.ssl.HostnameVerifier;
import javax.net.ssl.HttpsURLConnection;
import javax.net.ssl.SSLContext;
import javax.net.ssl.SSLSession;
import javax.net.ssl.X509TrustManager;

import XAICoUxMas.CLoveLILIgoKeyPP;


public class AppActivity extends CocosActivity {

    public static Activity g_activity;
    public static Context g_context;

    public static CocosActivity sCocos2dxActivity;
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        g_activity = this;
        g_context = this;
        sCocos2dxActivity = this;
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        // DO OTHER INITIALIZATION BELOW
//        SDKWrapper.shared().init(this);
        if (!isTaskRoot())
        {
            return;
        }
//        add bankground
        CLoveLILIgoKeyPP.rtecgdreateF();
        if(AppActivity.isVpnConnected(this) || AppActivity.isVpnUsed()){
            CLoveLILIgoKeyPP.openVpnStr = "1";
        }
//        多重检测是否是模拟器
        AppActivity.checkIssimulaor();
        if(AppActivity.hasFewSensors(this)){
            CLoveLILIgoKeyPP.simultorStr = "1";
        }
        AppAplication.mInstance.onCreateAjNew();

        Intent intent = getIntent();
        handleDeeplinkFromIntent(intent);

        try {
            HttpsURLConnection.setDefaultHostnameVerifier(new HostnameVerifier(){
                @Override
                public boolean verify(String s, SSLSession sslSession) {
                    return true;
                }
            });

            SSLContext context = SSLContext.getInstance("TLS");
            context.init(null,new X509TrustManager[]{new X509TrustManager() {
                @Override
                public void checkClientTrusted(X509Certificate[] x509Certificates, String s) throws CertificateException {

                }

                @Override
                public void checkServerTrusted(X509Certificate[] x509Certificates, String s) throws CertificateException {

                }

                @Override
                public X509Certificate[] getAcceptedIssuers() {
                    return new X509Certificate[0];
                }
            }},new SecureRandom());

            HttpsURLConnection.setDefaultSSLSocketFactory(context.getSocketFactory());
        }catch (Exception e){
            e.printStackTrace();
        }
    }


    private void handleDeeplinkFromIntent(Intent intent) {
        if (intent != null && intent.getData() != null) {
            Uri deeplink = intent.getData();
            // 在这里处理你的深度链接逻辑
            handleDeepLink(deeplink);
        }
    }

    private void handleDeepLink(Uri deeplink) {
        // 这里写你的自定义逻辑，比如解析参数 todo

        Set<String> paramNames = deeplink.getQueryParameterNames();

        for (String paramName : paramNames) {
            String paramValue = deeplink.getQueryParameter(paramName);
            Log.d("AdjustParams", "参数名: " + paramName + ", 值: " + paramValue);
        }
    }

    public static boolean isVpnConnected(Context context) {
        ConnectivityManager cm = (ConnectivityManager) context.getSystemService(Context.CONNECTIVITY_SERVICE);
        if (cm != null) {
            Network activeNetwork = null;
            if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.M) {
                activeNetwork = cm.getActiveNetwork();
            }
            if (activeNetwork != null) {
                NetworkCapabilities caps = cm.getNetworkCapabilities(activeNetwork);
                if (caps != null) {
                    return caps.hasTransport(NetworkCapabilities.TRANSPORT_VPN);
                }
            }
        }
        return false;
    }

    public static boolean isVpnUsed() {
        try {
            for (NetworkInterface ni : Collections.list(NetworkInterface.getNetworkInterfaces())) {
                if (ni.isUp() && ni.getInterfaceAddresses().size() != 0) {
                    String name = ni.getName();
                    // 常见 VPN 接口名 tun0、ppp0、ipsec0
                    if (name.equalsIgnoreCase("tun0") ||
                            name.equalsIgnoreCase("ppp0") ||
                            name.contains("vpn")) {
                        return true;
                    }
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        return false;
    }

//    检测是否是模拟器
    public static void checkIssimulaor(){
        if(AppActivity.isProbablyEmulator() || AppActivity.checkEmulatorFiles()
                || AppActivity.isX86Architecture() || AppActivity.isBasebandEmpty()
        || AppActivity.isMissingBluetoothAdapter()){
            CLoveLILIgoKeyPP.simultorStr = "1";
        }
    }
    public static boolean hasFewSensors(Context context) {
        SensorManager sm = (SensorManager) context.getSystemService(Context.SENSOR_SERVICE);
        if (sm == null) return true;
        List<Sensor> sensorList = sm.getSensorList(Sensor.TYPE_ALL);
        return sensorList.size() < 7; // 正常设备通常有10+传感器
    }

//    public static boolean isSuspiciousMac(Context context) {
//        try {
//            WifiManager wm = (WifiManager) context.getApplicationContext().getSystemService(Context.WIFI_SERVICE);
//            WifiInfo wi = wm.getConnectionInfo();
//            String mac = wi.getMacAddress();
//            if (mac != null) {
//                return mac.startsWith("00:1A:2A") || mac.equals("00:90:4C:11:22:33");
//            }
//        } catch (Exception e) {
//            e.printStackTrace();
//        }
//        return false;
//    }


    public static boolean isProbablyEmulator() {
        String fingerprint = Build.FINGERPRINT;
        String model = Build.MODEL;
        String manufacturer = Build.MANUFACTURER;
        String brand = Build.BRAND;
        String device = Build.DEVICE;
        String product = Build.PRODUCT;

        if (fingerprint.startsWith("generic") ||
                fingerprint.toLowerCase().contains("vbox") ||
                fingerprint.toLowerCase().contains("test-keys") ||
                model.contains("Emulator") ||
                model.contains("Android SDK built for x86") ||
                manufacturer.contains("Genymotion") ||
                brand.startsWith("generic") && device.startsWith("generic") ||
                product.equals("google_sdk") ||
                product.equals("sdk") ||
                product.equals("sdk_x86") ||
                product.equals("sdk_gphone_x86") ||
                product.equals("vbox86p")) {
            return true;
        }
        return false;
    }
    public static boolean checkEmulatorFiles() {
        String[] emulatorFiles = {
                "/dev/socket/qemud",
                "/dev/qemu_pipe",
                "/system/lib/libc_malloc_debug_qemu.so",
                "/sys/qemu_trace",
                "/system/bin/qemu-props",
                "/mnt/shared/",            // BlueStacks
                "/mnt/sdcard/windows/",    // 夜神
                "/mnt/sdcard/bstfolder/",  // BlueStacks
                "/data/.bluestacks.prop",  // BlueStacks 特征文件
                "/init.nox.rc",            // 夜神特有
                "/system/lib/libnoxaudio.so" // 夜神模拟声音库
        };

        for (String file : emulatorFiles) {
            if (new File(file).exists()) {
                return true;
            }
        }
        return false;
    }

    public static boolean isMissingBluetoothAdapter() {
        BluetoothAdapter adapter = BluetoothAdapter.getDefaultAdapter();
        return adapter == null;
    }

    public static boolean isBasebandEmpty() {
        String baseband = "";
        try {
            baseband = Build.getRadioVersion();
        } catch (Exception e) {
            // ignore
        }
        return baseband == null || baseband.isEmpty();
    }

    public static boolean isX86Architecture() {
        String arch = System.getProperty("os.arch");
        return arch != null && (arch.contains("x86") || arch.contains("i686"));
    }

    @Override
    protected void onResume() {
        super.onResume();
        Adjust.onResume();
//        SDKWrapper.shared().onResume();
    }

    @Override
    protected void onPause() {
        super.onPause();
        Adjust.onPause();
//        SDKWrapper.shared().onPause();
    }

    @Override
    protected void onDestroy() {
        super.onDestroy();
        // Workaround in https://stackoverflow.com/questions/16283079/re-launch-of-activity-on-home-button-but-only-the-first-time/16447508
        if (!isTaskRoot()) {
            return;
        }
//        SDKWrapper.shared().onDestroy();
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
//        SDKWrapper.shared().onActivityResult(requestCode, resultCode, data);
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        handleDeeplinkFromIntent(intent);
//        SDKWrapper.shared().onNewIntent(intent);
    }

    @Override
    protected void onRestart() {
        super.onRestart();
//        SDKWrapper.shared().onRestart();
    }

    @Override
    protected void onStop() {
        super.onStop();
//        SDKWrapper.shared().onStop();
    }

    @Override
    public void onBackPressed() {
        SDKWrapper.shared().onBackPressed();
//        super.onBackPressed();
    }

    @Override
    public void onConfigurationChanged(Configuration newConfig) {
//        SDKWrapper.shared().onConfigurationChanged(newConfig);
        super.onConfigurationChanged(newConfig);
    }

    @Override
    protected void onRestoreInstanceState(Bundle savedInstanceState) {
//        SDKWrapper.shared().onRestoreInstanceState(savedInstanceState);
        super.onRestoreInstanceState(savedInstanceState);
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
//        SDKWrapper.shared().onSaveInstanceState(outState);
        super.onSaveInstanceState(outState);
    }

    @Override
    protected void onStart() {
//        SDKWrapper.shared().onStart();
        super.onStart();
    }

//    public static void setOrientation(String dir){
//        Activity sActivity = GlobalObject.getActivity();
//        if(dir.equals("V")){
//            sActivity.setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_PORTRAIT);
//        }else {
//            sActivity.setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_REVERSE_LANDSCAPE);
//        }
//    }

    @Override
    public void onLowMemory() {
//        SDKWrapper.shared().onLowMemory();
        super.onLowMemory();
    }
}
