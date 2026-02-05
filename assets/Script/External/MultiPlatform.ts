
/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { MyByteArray } from "../MyByteArray";
import { ExternalFun } from "./ExternalFun";
import { PublicDefine } from "../Model/PublicDefine";
import { GlobalUserItem, LogonInfo } from "../Model/GlobalUserItem";
import { UMEventMgr } from "./UMEventMgr";
import { BaseFrame } from "../BaseFrame";
import { CMD_Define } from "../Head/CMD_Define";
import SceneManager from "../Model/SceneManager";
import { HttpMgr } from "../Net/HttpMgr";
import { KoEventConf } from "../Model/HallConst";
// import { LogonFrame } from "../Model/LogonFrame";
import { MultiPlatformConfig } from "./MultiPlatformConfig";
import { GlobalLanText } from "../../Script/Lan/GlobalLanText";
import { Camera, director, log, native, sys, Node } from "cc";
export class MultiPlatform {
    //实现单例
    //注意，MultiPlatform是要替换成你自己实现的子类 这里没有实际的作用
    private static instance: MultiPlatform;
    public static umEventMg: UMEventMgr;
    //作为全局 安卓调用
    public static getInstance(): MultiPlatform {
        if (!this.instance) {
            this.instance = new MultiPlatform();
            if (!window['MultiPlatform']) {
                window['MultiPlatform'] = MultiPlatform;
            }
        }

        return this.instance;
    }

    public static getUMEvent() {
        this.umEventMg = UMEventMgr.getInstance();
        return this.umEventMg;
    }

    public packagename = GlobalUserItem.androidjsbName;
    public m_pack_className = GlobalUserItem.androidClassName;
    ///////////////////////////////////////////////////////JSB调用/////////////////////////////////////////////////

    removeLpg() {
        if (sys.platform == sys.Platform.ANDROID) {
            log("removeLpg", this.packagename + this.m_pack_className);
            native.reflection.callStaticMethod(this.packagename + this.m_pack_className, MultiPlatformConfig.m_remvoeLpg, "()V");
        }
    }
    //Facebook第三方登录 --林
    FacebookLogin() {
        if (sys.platform == sys.Platform.ANDROID) {
            log("TS FacebookLogin");
            native.reflection.callStaticMethod(this.packagename + this.m_pack_className, "zyTDiDzeiEbxbADT", "()V");
        }
        else {

        }
    }
    FaceBookShareURL(url, content) {
        if (sys.platform == sys.Platform.ANDROID) {
            log("TS FaceBookShareContent");
            native.reflection.callStaticMethod(this.packagename + this.m_pack_className, "WJFDBshare", "(Ljava/lang/String;Ljava/lang/String;)V", url, content);
        }
        else {

        }
    }
    GoolgeWallet(proid, ordid, acc) {
        if (sys.platform == sys.Platform.ANDROID) {
            log("TS GoolgeWallet");
            native.reflection.callStaticMethod(this.packagename + this.m_pack_className, MultiPlatformConfig.m_googleproite, "(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V", proid, ordid, acc);
        }
        else {

        }
    }
    onOrder(var1, var2) {
        log("onOrder:", var1)
        log("onOrder:", var2)
    }
    onPayScd(var1, var2) {
        log("onPScd:", var1)
        log("onPScd2:", var2)
        sys.localStorage.setItem("onPaySever", var1);
        // var dat = `{"orderId":"GPA.3341-2043-9256-25417","packageName":"com.psg.enternal","productId":"eternal_wdzrw","purchaseTime":1660102406982,"purchaseState":0,"purchaseToken":"kahdjngjnocpfloifkenghfd.AO-J1Ox6dAKGapl_uouO64bfPtjk6e73phlbc3dILI-dkAQI7VDICaviwfgolBysuVhaYlugmvQ5_z93xogBmGo9BV1L5et1zA","obfuscatedAccountId":"misd","obfuscatedProfileId":"0123","quantity":1,"acknowledged":false}`;
        HttpMgr.getInstance().postOdToSV(var1);
        // try{
        //     var info  = JSON.parse(var1);
        //     info.haha = 1;
        //     log("fsd",info);
        //     var info2 = JSON.stringify(info);
        //     log("fsd22",info2);

        // }catch(e){

        // }
    }

    // 91-7411214638
    onCustomWhatsApp(phone: string = "+918867167553", text: string = "") {
        var url = phone;
        log("onCustomWhatsApp:", url);
        if (sys.platform == sys.Platform.ANDROID) {
            native.reflection.callStaticMethod(this.packagename + this.m_pack_className, MultiPlatformConfig.m_Porntsv, "(Ljava/lang/String;)V", url);
        }
    }

    onCustomZendesk(json: string) {
        // if (sys.platform == sys.ANDROID) {
        let name = "name=" + GlobalUserItem.dwUserID
        var obj = Object.create(null);
        obj.name = GlobalUserItem.szNickName;
        obj.gameUserId = GlobalUserItem.dwGameID;
        obj.phone = LogonInfo.logonType == PublicDefine.PlatformID_PHONE ? LogonInfo.logonAccount : "";
        obj.email = "";
        var url = HttpMgr.getInstance().createURL("https://cdna.wolfmedia.in/chat/chat-100000111.html", obj);
        log("onCustomZendesk:", url);

        this.onGetWebUrl(url)
        // native.reflection.callStaticMethod(this.packagename+"/Onsce/getFindZe_co", "gekoring_co", "(Ljava/lang/String;)V",json);
        // }
    }

    onGetWebUrl(url, screenType = 2) {
        log("onGetWebUrl1", url);
        log("onGetWebUrl1 screenType", screenType);
        if (sys.platform == sys.Platform.ANDROID) {
            native.reflection.callStaticMethod(this.packagename + this.m_pack_className, MultiPlatformConfig.m_omgsverNati, "(Ljava/lang/String;I)V", url, screenType);
        } else if (sys.isBrowser) {
            log("not android pla");
            sys.openURL(url);
        }

        // sys.openURL(url);
    }

    startGameWebView(url, screenType = 2){
        log("startGameWebView", url);
        log("startGameWebView screenType", screenType);
        if (sys.platform == sys.Platform.ANDROID) {
            native.reflection.callStaticMethod(this.packagename + this.m_pack_className, MultiPlatformConfig.m_startGameWebView, "(Ljava/lang/String;I)V", url, screenType);
        } else if (sys.isBrowser) {
            log("not android pla");
            // sys.openURL(url);
            ExternalFun.getTipLayer().showTip(GlobalLanText.getStr("shopStrText"), ()=>{
                sys.openURL(url);
            }, 2)
        }
    }

    callPayUrl(url, screenType = 1){
        // test in
        // console.log("[callPayUrl] url", url)
        if (sys.platform == sys.Platform.ANDROID) {
            native.reflection.callStaticMethod(this.packagename + this.m_pack_className, MultiPlatformConfig.m_omgsverNati, "(Ljava/lang/String;I)V", url, screenType);
        } else if (sys.isBrowser) {
            if(this.isAndroidH5Platform()){
                if(window["JsAppBridge_payWebFunc"] && (typeof window["JsAppBridge_payWebFunc"]) == "function" ){
                    window["JsAppBridge_payWebFunc"](url, screenType);
                }
            }else{
                // sys.openURL(url);
                // ExternalFun.getTipLayer().showTip(GlobalLanText.getStr("shopStrText"), ()=>{
                    sys.openURL(url);
                // }, 2)
                // window.location.href = decodeURIComponent(url);
            }
            
        }
    }

    getTDID(type = 0) {
        let tdID = "";
        if (GlobalUserItem.TDType == PublicDefine.gy_type_TD) {
            if (sys.isNative && sys.platform == sys.Platform.ANDROID) {
                //adjust token
                //不推荐使用 luoqi
                tdID = native.reflection.callStaticMethod(this.packagename + this.m_pack_className, "getTDID", "()Ljava/lang/String;");
            }
        } else if (GlobalUserItem.gyType == PublicDefine.gy_type_kochava) {
            if (sys.isNative && sys.platform == sys.Platform.ANDROID) {
                //kochava token
                //不推荐使用 luoqi
                // gyID = native.reflection.callStaticMethod(this.packagename+this.m_pack_className, "eSAmjRaAXeDfjUAU", "()Ljava/lang/String;");
            }
        }

        return tdID;
    }

    ////json传到Android层
    onGetNativeUrl(json, url) {
        var sdknum = Math.floor(GlobalUserItem.bUsePaySDK);
        if (sys.platform == sys.Platform.ANDROID) {
            native.reflection.callStaticMethod(this.packagename + this.m_pack_className, "onGetNativeUrl", "(Ljava/lang/String;Ljava/lang/String;I)V", json, url, sdknum);
        } else {
            log("not android pla");
        }
    }
    // 复制到剪切板

    copyToClipboard(str: string) {
        if (sys.isBrowser) {
            if (navigator.clipboard) {
                navigator.clipboard.writeText(str)
            } else {
                var save = function (e) {
                    e.clipboardData.setData('text/plain', str);
                    e.preventDefault();
                }
                document.addEventListener('copy', save);
                document.execCommand('copy');
                document.removeEventListener('copy', save);
            }

        }
        else if (sys.platform == sys.Platform.ANDROID) {
            native.reflection.callStaticMethod(this.packagename + this.m_pack_className, "vepitcoy", "(Ljava/lang/String;)V", str);
            //ExternalFun.getToastLayer().showToast(2, "复制成功！");
        }
        else if (sys.platform == sys.Platform.IOS) {
            native.reflection.callStaticMethod("AppController", "copyToClipboard:", str);
            //ExternalFun.getToastLayer().showToast(2, "复制成功！");
        }
    }
    getWifiOrMobileDec() {
        var netDec = "";
        if (sys.isNative && sys.platform == sys.Platform.ANDROID) {
            // netDec = native.reflection.callStaticMethod(this.packagename+this.m_pack_className, "bWifiOrMobile", "()Ljava/lang/String;");
        }
        else if (sys.isNative && (sys.platform == sys.Platform.IOS)) {
            //native.reflection.callStaticMethod("AppController", "installClient:Filename:", filepath);
        }
        return netDec;
    }
    getIP() {
        var ip = "";
        // if (sys.isNative && sys.platform == sys.Platform.ANDROID) {
        //     ip = native.reflection.callStaticMethod(this.packagename + this.m_pack_className, "findFigp", "()Ljava/lang/String;");
        // }
        // else if (sys.isNative && (sys.platform == sys.Platform.IOS)) {
        //     //native.reflection.callStaticMethod("AppController", "installClient:Filename:", filepath);
        // } else if (sys.isBrowser) {
        //     ip = "123.45.789";
        // }
        return ip;
    }
    getAndroidID() {
        // bind phone can auto login
        // var androidId = "55554B123E21218871363CD6666089"

        // var androidId = "567871412106654XX1189419999ABCAA"
        // bind phone
        // var androidId = "55554B123E21218871363CD666608A"
        // var androidId = "55554B123E21218871363CD666601B"
        // var androidId = "55554B123E21218871363CD666608B"
        // var androidId = "55554B123E21218871363CD666608E"
        // new
        var androidId = "55554B123E21218871363CD666611Z"
        // log("[getAndroidID]sys.isNative", sys.isNative)
        // log("[getAndroidID]sys.platform", sys.platform)
        if (sys.isNative && sys.platform == sys.Platform.ANDROID) {
            androidId = native.reflection.callStaticMethod(this.packagename + this.m_pack_className, MultiPlatformConfig.m_gebdgansid, "()Ljava/lang/String;");
        }
        else if (sys.isNative && (sys.platform == sys.Platform.IOS)) {
            //native.reflection.callStaticMethod("AppController", "installClient:Filename:", filepath);
        } else if (sys.isBrowser) {
            if (sys.platform == sys.Platform.MOBILE_BROWSER || sys.platform == sys.Platform.DESKTOP_BROWSER) {
                androidId = ""
            }
        }
        if (!androidId) {
            var localuid = sys.localStorage.getItem('android_randomUID');
            if (!localuid) {
                var date = new Date();
                var uid = Math.random() * date.getTime() + "";
                localuid = `adr_${uid}`;
                sys.localStorage.setItem('android_randomUID', localuid);
            }
            androidId = localuid;
        }
        if (this.isAndroidH5Platform()) {
            androidId = this.getAndroidH5DeviceId();
        }
        return androidId;
    }

    getDeviceModel() {
        var deviceModel = "";
        if (sys.isNative && sys.platform == sys.Platform.ANDROID) {
            deviceModel = native.reflection.callStaticMethod(this.packagename + this.m_pack_className, "getDeviceModel", "()Ljava/lang/String;");
        }
        else if (sys.isNative && (sys.platform == sys.Platform.IOS)) {
            //native.reflection.callStaticMethod("AppController", "installClient:Filename:", filepath);
        }
        return deviceModel;
    }
    getAAID() {
        var aaid = "";
        if (sys.isNative && sys.platform == sys.Platform.ANDROID) {
            aaid = native.reflection.callStaticMethod(this.packagename + this.m_pack_className, MultiPlatformConfig.m_getSidfd, "()Ljava/lang/String;");
        }
        return aaid;
    }
    getDeviceVersion() {
        var deviceVersion = "";
        if (sys.isNative && sys.platform == sys.Platform.ANDROID) {
            deviceVersion = native.reflection.callStaticMethod(this.packagename + this.m_pack_className, "getDeviceAndroidVersion", "()Ljava/lang/String;");
        }
        else if (sys.isNative && (sys.platform == sys.Platform.IOS)) {
            //native.reflection.callStaticMethod("AppController", "installClient:Filename:", filepath);
        }
        return deviceVersion;
    }

    getBatteryInfo() {
        var batteryInfo = Object.create(null);
        batteryInfo.status = 1;
        batteryInfo.level = 100;
        if (sys.isNative && sys.platform == sys.Platform.ANDROID) {
            var batteryJS = native.reflection.callStaticMethod(this.packagename + this.m_pack_className, MultiPlatformConfig.m_gzkdpwerSet, "()Ljava/lang/String;");
            log("batteryJS", batteryJS);
            try {
                batteryInfo = JSON.parse(batteryJS);
            } catch (e) {

            }
        } else {

        }
        return batteryInfo;
    }
    getWifiInfo() {
        var wifiLevel = 49;
        //batteryInfo.status = -1;
        if (sys.isNative && sys.platform == sys.Platform.ANDROID) {
            wifiLevel = native.reflection.callStaticMethod(this.packagename + this.m_pack_className, MultiPlatformConfig.m_friewfdnok, "()I");
        } else {

        }
        log("wifiLevel", wifiLevel);
        return wifiLevel;
    }
    hideSplash() {
        if (sys.isNative && sys.platform == sys.Platform.ANDROID) {
            native.reflection.callStaticMethod(this.packagename + this.m_pack_className, "hideSplash", "()V");
        }
    }
    //--林
    getChannelName() {
        var channelName = "";

        if (sys.isNative && sys.platform == sys.Platform.ANDROID) {
            //不推荐使用 luoqi
            channelName = native.reflection.callStaticMethod(this.packagename + this.m_pack_className, MultiPlatformConfig.m_getGdredngva, "()Ljava/lang/String;");
        }
        // else if (sys.isNative && (sys.platform == sys.Platform.IOS)) {
        //     //native.reflection.callStaticMethod("AppController", "installClient:Filename:", filepath);
        // } 
        // else if (sys.platform == sys.Platform.MOBILE_BROWSER || sys.platform == sys.Platform.DESKTOP_BROWSER) {
        //     var searchURL = window.location.search;
        //     if (searchURL.length > 0) {
        //         searchURL = searchURL.substring(1, searchURL.length);
        //         //log("searchURL",searchURL);
        //         var targetPagekey = searchURL.split("&");
        //         for (var i = 0; i < targetPagekey.length; i++) {
        //             var key = targetPagekey[i].split("=")[0];
        //             var value = targetPagekey[i].split("=")[1];
        //             //log("key:",key);
        //             //log("channel:",value);
        //             if (key == "channel") {
        //                 //log("11");
        //                 channelName = value;
        //             }
        //         }
        //     }
        //     //log("channelName1",channelName);

        //     if (channelName == "") {
        //         channelName = GlobalUserItem.channelVersionCode;
        //     }
        // }
        return channelName;
    }

    getAndroidAppKey(){
        var tempAppKey = "";

        if (sys.isNative && sys.platform == sys.Platform.ANDROID) {
            //不推荐使用 luoqi
            tempAppKey = native.reflection.callStaticMethod(this.packagename + this.m_pack_className, MultiPlatformConfig.m_getGdredngva, "()Ljava/lang/String;");
        }
        log("[getAndroidAppKey]", tempAppKey)
        return tempAppKey;
    }

    getChannelId() {
        return "GEMIN1_REVIEW";
    }
    getAppKey_gust() {
        return GlobalUserItem.appkey;
    }
    getAdjustInfo(){
        let ajInfo = sys.localStorage.getItem("getAdjustInfo" + this.getAndroidID());
        if(ajInfo){
            return ajInfo;
        }
        if(sys.platform == sys.Platform.ANDROID){
            ajInfo = native.reflection.callStaticMethod(this.packagename + this.m_pack_className, "getAdjustInfo", "()Ljava/lang/String;");
        }
        // sava it in local
        if(ajInfo){
            sys.localStorage.setItem("getAdjustInfo" + this.getAndroidID(), ajInfo);
        }
        log("[getAdjustInfo]", ajInfo)
        return ajInfo;
    }
    getClipBoardContentInfo(){
        let cInfo = ""
        if(sys.platform == sys.Platform.ANDROID){
            cInfo = native.reflection.callStaticMethod(this.packagename + this.m_pack_className, "getClipBoardInfo", "()Ljava/lang/String;");
        }
        log("[getClipBoardContentInfo] cInfo", cInfo);
        return cInfo;
    }
    getClipBoardContentInfo1(){
        if (sys.platform == sys.Platform.ANDROID) {
            native.reflection.callStaticMethod(this.packagename + this.m_pack_className, "saveClipBoardInfo", "()V");
            log("[saveClipBoardInfo] okkkkkkk")
        }
    }
    getAndroidDeviceDetail(){
        let str = ""
        if(sys.platform == sys.Platform.ANDROID){
            str = native.reflection.callStaticMethod(this.packagename + this.m_pack_className, "getDeviceDetailInfo", "()Ljava/lang/String;");
        }
        return str;
    }
    getAfInfo() {
        // test
        // return "af_status(=)New-organic(*)media_source(=)224248938(*)appsflyerUid(=)53166c1f-7609-438d-b82a-01009475709e(*)system(=)android"

        // let afdata = MultiPlatform.getInstance().getReferrer2();
        let afdata = "";
        if (MultiPlatform.getInstance().isAndroidH5Platform()) {
            afdata = ""
            if (window["androidH5adjustInfo"]) {
                let adjInfo = JSON.parse(window["androidH5adjustInfo"])

                afdata = afdata +  adjInfo["adjust_channelid"];
    
                // param = param + "&adid=" + adjInfo["adid"];
                afdata = afdata + "(*)" + "appsflyerUid(=)" + adjInfo["adid"];
    
                // param = param + "&system=" + adjInfo["system"];
                afdata = afdata + "(*)" + "system(=)" + adjInfo["system"];
            }
            // console.log("[getAfInfo] afdata", afdata)
            return afdata
        }
        if(sys.platform == sys.Platform.ANDROID){
            // android deal it may be need delay
            afdata = this.getAdjustInfo();
            afdata += "(*)appsflyerUid(=)" + MultiPlatform.getInstance().getAAID();
            // afdata = "af_status(=)Organic(*)system(=)android(*)appsflyerUid(=)null"
            // let clbinfo = this.getClipBoardContentInfo();
            // let upUserId = ""
            // if(clbinfo){
            //     upUserId = clbinfo.split("gameId=")[1]
            //     if(upUserId){
            //         afdata = `af_status(=)New-organic(*)media_source(=)${upUserId}(*)system(=)android(*)appsflyerUid(=)null`;
            //     }else{
            //         log("[getAfInfo] not found upUserId")
            //     }
            //     let wUuid = clbinfo.split("uuid=")[1]
            //     if(wUuid){
            //         GlobalUserItem.webUuid = wUuid;
            //     }
            // }
            // afdata += "af_status(=)New-organic(*)media_source(=)123456(*)system(=)android";
            log("[getAfInfo] afdata", afdata);
            return afdata;
        }
        let advertisingid = GlobalUserItem.aaid;
        let appsflyerUid = MultiPlatform.getInstance().getAppsFlyerUID();

        if(sys.isBrowser){
            // h5 add ajinfo
            let webadid = GlobalUserItem.adjustWeb_aid
            if(webadid){
                afdata = afdata + "(*)" + "adjustwebadid(=)" + webadid;
            }else{
                afdata = afdata + "(*)" + "adjustwebadid(=)null";
            }

            let webUuid = GlobalUserItem.adjustWeb_uid
            if(webUuid){
                afdata = afdata + "(*)" + "adjustwebuuid(=)" + webUuid;
            }else{
                afdata = afdata + "(*)" + "adjustwebuuid(=)null";
            }
        }

        //其他af额外数据往后追加 
        if (advertisingid != "") {
            afdata = afdata + "(*)" + "gpsadid(=)" + advertisingid;
        }
        else {
            afdata = afdata + "(*)" + "gpsadid(=)" + "null";
        }

        if (appsflyerUid != "") {
            afdata = afdata + "(*)" + "appsflyerUid(=)" + appsflyerUid;
        }
        else {
            afdata = afdata + "(*)" + "appsflyerUid(=)" + "null";
        }
        return afdata;
    }
    getDeviceType() {
        if (sys.platform == sys.Platform.ANDROID) {
            return 0x11;
        }
        return 0x01;
    }

    getGuinyID(type = 0) {
        let gyID = "";
        if (GlobalUserItem.gyType == PublicDefine.gy_type_adjust) {
            if (sys.isNative && sys.platform == sys.Platform.ANDROID) {
                //adjust token
                //不推荐使用 luoqi
                gyID = native.reflection.callStaticMethod(this.packagename + this.m_pack_className, "getAdjustID", "()Ljava/lang/String;");
            }
        } else if (GlobalUserItem.gyType == PublicDefine.gy_type_kochava) {
            if (sys.isNative && sys.platform == sys.Platform.ANDROID) {
                //kochava token
                //不推荐使用 luoqi
                // gyID = native.reflection.callStaticMethod(this.packagename+this.m_pack_className, "eSAmjRaAXeDfjUAU", "()Ljava/lang/String;");
            }
        }

        return gyID;
    }

    getPayTMVersion() {
        let version = "";
        if (sys.isNative && sys.platform == sys.Platform.ANDROID) {
            //adjust token
            version = native.reflection.callStaticMethod(this.packagename + this.m_pack_className, "getpaytmversion", "()Ljava/lang/String;");
        }
        return version;
    }

    //安卓调用一直提示找不到getAFGuinyinInfo 
    getReferrer2() {
        let afguiyin = "";
        if (sys.isNative && sys.platform == sys.Platform.ANDROID) {
            afguiyin = native.reflection.callStaticMethod(this.packagename + this.m_pack_className, MultiPlatformConfig.m_geOIRc, "()Ljava/lang/String;");
            log("fadft:", afguiyin);
        }
        return afguiyin;
    }

    //因为appfGYback会慢1-3s 只用于归因检测
    saveRefferInfo() {
        let afguiyin = MultiPlatform.getInstance().getReferrer2();
        if (afguiyin) {
            sys.localStorage.setItem("afinfo", afguiyin);
            GlobalUserItem.bAFGuyin = true;
        }
        return afguiyin;
    }

    setAFEvent(eventName: string) {
        // 已不使用
        // if (sys.platform == sys.ANDROID) {
        //     native.reflection.callStaticMethod(GlobalUserItem.androidjsbName + this.m_pack_className, MultiPlatformConfig.m_sendAFvt, "(Ljava/lang/String;)V", eventName);
        // }
    }
    setAJEvent(eventName: string) {
        // 已不使用
        log("[setAJEvent] eventName", eventName)
        if (sys.platform == sys.Platform.ANDROID) {
            native.reflection.callStaticMethod(GlobalUserItem.androidjsbName + this.m_pack_className, MultiPlatformConfig.m_sendAjEvent, "(Ljava/lang/String;)V", eventName);
        }
    }

    sendEnterSlotToAj(){
        let eNm = MultiPlatform.getInstance().getAndroidID()
        MultiPlatform.getInstance().setAJEvent(eNm)
    }

    sendLoginPgFirst(eventName: string) {
        // 已不使用
        log("[m_sendLoginPg] eventName", eventName)
        if (sys.platform == sys.Platform.ANDROID) {
            native.reflection.callStaticMethod(GlobalUserItem.androidjsbName + this.m_pack_className, MultiPlatformConfig.m_sendLoginPg, "(Ljava/lang/String;)V", eventName);
        }
    }

    // pixel event
    sendPixelEvent(eventName: string, data = {}){
        log("[sendPixelEvent] eventName", eventName)
        if(sys.isBrowser){
            // send
            window["_okTag"] = window["_okTag"] || []
            window["_okTag"].push({
            "eid":eventName,
            "data":data
            })
        }
    }

    sendPixelMoneyEvent(gapScore = 0, isNewPlayer = false, tag){
        let rStr = "EVENT_PURCHASE"
        if(isNewPlayer){
            rStr = "EVENT_FIRST_DEPOSIT"
        }
        log("[sendPixelMoneyEvent] gapScore", gapScore)
        log("[sendPixelMoneyEvent] rStr", rStr)
        if(gapScore > 0){
            MultiPlatform.getInstance().sendPixelEvent(rStr, {
                "currency":tag,
                "value":gapScore
            })
        }
    }

    shareWithFriend(stype = 0, text:string){
        // 0 fb 1 wathapp 2 tg
        log("[shareWithFriend] stype", stype)
        switch (stype) {
            case 0:
                {
                    if(sys.isNative && sys.platform == sys.Platform.ANDROID){
                        native.reflection.callStaticMethod(GlobalUserItem.androidjsbName + this.m_pack_className, MultiPlatformConfig.m_shareToFb, "(Ljava/lang/String;)V", text);
                    }
                }
                break;
            case 1:
                {
                    if(sys.isNative && sys.platform == sys.Platform.ANDROID){
                        native.reflection.callStaticMethod(GlobalUserItem.androidjsbName + this.m_pack_className, MultiPlatformConfig.m_sharetowhatapp, "(Ljava/lang/String;)V", text);
                    }
                }
                break;
            case 2:
                {
                    if(sys.isNative && sys.platform == sys.Platform.ANDROID){
                        native.reflection.callStaticMethod(GlobalUserItem.androidjsbName + this.m_pack_className, MultiPlatformConfig.m_sharetoteleg, "(Ljava/lang/String;)V", text);
                    }
                }
                break
        
            default:
                break;
        }
    }

    getAFid() {
        let afid = "";
        if (sys.isNative && sys.platform == sys.Platform.ANDROID) {
            //adjust token
            afid = native.reflection.callStaticMethod(this.packagename + this.m_pack_className, MultiPlatformConfig.m_getFkcrit, "()Ljava/lang/String;");
            log("fadft:", afid);
        }
        return afid;
    }
    getAppsFlyerUID() {
        let uid = "";
        if (sys.isNative && sys.platform == sys.Platform.ANDROID) {
            uid = native.reflection.callStaticMethod(this.packagename + this.m_pack_className, MultiPlatformConfig.m_getafdvid, "()Ljava/lang/String;");
            log("fuid:", uid);
        }
        return uid;
    }

    getIsOpenVpn() {
        let bOpen = "0";
        if (sys.isNative && sys.platform == sys.Platform.ANDROID) {
            bOpen = native.reflection.callStaticMethod(this.packagename + this.m_pack_className, MultiPlatformConfig.m_getIsOpenVpn, "()Ljava/lang/String;");
            log("[getIsOpenVpn]:", bOpen);
        }
        return bOpen;
    }

    getIsUseSimultor() {
        let bOpen = "0";
        if (sys.isNative && sys.platform == sys.Platform.ANDROID) {
            bOpen = native.reflection.callStaticMethod(this.packagename + this.m_pack_className, MultiPlatformConfig.m_getIsUseSimultor, "()Ljava/lang/String;");
            log("[getIsUseSimultor]:", bOpen);
        }
        return bOpen;
    }

    startZip() {
        if (sys.isNative && sys.platform == sys.Platform.ANDROID) {
            //adjust token
            native.reflection.callStaticMethod(this.packagename + this.m_pack_className, MultiPlatformConfig.m_startzip, "()V");
            log("startzipsd");
        }
    }

    getZipType() {
        let zType = 0;
        //支持zip压缩的包用的
        if (sys.isNative && sys.platform == sys.Platform.ANDROID) {
            //adjust token
            zType = native.reflection.callStaticMethod(this.packagename + this.m_pack_className, MultiPlatformConfig.m_getDzk, "()I");
            // log("getDzk:",zType);
        }
        return zType;
    }

    ////////////////////////////////////////////////////////////////////////////////////////////////////////
    appfGYback(info) {
        log("fayckgy:", info);
        sys.localStorage.setItem("afinfo", info);
        //发送
        try {
            let jsInfo = JSON.parse(info);
            log("af_statusf32", jsInfo.af_status);
            GlobalUserItem.bAFGuyin = true;
            //渠道赋值和初始化
        } catch (e) {

        }
    }


    FacebookLoginRsp(code) {
        log("fb code:", code);
        GlobalUserItem.TDOnEvent("login_facebook_rsp", code);

        GlobalUserItem.faceBookInfo = JSON.parse(code);
        try {
            GlobalUserItem.faceBookInfo["unionid"] = GlobalUserItem.faceBookInfo["id"];
            GlobalUserItem.faceBookInfo["nickname"] = GlobalUserItem.faceBookInfo["name"];

            if (GlobalUserItem.faceBookInfo["info"]) {
                if (GlobalUserItem.faceBookInfo["info"].picture) {
                    delete GlobalUserItem.faceBookInfo["info"].picture;
                }
            }
        } catch (e) {

        }
        var info = JSON.stringify(GlobalUserItem.faceBookInfo);
        GlobalUserItem.faceBookInfo["info"] = info;
        log("info", info);
        // LogonFrame.getInstance().onThirdPartyLogin(PublicDefine.PlatformID_FB);
    }

    GoogleLoginRsp(info) {
        // log("google code:",info);
        // GlobalUserItem.faceBookInfo = JSON.parse(info);
        // var threeInfo = JSON.stringify(GlobalUserItem.faceBookInfo);
        // GlobalUserItem.faceBookInfo["info"] = threeInfo;
        // log("info",info);
        // LogonFrame.getInstance().onThirdPartyLogin(PublicDefine.PlatformID_GG);
    }

    onServeceBack(nickName: string, userId: string) {

    }


    //初始化微信
    doWeChatCOnfig(appID: string, appSecret: string) {
        if (sys.platform == sys.Platform.ANDROID) {
            native.reflection.callStaticMethod("org/cocos2dx/javascript/AppActivity", "RegisterWeiXin", "(Ljava/lang/String;Ljava/lang/String;)V", appID, appSecret);
        }
        else if (sys.platform == sys.Platform.IOS) {
            native.reflection.callStaticMethod("AppController", "RegisterWeiXin:", appID, appSecret);
        }
        else {
            //随机数字写入缓存
        }
    }

    //微信分享
    startShare(content: string, title: string, Target: number) {
        if (sys.platform == sys.Platform.ANDROID) {
            native.reflection.callStaticMethod("org/cocos2dx/javascript/AppActivity", "startShare", "(Ljava/lang/String;Ljava/lang/String;I)V", content, title, Target);
        }
        else if (sys.platform == sys.Platform.IOS) {
            native.reflection.callStaticMethod("AppController", "startShare:", content, title, Target);
        }
        else {
            //随机数字写入缓存
        }
    }

    //获取机器码
    getUUID(): string {
        var uid = "";
        if (sys.isNative && sys.platform == sys.Platform.ANDROID) {
            uid = GlobalUserItem.androidId;
        }
        else if (sys.isNative && (sys.platform == sys.Platform.IOS)) {
            uid = GlobalUserItem.androidId;
        }
        else {
            //随机数字写入缓存
            uid = sys.localStorage.getItem('randonUID');
            if (!uid) {
                var date = new Date();
                uid = Math.random() * date.getTime() + "";
                sys.localStorage.setItem('randonUID', uid);
            }
            // var date = new Date();
            //     uid = Math.random() * date.getTime() + "";
            //     sys.localStorage.setItem('randonUID', uid);
        }
        log("visiter uid:", uid);
        return uid;
    }

    // 调用电话服务
    systemCall(szTel: string) {
        if (sys.platform == sys.Platform.ANDROID) {
            native.reflection.callStaticMethod("org/cocos2dx/javascript/AppActivity", "systemCall", "(Ljava/lang/String;)V", szTel);
        }
        else if (sys.platform == sys.Platform.IOS) {
            native.reflection.callStaticMethod("AppController", "systemCall:", szTel);
        }
    }




    //截屏保存截图到手机
    saveImgToLacal(camera: Camera, width, height) {
        // let node = new Node();
        // node.setParent(director.getScene());
        // // let camera1 = node.addComponent(Camera);

        // // 设置你想要的截图内容的 cullingMask
        // camera.cullingMask = 0xffffffff;

        // // 新建一个 RenderTexture，并且设置 camera 的 targetTexture 为新建的 RenderTexture，这样 camera 的内容将会渲染到新建的 RenderTexture 中。
        // let texture = new RenderTexture();

        // // 如果截图内容中不包含 Mask 组件，可以不用传递第三个参数
        // texture.initWithSize(width, height);
        // camera.targetTexture = texture;

        // // 渲染一次摄像机，即更新一次内容到 RenderTexture 中
        // camera.render(undefined);

        // // 这样我们就能从 RenderTexture 中获取到数据了
        // let data = texture.readPixels();

        // if (sys.isNative) {
        //     //保存
        //     var filePath = native.fileUtils.getWritablePath() + 'Image.png';
        //     native.saveImageData(data, width, height, filePath)

        //     MultiPlatform.getInstance().saveImgToSystemGallery(filePath, "Image.png");
        // }
    }

    //下载图片到本地
    downFile2Local(url, fileName, callback) {
        if (sys.isNative) {

        }
    }

    //图片存储至系统相册
    saveImgToSystemGallery(filepath, filename) {
        if (sys.isNative && sys.platform == sys.Platform.ANDROID) {
            if (!native.fileUtils.isFileExist(filepath)) {
                return;
            }
            let isSave = native.reflection.callStaticMethod("org/cocos2dx/javascript/AppActivity", "saveImgToSystemGallery", "(Ljava/lang/String;Ljava/lang/String;)Z", filepath, filename);
            if (isSave) {
                ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("multiPlatform_str1"));
            }
        }
        else if (sys.isNative && (sys.platform == sys.Platform.IOS)) {
            if (!native.fileUtils.isFileExist(filepath)) {
                return;
            }
            let isSave = native.reflection.callStaticMethod("AppController", "saveImgToSystemGallery:Filename:", filepath, filename);
            if (isSave) {
                ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("multiPlatform_str1"));
            }
        }
    }

    //安装安装包
    installClient(filepath) {
        if (sys.isNative && sys.platform == sys.Platform.ANDROID) {
            if (!native.fileUtils.isFileExist(filepath)) {
                return;
            }
            native.reflection.callStaticMethod("org/cocos2dx/javascript/AppActivity", "installClient", "(Ljava/lang/String;)V", filepath);
        }
        else if (sys.isNative && (sys.platform == sys.Platform.IOS)) {
            if (!native.fileUtils.isFileExist(filepath)) {
                return;
            }
            native.reflection.callStaticMethod("AppController", "installClient:Filename:", filepath);
        }
    }
    updateAPK(url: string) {
        native.reflection.callStaticMethod("com.jizhuan.realrummy/Update/UpdateMgr", "updateAndInstallApk", "(Ljava/lang/String;)V", url);
    }
    jumpToGoolgePlay(url: string) {
        native.reflection.callStaticMethod(this.packagename + this.m_pack_className, MultiPlatformConfig.m_googleFtoSt, "(Ljava/lang/String;)V", url);
    }

    getDownloadPath() {
        var path = "";
        if (sys.isNative) {
            path = native.fileUtils ? native.fileUtils.getWritablePath() : '/';
        }
        if (sys.isNative && sys.platform == sys.Platform.ANDROID) {
            // path = native.reflection.callStaticMethod("org/cocos2dx/javascript/AppActivity", "getRootFile", "()Ljava/lang/String;");
        }
        else if (sys.isNative && (sys.platform == sys.Platform.IOS)) {

        }
        return path;
    }

    ////////////////////////////////rsp///////////////////////////////

    adjustGuiyinLogic(network, campaign) {
        // if(network == "Unattributed"){
        //     //Facebook来源都是这个
        //     GlobalUserItem.channelCode = GlobalUserItem.channelFB;
        //     GlobalUserItem.channelCode_GY = GlobalUserItem.channelCode;
        // }else if(campaign){
        //     //谷歌或者其他来源
        //     var ar = campaign.split(' ');
        //     var channelStr = ar[0];
        //     let channelArr;
        //     if(channelStr == "unknown"){
        //         GlobalUserItem.channelCode = GlobalUserItem.channelUnknow;
        //         GlobalUserItem.channelCode_GY = GlobalUserItem.channelCode;
        //     }else{
        //         channelArr = channelStr.split('*');
        //         GlobalUserItem.channelCode = channelArr[0];
        //         GlobalUserItem.channelCode_GY = GlobalUserItem.channelCode;
        //     }
        // }else{
        //     //自然量
        //     GlobalUserItem.channelCode_GY = GlobalUserItem.channelCode;
        // }
    }

    GuiYinBack(info, isSend = true) {
        // log("GuiYinBack:",info);
        // GlobalUserItem.getAndroidInfo();
        // GlobalUserItem.channelCode = GlobalUserItem.channelVersionCode;
        // try{
        //     log("GuiYinBack:");
        //     let jsInfo = JSON.parse(info);
        //     //渠道赋值和初始化
        //     let campaign = jsInfo.campaign || "";
        //     var network:string = jsInfo.network || "";
        //     this.adjustGuiyinLogic(network,campaign);
        //     //谷歌平台
        //     sys.localStorage.setItem('channelCode_GY', GlobalUserItem.channelCode_GY);
        //     jsInfo["channel_split"] = GlobalUserItem.channelCode_GY;
        //     info = JSON.stringify(jsInfo);
        //     sys.localStorage.setItem('campaign', campaign);
        //     sys.localStorage.setItem('network', network);
        //     sys.localStorage.setItem('adjustInfo', info);
        // }catch(e){

        // }

        // GlobalUserItem.bGuiYin = true;
        // //这个逻辑是 tracker!=null代表第一次归因且不是自然量，状态就会改为1，只有修改完渠道才会变成2
        // GlobalUserItem.firstGuiYinState = 1;
        // sys.localStorage.setItem('firstGuiYinState', GlobalUserItem.firstGuiYinState);

        // if(GlobalUserItem.SCENE_TAG >= PublicDefine.SCENE_TAG_LOGINING){
        //     //已经到大厅或者游戏中
        //     HttpMgr.getInstance().getChannalInfo(GlobalUserItem.channelCode,(err)=>{
        //         HttpMgr.getInstance().sendChangeChannel(GlobalUserItem.channelCode,()=>{
        //             log("nihao");
        //             GlobalUserItem.firstGuiYinState = 2;
        //             sys.localStorage.setItem('firstGuiYinState', GlobalUserItem.firstGuiYinState);
        //         });
        //         ExternalFun.getEventCenter().emit("GET_CHANNEL_SWITCH",info);
        //     });
        // }else{
        //     HttpMgr.getInstance().getChannalInfo(GlobalUserItem.channelCode,(err)=>{
        //     });
        // }
    }

    refferBack(refferSource) {
        log("refferSource:", refferSource);
        // GlobalUserItem.TDOnEvent("referrercocos","url",refferSource);
        this.initreffer(refferSource);
    }
    initreffer(refferSource) {
        // if (refferSource) {
        //     var hasm = Object.create(null);
        //     var referrerUrl = refferSource;
        //     var ar = referrerUrl.split("&");
        //     for (var ind = 0; ind < ar.length; ind++) {
        //         log("referrerUrlN", ar[ind]);
        //         var narr = ar[ind].split("=");
        //         hasm[`${narr[0]}`] = narr[1];
        //     }
        //     log("utm_source:", hasm["utm_source"]);
        //     if (hasm["utm_source"] == "google-play") {
        //         return "";
        //     } else {
        //         let channelCode = "";
        //         if(hasm["utm_source"] == "(not%20set)"){
        //             GlobalUserItem.channelCode = GlobalUserItem.channeDefault;
        //         }else{
        //         //else if(hasm["utm_source"].startsWith("ab_")){
        //             channelCode = hasm["utm_source"].replace("ab_", "");
        //             GlobalUserItem.channelCode = channelCode;
        //         }
        //         sys.localStorage.setItem('refferSource', refferSource);

        //         log("feigoogleplay:", GlobalUserItem.channelCode);
        //         return channelCode;
        //     }

        // }

        // log("refferSource2")
        // return "";
        return GlobalUserItem.channelCode;
    }
    setRefferGlobal() {
        let reffer = "";
        if (sys.isNative && sys.platform == sys.Platform.ANDROID) {
            //adjust token
            reffer = this.getReferrer();
            if (reffer)
                this.initreffer(reffer);
        }
    }
    getReferrer() {
        let reffer = "";
        if (sys.isNative && sys.platform == sys.Platform.ANDROID) {
            //adjust token
            reffer = native.reflection.callStaticMethod(this.packagename + this.m_pack_className, MultiPlatformConfig.m_gkfRfkind, "()Ljava/lang/String;");
        }
        return reffer;
    }

    TDOnEvent(eventName, valueName = "", value = "") {
        if (sys.isNative && sys.platform == sys.Platform.ANDROID && LogonInfo.logonType != PublicDefine.PlatformID_VISITOR) {
            native.reflection.callStaticMethod(this.packagename + this.m_pack_className, "TDonEvent", "(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V", eventName, valueName, value);
        }
    }
    TDSetID(gameid) {
        if (sys.isNative && sys.platform == sys.Platform.ANDROID) {
            native.reflection.callStaticMethod(this.packagename + this.m_pack_className, "TDSetID", "(Ljava/lang/String;)V", gameid);
        }
    }

    TDsetProfileType(type) {
        if (sys.isNative && sys.platform == sys.Platform.ANDROID) {
            native.reflection.callStaticMethod(this.packagename + this.m_pack_className, "setProfileType", "(Ljava/lang/String;)V", type);
        }
    }

    webError(errorcode, content) {
        log("jswebError:", errorcode);
        // HttpMgr.getInstance().warning_report_post(GlobalUserItem.channelVersionCode,errorcode,content);
    }

    /////////////////////////////////////////
    ///////////////////////bigFuncLogin/////////////////////
    setUsePaySDK(buse: number) {
        log("buse:" + buse);
        if (sys.isNative && sys.platform == sys.Platform.ANDROID) {
            // native.reflection.callStaticMethod("org/cocos2dx/javascript/AppActivity", "setbUsePaySDK","(I)V",buse);
        }
    }

    mobileLogin_BigFun(account, code) {
        //mobilelogin特殊 因为要在游戏登录之后调用 其他都是在游戏登录之前调用
        // if(GlobalUserItem.bUsePaySDK){
        //     if(sys.isNative && sys.platform == sys.ANDROID){
        //         native.reflection.callStaticMethod("com.jizhuan.realrummy/BigFunLogin/BigFunManager", "mobileLogin","(Ljava/lang/String;Ljava/lang/String;)V",account,code);
        //     }else{
        //         var szMachineID = MultiPlatform.getInstance().getUUID();
        //         LogonFrame.getInstance().onLogonPhone(szMachineID,account,code);
        //     }
        // }
    }
    moblieLoginRsp_BigFun(json) {
        log("moblieLoginRsp_BigFun", json);
        var info = JSON.parse(json);
        if (info["err"] == 0) {
        } else {
            setTimeout(function () {
                var account = info["mobile"];
                var code = info["code"];
                MultiPlatform.getInstance().mobileLogin_BigFun(account, code);
            }, 2000);

        }
    }

    FBLogin_BigFun() {
        MultiPlatform.getInstance().FacebookLogin();
    }
    FBLoginRsp_BigFun(json) {
        var info = JSON.parse(json);
        if (info["err"] == 0) {
            MultiPlatform.getInstance().FacebookLoginRsp(json);
        } else {
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("multiPlatform_str2"));
        }
    }

    guestLogin_BigFun() {
        // var uid = MultiPlatform.getInstance().getUUID();
        // LogonFrame.getInstance().onLogonVistor(uid, "");
    }
    guestLoginRsp_BigFun(json) {
        // log("guestLoginRsp_BigFun", json);
        // var info = JSON.parse(json);
        // if (info["err"] == 0) {
        //     var uid = MultiPlatform.getInstance().getUUID();
        //     LogonFrame.getInstance().onLogonVistor(uid, "");
        // } else {
        //     ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("multiPlatform_str2"));
        // }
    }

    tokenLogin_BigFun(token) {
        var machineID = MultiPlatform.getInstance().getUUID();
        // LogonFrame.getInstance().onTokenLogon2(token, machineID);
    }

    // 登录
    //第三方登陆
    thirdPartyLogin() {
        // if (sys.platform == sys.ANDROID) {
        //     native.reflection.callStaticMethod(this.packagename+this.m_pack_className, "StartWeiXin", "()V");
        // }
        // else if (sys.platform == sys.IPHONE || sys.platform == sys.IPAD) {
        //     log("thirdPartyLogin------>StartWeiXin");
        //     native.reflection.callStaticMethod("AppController", "StartWeiXin");
        // }
        // else {
        //     //
        // }
        return false;

    }
    WhatsAppShareURL(url, content) {
        if (sys.platform == sys.Platform.ANDROID) {
            log("TS WhatsAppShareURL");
            native.reflection.callStaticMethod(this.packagename + this.m_pack_className, "comazcksj", "(Ljava/lang/String;Ljava/lang/String;)V", url, content);
        }
        else {

        }
    }
    GoogleLogin() {
        // if (sys.platform == sys.ANDROID) {
        //     log("TS GoogleLogin");
        //     native.reflection.callStaticMethod(this.packagename+"/Third/GGLogon", "SinGoogle", "()V");
        // }
        // else {

        // }
    }

    getGelleryImgStore(name: string = "sicon.jpg", url = "http://192.168.188.98:2634/AdminAPI/AdminDataHandler.ashx?action=testuploadimage") {
        log("getGelleryImgStorename:" + name)
        if (sys.isNative && sys.platform == sys.Platform.ANDROID) {
            let dir = native.fileUtils.getWritablePath() + 'headimg/';
            if (!native.fileUtils.isDirectoryExist(dir)) {
                native.fileUtils.createDirectory(dir);
            }
            let dirpath = dir + name;
            native.reflection.callStaticMethod(this.packagename + this.m_pack_className, "goStorePath", "(Ljava/lang/String;Ljava/lang/String;)V", dirpath, url);
        }
        // HttpMgr.getInstance().gesfea("dirpath",null);
    }

    getGalleryImgPathFromNative(path: string) {
        log(`content:${path}`);
        // let picData = native.fileUtils.isFileExist(path);
        // log("picData="+picData);
        // var str_data = native.fileUtils.getDataFromFile(path);
        // log("str_data:"+str_data);
        // if(path == "FAILURE"){}
        ExternalFun.getEventCenter().emit("GET_GALLERYIMG_PATH", path);
        // HttpMgr.getInstance().gesfea(path,null);
        log("load_path:" + path);
    }

    getGamePackageName() {
        var pkName = GlobalUserItem.androidpackageName
        if (sys.isNative && sys.platform == sys.Platform.ANDROID) {
            pkName = native.reflection.callStaticMethod(this.packagename + this.m_pack_className, "getAppProcessName", "()Ljava/lang/String;");
        }
        if (!pkName) {
            pkName = GlobalUserItem.androidpackageName;
        }
        log("getGamePackageName", pkName);
        return pkName;
    }

    getBrowserFingerprint() {
        // 收集浏览器指纹信息  
        const fingerprintInfo = {
            userAgent: window.navigator.userAgent, // 用户代理字符串  
            screenWidth: window.screen.width,       // 屏幕宽度  
            screenHeight: window.screen.height,     // 屏幕高度  
            // availableFonts: getAvailableFonts(), // 可用字体列表  
            language: window.navigator.language,    // 语言设置  
            colorDepth: window.screen.colorDepth,   // 颜色深度  
            timezoneOffset: new Date().getTimezoneOffset(), // 时区偏移量  
            // canvasFingerprint: getCanvasFingerprint(), // Canvas指纹  
            // webglFingerprint: getWebGLFingerprint() // WebGL指纹  
        };

        // 将指纹信息转换为字符串，以便后续使用或传输  
        const fingerprint = JSON.stringify(fingerprintInfo);

        return fingerprint;
    }
    // android webview info
    isAndroidH5Platform() {
        return window["androidH5DeviceId"] ? true : false;
    }

    getAndroidH5DeviceId() {
        return window["androidH5DeviceId"]
    }

    ////////////////////////////////////////////////////////

}